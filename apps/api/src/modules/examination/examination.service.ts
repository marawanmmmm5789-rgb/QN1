import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Examination, ExamSubject, Mark, GradeConfiguration } from './entities/examination.entity';
import { CreateExaminationDto, UpdateExaminationDto, CreateExamSubjectDto, CreateMarkDto, CreateGradeConfigurationDto } from './dtos/examination.dto';

@Injectable()
export class ExaminationService {
  constructor(
    @InjectRepository(Examination)
    private examRepo: Repository<Examination>,
    @InjectRepository(ExamSubject)
    private examSubjectRepo: Repository<ExamSubject>,
    @InjectRepository(Mark)
    private markRepo: Repository<Mark>,
    @InjectRepository(GradeConfiguration)
    private gradeConfigRepo: Repository<GradeConfiguration>,
  ) {}

  // Examination
  async createExamination(dto: CreateExaminationDto): Promise<Examination> {
    const exam = this.examRepo.create(dto);
    return await this.examRepo.save(exam);
  }

  async findAllExaminations(schoolId: string): Promise<Examination[]> {
    return await this.examRepo.find({
      where: { school: { id: schoolId } },
      relations: ['school', 'examSubjects'],
    });
  }

  // Exam Subject
  async createExamSubject(dto: CreateExamSubjectDto): Promise<ExamSubject> {
    const examSubject = this.examSubjectRepo.create(dto);
    return await this.examSubjectRepo.save(examSubject);
  }

  // Marks
  async createMark(dto: CreateMarkDto): Promise<Mark> {
    const mark = this.markRepo.create(dto);
    return await this.markRepo.save(mark);
  }

  async getStudentMarks(studentId: string): Promise<Mark[]> {
    return await this.markRepo.find({
      where: { student: { id: studentId } },
      relations: ['examSubject', 'student'],
    });
  }

  // Grade Configuration
  async createGradeConfiguration(dto: CreateGradeConfigurationDto): Promise<GradeConfiguration> {
    const config = this.gradeConfigRepo.create(dto);
    return await this.gradeConfigRepo.save(config);
  }

  async getGradeConfigurations(schoolId: string): Promise<GradeConfiguration[]> {
    return await this.gradeConfigRepo.find({
      where: { school: { id: schoolId } },
    });
  }
}
