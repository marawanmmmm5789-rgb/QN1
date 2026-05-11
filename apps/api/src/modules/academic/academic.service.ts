import { Injectable, NotFoundException, BadRequestException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { ClassGroup, Section, Subject } from '../entities/class-group.entity';
import { CreateClassDto, UpdateClassDto, CreateSectionDto, UpdateSectionDto, CreateSubjectDto, UpdateSubjectDto } from '../dtos/class.dto';

@Injectable()
export class AcademicService {
  constructor(
    @InjectRepository(ClassGroup)
    private classRepo: Repository<ClassGroup>,
    @InjectRepository(Section)
    private sectionRepo: Repository<Section>,
    @InjectRepository(Subject)
    private subjectRepo: Repository<Subject>,
  ) {}

  // Class Management
  async createClass(dto: CreateClassDto): Promise<ClassGroup> {
    const classGroup = this.classRepo.create(dto);
    return await this.classRepo.save(classGroup);
  }

  async findAllClasses(schoolId: string): Promise<ClassGroup[]> {
    return await this.classRepo.find({
      where: { school: { id: schoolId } },
      relations: ['sections', 'school'],
    });
  }

  async findClassById(id: string): Promise<ClassGroup> {
    const classGroup = await this.classRepo.findOne({
      where: { id },
      relations: ['sections', 'school'],
    });
    if (!classGroup) {
      throw new NotFoundException('Class not found');
    }
    return classGroup;
  }

  async updateClass(id: string, dto: UpdateClassDto): Promise<ClassGroup> {
    const classGroup = await this.findClassById(id);
    Object.assign(classGroup, dto);
    return await this.classRepo.save(classGroup);
  }

  async deleteClass(id: string): Promise<void> {
    const classGroup = await this.findClassById(id);
    await this.classRepo.remove(classGroup);
  }

  // Section Management
  async createSection(dto: CreateSectionDto): Promise<Section> {
    const classGroup = await this.classRepo.findOne({ where: { id: dto.classId } });
    if (!classGroup) {
      throw new NotFoundException('Class not found');
    }

    const section = this.sectionRepo.create({
      name: dto.name,
      classGroup,
      classTeacher: dto.classTeacherId ? { id: dto.classTeacherId } : null,
      capacity: dto.capacity,
      roomNumber: dto.roomNumber,
    });

    return await this.sectionRepo.save(section);
  }

  async findAllSections(classId?: string): Promise<Section[]> {
    const where = classId ? { classGroup: { id: classId } } : {};
    return await this.sectionRepo.find({
      where,
      relations: ['classGroup', 'classTeacher'],
    });
  }

  async updateSection(id: string, dto: UpdateSectionDto): Promise<Section> {
    const section = await this.sectionRepo.findOne({ where: { id } });
    if (!section) {
      throw new NotFoundException('Section not found');
    }
    Object.assign(section, dto);
    return await this.sectionRepo.save(section);
  }

  async deleteSection(id: string): Promise<void> {
    const section = await this.sectionRepo.findOne({ where: { id } });
    if (!section) {
      throw new NotFoundException('Section not found');
    }
    await this.sectionRepo.remove(section);
  }

  // Subject Management
  async createSubject(dto: CreateSubjectDto): Promise<Subject> {
    const subject = this.subjectRepo.create(dto);
    return await this.subjectRepo.save(subject);
  }

  async findAllSubjects(schoolId: string): Promise<Subject[]> {
    return await this.subjectRepo.find({
      where: { school: { id: schoolId } },
      relations: ['school', 'leadTeacher'],
    });
  }

  async updateSubject(id: string, dto: UpdateSubjectDto): Promise<Subject> {
    const subject = await this.subjectRepo.findOne({ where: { id } });
    if (!subject) {
      throw new NotFoundException('Subject not found');
    }
    Object.assign(subject, dto);
    return await this.subjectRepo.save(subject);
  }

  async deleteSubject(id: string): Promise<void> {
    const subject = await this.subjectRepo.findOne({ where: { id } });
    if (!subject) {
      throw new NotFoundException('Subject not found');
    }
    await this.subjectRepo.remove(subject);
  }
}
