import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Teacher } from './entities/teacher.entity';
import { CreateTeacherDto, UpdateTeacherDto } from './dtos/teacher.dto';

@Injectable()
export class TeacherService {
  constructor(
    @InjectRepository(Teacher)
    private teacherRepo: Repository<Teacher>,
  ) {}

  async create(dto: CreateTeacherDto): Promise<Teacher> {
    const teacher = this.teacherRepo.create(dto);
    return await this.teacherRepo.save(teacher);
  }

  async findAll(schoolId?: string): Promise<Teacher[]> {
    const where = schoolId ? { school: { id: schoolId } } : {};
    return await this.teacherRepo.find({
      where,
      relations: ['user', 'school'],
    });
  }

  async findOne(id: string): Promise<Teacher> {
    const teacher = await this.teacherRepo.findOne({
      where: { id },
      relations: ['user', 'school'],
    });
    if (!teacher) {
      throw new NotFoundException('Teacher not found');
    }
    return teacher;
  }

  async update(id: string, dto: UpdateTeacherDto): Promise<Teacher> {
    const teacher = await this.findOne(id);
    Object.assign(teacher, dto);
    return await this.teacherRepo.save(teacher);
  }

  async delete(id: string): Promise<void> {
    const teacher = await this.findOne(id);
    await this.teacherRepo.remove(teacher);
  }
}
