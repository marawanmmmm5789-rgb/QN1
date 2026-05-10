import { Injectable, NotFoundException, BadRequestException } from '@nestjs/common';
import { PrismaService } from '../../prisma/prisma.service';
import { CreateStudentDto, UpdateStudentDto, EnrollStudentDto } from './dto/create-student.dto';
import { v4 as uuidv4 } from 'uuid';

interface FindStudentsOptions {
  page: number;
  limit: number;
  search?: string;
  classId?: string;
  gradeId?: string;
  status?: 'active' | 'inactive';
}

@Injectable()
export class StudentsService {
  constructor(private prisma: PrismaService) {}

  async create(createStudentDto: CreateStudentDto, createdBy: string) {
    const { guardianEmail, ...studentData } = createStudentDto;

    // Find or create guardian
    let guardian = await this.prisma.user.findUnique({
      where: { email: guardianEmail },
    });

    if (!guardian) {
      // Create guardian account with PARENT role
      const parentRole = await this.prisma.role.findFirst({
        where: { name: 'PARENT' },
      });

      if (!parentRole) {
        throw new BadRequestException('Parent role not found');
      }

      guardian = await this.prisma.user.create({
        data: {
          id: uuidv4(),
          email: guardianEmail,
          firstName: 'Guardian',
          lastName: 'of ' + studentData.firstName,
          passwordHash: '', // Will need to set password later
          roleId: parentRole.id,
        },
      });
    }

    // Generate student code if not provided
    const year = new Date().getFullYear();
    const count = await this.prisma.student.count();
    const studentCode =
      studentData.studentCode || `STD-${year}-${String(count + 1).padStart(4, '0')}`;

    // Check if student code already exists
    const existingStudent = await this.prisma.student.findUnique({
      where: { studentCode },
    });

    if (existingStudent) {
      throw new BadRequestException('Student code already exists');
    }

    // Create student
    const student = await this.prisma.student.create({
      data: {
        id: uuidv4(),
        studentCode,
        userId: uuidv4(), // Will link to user account if student gets login
        guardianId: guardian.id,
        ...studentData,
        dateOfBirth: new Date(studentData.dateOfBirth),
      },
      include: {
        guardian: true,
      },
    });

    return this.mapToResponse(student);
  }

  async findAll(options: FindStudentsOptions) {
    const { page, limit, search, classId, gradeId, status } = options;
    const skip = (page - 1) * limit;

    const where: any = {};

    if (search) {
      where.OR = [
        { firstName: { contains: search, mode: 'insensitive' } },
        { lastName: { contains: search, mode: 'insensitive' } },
        { email: { contains: search, mode: 'insensitive' } },
        { studentCode: { contains: search, mode: 'insensitive' } },
      ];
    }

    if (classId) {
      where.enrollments = {
        some: {
          classId,
          isActive: true,
        },
      };
    }

    if (gradeId) {
      where.enrollments = {
        some: {
          class: { gradeId },
          isActive: true,
        },
      };
    }

    if (status) {
      where.isActive = status === 'active';
    }

    const [students, total] = await Promise.all([
      this.prisma.student.findMany({
        where,
        skip,
        take: limit,
        include: {
          guardian: {
            select: {
              id: true,
              firstName: true,
              lastName: true,
              email: true,
              phoneNumber: true,
            },
          },
          enrollments: {
            where: { isActive: true },
            include: {
              class: {
                select: {
                  id: true,
                  name: true,
                  grade: {
                    select: {
                      id: true,
                      name: true,
                    },
                  },
                },
              },
            },
          },
        },
        orderBy: { createdAt: 'desc' },
      }),
      this.prisma.student.count({ where }),
    ]);

    const totalPages = Math.ceil(total / limit);

    return {
      data: students.map((s) => this.mapToResponse(s)),
      total,
      page,
      limit,
      totalPages,
    };
  }

  async findOne(id: string) {
    const student = await this.prisma.student.findUnique({
      where: { id },
      include: {
        guardian: true,
        enrollments: {
          where: { isActive: true },
          include: {
            class: {
              include: {
                grade: true,
                teacher: true,
              },
            },
          },
        },
        attendanceRecords: {
          take: 30,
          orderBy: { date: 'desc' },
        },
      },
    });

    if (!student) {
      throw new NotFoundException(`Student with ID ${id} not found`);
    }

    return this.mapToResponse(student);
  }

  async update(id: string, updateStudentDto: UpdateStudentDto, updatedBy: string) {
    const student = await this.findOne(id);

    const updateData: any = { ...updateStudentDto };

    if (updateStudentDto.dateOfBirth) {
      updateData.dateOfBirth = new Date(updateStudentDto.dateOfBirth);
    }

    const updatedStudent = await this.prisma.student.update({
      where: { id },
      data: updateData,
      include: {
        guardian: true,
      },
    });

    return this.mapToResponse(updatedStudent);
  }

