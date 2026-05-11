import { PrismaClient } from '@prisma/client';
import * as bcrypt from 'bcrypt';

const prisma = new PrismaClient();

async function main() {
  console.log('🌱 Starting database seeding...');

  // Hash password for demo users
  const hashedPassword = await bcrypt.hash('Demo@123456', 12);

  // Create Super Admin Role
  const superAdminRole = await prisma.role.upsert({
    where: { name: 'super_admin' },
    update: {},
    create: {
      name: 'super_admin',
      description: 'System Super Administrator with full access',
      permissions: {
        '*': '*', // Full access to everything
      },
    },
  });

  // Create School Admin Role
  const schoolAdminRole = await prisma.role.upsert({
    where: { name: 'school_admin' },
    update: {},
    create: {
      name: 'school_admin',
      description: 'School Administrator with school-level access',
      permissions: {
        students: ['create', 'read', 'update', 'delete'],
        teachers: ['create', 'read', 'update', 'delete'],
        classes: ['create', 'read', 'update', 'delete'],
        subjects: ['create', 'read', 'update', 'delete'],
        examinations: ['create', 'read', 'update', 'delete'],
        fees: ['create', 'read', 'update', 'delete'],
        courses: ['create', 'read', 'update', 'delete'],
        announcements: ['create', 'read', 'update', 'delete'],
        reports: ['read'],
      },
    },
  });

  // Create Teacher Role
  const teacherRole = await prisma.role.upsert({
    where: { name: 'teacher' },
    update: {},
    create: {
      name: 'teacher',
      description: 'Teacher with class and course management access',
      permissions: {
        students: ['read'],
        classes: ['read', 'update'],
        subjects: ['read', 'update'],
        examinations: ['read', 'update'],
        attendance: ['create', 'read', 'update'],
        marks: ['create', 'read', 'update'],
        courses: ['create', 'read', 'update', 'delete'],
        assignments: ['create', 'read', 'update', 'delete'],
        quizzes: ['create', 'read', 'update', 'delete'],
        submissions: ['create', 'read', 'update'],
        announcements: ['create', 'read'],
      },
    },
  });

  // Create Student Role
  const studentRole = await prisma.role.upsert({
    where: { name: 'student' },
    update: {},
    create: {
      name: 'student',
      description: 'Student with limited access to own data',
      permissions: {
        profile: ['read', 'update'],
        classes: ['read'],
        subjects: ['read'],
        examinations: ['read'],
        marks: ['read'],
        attendance: ['read'],
        courses: ['read', 'enroll'],
        assignments: ['read', 'submit'],
        quizzes: ['read', 'attempt'],
        announcements: ['read'],
        notifications: ['read'],
      },
    },
  });

  // Create Parent Role
  const parentRole = await prisma.role.upsert({
    where: { name: 'parent' },
    update: {},
    create: {
      name: 'parent',
      description: 'Parent with access to children data',
      permissions: {
        children: ['read'],
        attendance: ['read'],
        marks: ['read'],
        examinations: ['read'],
        fees: ['read', 'pay'],
        announcements: ['read'],
        notifications: ['read'],
      },
    },
  });

  // Create Finance Staff Role
  const financeStaffRole = await prisma.role.upsert({
    where: { name: 'finance_staff' },
    update: {},
    create: {
      name: 'finance_staff',
      description: 'Finance staff with fee management access',
      permissions: {
        fees: ['create', 'read', 'update', 'delete'],
        invoices: ['create', 'read', 'update'],
        payments: ['create', 'read', 'update'],
        reports: ['read'],
      },
    },
  });

  // Create HR Staff Role
  const hrStaffRole = await prisma.role.upsert({
    where: { name: 'hr_staff' },
    update: {},
    create: {
      name: 'hr_staff',
      description: 'HR staff with employee management access',
      permissions: {
        teachers: ['create', 'read', 'update'],
        attendance: ['read', 'update'],
        reports: ['read'],
      },
    },
  });

  console.log('✅ Roles created');

  // Create Super Admin User
  const superAdmin = await prisma.user.upsert({
    where: { email: 'admin@smslms.com' },
    update: {},
    create: {
      email: 'admin@smslms.com',
      passwordHash: hashedPassword,
      firstName: 'Super',
      lastName: 'Administrator',
      languagePreference: 'en',
      isActive: true,
    },
  });

  // Assign super admin role
  await prisma.userRole.upsert({
    where: {
      userId_roleId: {
        userId: superAdmin.id,
        roleId: superAdminRole.id,
      },
    },
    update: {},
    create: {
      userId: superAdmin.id,
      roleId: superAdminRole.id,
    },
  });

  // Create Demo School
  const demoSchool = await prisma.school.upsert({
    where: { code: 'DEMO001' },
    update: {},
    create: {
      name: 'Demo International School',
      code: 'DEMO001',
      address: '123 Education Street, Knowledge City',
      phone: '+1-555-0100',
      email: 'info@demoschool.edu',
      settings: {
        currency: 'USD',
        timezone: 'UTC',
        academicYearStart: 'September',
        gradingScale: 'percentage',
      },
    },
  });

  console.log('✅ School created');

  // Create Current Academic Year
  const currentYear = new Date().getFullYear();
  const academicYear = await prisma.academicYear.upsert({
    where: {
      schoolId_name: {
        schoolId: demoSchool.id,
        name: `${currentYear}-${currentYear + 1}`,
      },
    },
    update: {},
    create: {
      schoolId: demoSchool.id,
      name: `${currentYear}-${currentYear + 1}`,
      startDate: new Date(`${currentYear}-09-01`),
      endDate: new Date(`${currentYear + 1}-06-30`),
      isCurrent: true,
      isActive: true,
    },
  });

  console.log('✅ Academic year created');

  // Create Demo Teacher
  const teacherUser = await prisma.user.upsert({
    where: { email: 'teacher@smslms.com' },
    update: {},
    create: {
      email: 'teacher@smslms.com',
      passwordHash: hashedPassword,
      firstName: 'John',
      lastName: 'Teacher',
      languagePreference: 'en',
      isActive: true,
    },
  });

  await prisma.userRole.upsert({
    where: {
      userId_roleId: {
        userId: teacherUser.id,
        roleId: teacherRole.id,
      },
    },
    update: {},
    create: {
      userId: teacherUser.id,
      roleId: teacherRole.id,
    },
  });

  const teacher = await prisma.teacher.upsert({
    where: { userId: teacherUser.id },
    update: {},
    create: {
      schoolId: demoSchool.id,
      userId: teacherUser.id,
      employeeId: 'EMP001',
      qualification: "Master's in Education",
      specialization: 'Mathematics & Physics',
      hireDate: new Date(),
      employmentStatus: 'active',
    },
  });

  console.log('✅ Teacher created');

  // Create Demo Student
  const studentUser = await prisma.user.upsert({
    where: { email: 'student@smslms.com' },
    update: {},
    create: {
      email: 'student@smslms.com',
      passwordHash: hashedPassword,
      firstName: 'Alice',
      lastName: 'Student',
      languagePreference: 'en',
      isActive: true,
    },
  });

  await prisma.userRole.upsert({
    where: {
      userId_roleId: {
        userId: studentUser.id,
        roleId: studentRole.id,
      },
    },
    update: {},
    create: {
      userId: studentUser.id,
      roleId: studentRole.id,
    },
  });

  const student = await prisma.student.upsert({
    where: { userId: studentUser.id },
    update: {},
    create: {
      schoolId: demoSchool.id,
      userId: studentUser.id,
      admissionNumber: 'ADM001',
      dateOfBirth: new Date('2010-05-15'),
      gender: 'female',
      bloodGroup: 'O+',
      enrollmentStatus: 'active',
    },
  });

  console.log('✅ Student created');

  // Create Demo Parent
  const parentUser = await prisma.user.upsert({
    where: { email: 'parent@smslms.com' },
    update: {},
    create: {
      email: 'parent@smslms.com',
      passwordHash: hashedPassword,
      firstName: 'Robert',
      lastName: 'Parent',
      languagePreference: 'en',
      isActive: true,
      phone: '+1-555-0101',
    },
  });

  await prisma.userRole.upsert({
    where: {
      userId_roleId: {
        userId: parentUser.id,
        roleId: parentRole.id,
      },
    },
    update: {},
    create: {
      userId: parentUser.id,
      roleId: parentRole.id,
    },
  });

  const parent = await prisma.parent.upsert({
    where: { userId: parentUser.id },
    update: {},
    create: {
      userId: parentUser.id,
      phone: '+1-555-0101',
      occupation: 'Engineer',
    },
  });

  // Link parent to student
  await prisma.studentParent.upsert({
    where: {
      studentId_parentId: {
        studentId: student.id,
        parentId: parent.id,
      },
    },
    update: {},
    create: {
      studentId: student.id,
      parentId: parent.id,
      relationshipType: 'father',
    },
  });

  console.log('✅ Parent created and linked');

  // Create Demo Class
  const demoClass = await prisma.class.create({
    data: {
      schoolId: demoSchool.id,
      academicYearId: academicYear.id,
      name: 'Grade 10-A',
      gradeLevel: 10,
      section: 'A',
      capacity: 30,
      teacherId: teacher.id,
    },
  });

  // Update student's class
  await prisma.student.update({
    where: { id: student.id },
    data: { currentClassId: demoClass.id },
  });

  console.log('✅ Class created');

  // Create Demo Subjects
  const mathSubject = await prisma.subject.upsert({
    where: {
      schoolId_code: {
        schoolId: demoSchool.id,
        code: 'MATH10',
      },
    },
    update: {},
    create: {
      schoolId: demoSchool.id,
      name: 'Mathematics',
      code: 'MATH10',
      description: 'Advanced Mathematics for Grade 10',
      credits: 4,
    },
  });

  const physicsSubject = await prisma.subject.upsert({
    where: {
      schoolId_code: {
        schoolId: demoSchool.id,
        code: 'PHYS10',
      },
    },
    update: {},
    create: {
      schoolId: demoSchool.id,
      name: 'Physics',
      code: 'PHYS10',
      description: 'Introduction to Physics',
      credits: 3,
    },
  });

  console.log('✅ Subjects created');

  // Link subjects to class
  await prisma.classSubject.create({
    data: {
      classId: demoClass.id,
      subjectId: mathSubject.id,
      teacherId: teacher.id,
      academicYearId: academicYear.id,
    },
  });

  await prisma.classSubject.create({
    data: {
      classId: demoClass.id,
      subjectId: physicsSubject.id,
      teacherId: teacher.id,
      academicYearId: academicYear.id,
    },
  });

  console.log('✅ Class subjects assigned');

  // Create Demo Course (LMS)
  const demoCourse = await prisma.course.create({
    data: {
      schoolId: demoSchool.id,
      teacherId: teacher.id,
      title: 'Introduction to Algebra',
      description: 'Learn the fundamentals of algebra including equations, functions, and graphing.',
      difficultyLevel: 'beginner',
      estimatedDuration: 1200, // 20 hours
      isPublished: true,
    },
  });

  // Create Course Modules
  const module1 = await prisma.courseModule.create({
    data: {
      courseId: demoCourse.id,
      title: 'Basic Equations',
      description: 'Understanding and solving linear equations',
      orderIndex: 1,
      durationMinutes: 180,
    },
  });

  const module2 = await prisma.courseModule.create({
    data: {
      courseId: demoCourse.id,
      title: 'Functions and Graphs',
      description: 'Introduction to functions and their graphical representations',
      orderIndex: 2,
      durationMinutes: 240,
    },
  });

  // Add course content
  await prisma.courseContent.create({
    data: {
      moduleId: module1.id,
      type: 'video',
      title: 'What is an Equation?',
      contentUrl: 'https://example.com/videos/intro-to-equations.mp4',
      orderIndex: 1,
      isRequired: true,
    },
  });

  await prisma.courseContent.create({
    data: {
      moduleId: module1.id,
      type: 'document',
      title: 'Equation Solving Guide',
      contentUrl: 'https://example.com/docs/equation-guide.pdf',
      orderIndex: 2,
      isRequired: true,
    },
  });

  console.log('✅ LMS Course created with modules');

  // Enroll student in course
  await prisma.enrollment.create({
    data: {
      courseId: demoCourse.id,
      studentId: student.id,
      academicYearId: academicYear.id,
      status: 'active',
    },
  });

  console.log('✅ Student enrolled in course');

  // Create Demo Announcement
  await prisma.announcement.create({
    data: {
      schoolId: demoSchool.id,
      title: 'Welcome to the New Academic Year!',
      content: 'We are excited to welcome all students and parents to the new academic year. Please check your dashboards for important updates.',
      type: 'general',
      targetAudience: ['students', 'teachers', 'parents'],
      publishedAt: new Date(),
      createdBy: superAdmin.id,
    },
  });

  console.log('✅ Announcement created');

  console.log('\n🎉 Database seeding completed successfully!');
  console.log('\n📧 Demo Credentials:');
  console.log('   Super Admin: admin@smslms.com / Demo@123456');
  console.log('   Teacher: teacher@smslms.com / Demo@123456');
  console.log('   Student: student@smslms.com / Demo@123456');
  console.log('   Parent: parent@smslms.com / Demo@123456');
}

main()
  .catch((e) => {
    console.error('❌ Seeding error:', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