  async remove(id: string, removedBy: string) {
    await this.findOne(id); // Verify exists

    // Soft delete - mark as inactive
    await this.prisma.student.update({
      where: { id },
      data: { isActive: false },
    });

    return { message: 'Student deactivated successfully' };
  }

  async enrollInClass(id: string, enrollDto: EnrollStudentDto, enrolledBy: string) {
    const student = await this.findOne(id);

    // Verify class exists
    const classExists = await this.prisma.class.findUnique({
      where: { id: enrollDto.classId },
    });

    if (!classExists) {
      throw new NotFoundException('Class not found');
    }

    // Check if already enrolled in this class
    const existingEnrollment = await this.prisma.enrollment.findFirst({
      where: {
        studentId: id,
        classId: enrollDto.classId,
        isActive: true,
      },
    });

    if (existingEnrollment) {
      throw new BadRequestException('Student is already enrolled in this class');
    }

    // Create enrollment
    const enrollment = await this.prisma.enrollment.create({
      data: {
        id: uuidv4(),
        studentId: id,
        classId: enrollDto.classId,
        sectionId: enrollDto.sectionId,
        academicYearId: enrollDto.academicYearId,
        enrolledBy,
      },
    });

    return this.findOne(id);
  }

  async getAttendanceRecords(id: string, options: { startDate?: string; endDate?: string }) {
    await this.findOne(id); // Verify exists

    const where: any = { studentId: id };

    if (options.startDate && options.endDate) {
      where.date = {
        gte: new Date(options.startDate),
        lte: new Date(options.endDate),
      };
    }

    const records = await this.prisma.attendanceRecord.findMany({
      where,
      include: {
        class: {
          select: {
            name: true,
            grade: { select: { name: true } },
          },
        },
      },
      orderBy: { date: 'desc' },
    });

    return {
      studentId: id,
      totalRecords: records.length,
      records,
    };
  }

  async getGrades(id: string) {
    await this.findOne(id); // Verify exists

    const grades = await this.prisma.grade.findMany({
      where: { studentId: id },
      include: {
        subject: true,
        examination: {
          select: {
            name: true,
            type: true,
            academicYear: true,
          },
        },
      },
      orderBy: { createdAt: 'desc' },
    });

    return {
      studentId: id,
      totalGrades: grades.length,
      grades,
    };
  }

  async getEnrolledCourses(id: string) {
    await this.findOne(id); // Verify exists

    const enrollments = await this.prisma.enrollment.findMany({
      where: { studentId: id, isActive: true },
      include: {
        class: {
          include: {
            subjects: {
              include: {
                subject: true,
              },
            },
          },
        },
      },
    });

    return {
      studentId: id,
      enrollments,
    };
  }

  async getStatistics() {
    const [totalStudents, activeStudents, maleCount, femaleCount] = await Promise.all([
      this.prisma.student.count(),
      this.prisma.student.count({ where: { isActive: true } }),
      this.prisma.student.count({ where: { gender: 'Male', isActive: true } }),
      this.prisma.student.count({ where: { gender: 'Female', isActive: true } }),
    ]);

    const recentStudents = await this.prisma.student.findMany({
      take: 5,
      orderBy: { createdAt: 'desc' },
      select: {
        id: true,
        firstName: true,
        lastName: true,
        studentCode: true,
        createdAt: true,
      },
    });

    return {
      totalStudents,
      activeStudents,
      inactiveStudents: totalStudents - activeStudents,
      genderDistribution: {
        male: maleCount,
        female: femaleCount,
        other: activeStudents - maleCount - femaleCount,
      },
      recentStudents,
    };
  }

  private mapToResponse(student: any) {
    const currentEnrollment = student.enrollments?.[0];

    return {
      id: student.id,
      studentCode: student.studentCode,
      firstName: student.firstName,
      lastName: student.lastName,
      email: student.email,
      dateOfBirth: student.dateOfBirth,
      gender: student.gender,
      phoneNumber: student.phoneNumber,
      address: student.address,
      city: student.city,
      state: student.state,
      postalCode: student.postalCode,
      country: student.country,
      guardianId: student.guardianId,
      medicalInfo: student.medicalInfo,
      notes: student.notes,
      isActive: student.isActive,
      createdAt: student.createdAt,
      updatedAt: student.updatedAt,
      currentClass: currentEnrollment
        ? {
            id: currentEnrollment.class.id,
            name: currentEnrollment.class.name,
            grade: currentEnrollment.class.grade?.name,
          }
        : undefined,
      guardian: student.guardian
        ? {
            id: student.guardian.id,
            firstName: student.guardian.firstName,
            lastName: student.guardian.lastName,
            email: student.guardian.email,
            phoneNumber: student.guardian.phoneNumber,
          }
        : undefined,
    };
  }
}
