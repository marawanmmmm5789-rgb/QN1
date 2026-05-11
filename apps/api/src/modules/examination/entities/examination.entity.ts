import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  ManyToOne,
  OneToMany,
  JoinColumn,
  CreateDateColumn,
  UpdateDateColumn,
} from 'typeorm';
import { School } from '../school/school.entity';
import { ClassGroup } from '../academic/class-group.entity';
import { Student } from '../student/student.entity';

export enum ExamType {
  UNIT_TEST = 'unit_test',
  HALF_YEARLY = 'half_yearly',
  ANNUAL = 'annual',
  QUARTERLY = 'quarterly',
  CUSTOM = 'custom',
}

@Entity('examinations')
export class Examination {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column()
  name: string;

  @ManyToOne(() => School, { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'school_id' })
  school: School;

  @Column()
  examType: ExamType;

  @Column()
  startDate: Date;

  @Column()
  endDate: Date;

  @Column({ nullable: true })
  academicYear: string;

  @Column({ default: true })
  isActive: boolean;

  @OneToMany(() => ExamSubject, (examSubject) => examSubject.examination)
  examSubjects: ExamSubject[];

  @CreateDateColumn()
  createdAt: Date;

  @UpdateDateColumn()
  updatedAt: Date;
}

@Entity('exam_subjects')
export class ExamSubject {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @ManyToOne(() => Examination, (examination) => examination.examSubjects, { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'examination_id' })
  examination: Examination;

  @ManyToOne(() => ClassGroup, { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'class_id' })
  classGroup: ClassGroup;

  @Column()
  subjectName: string;

  @Column({ default: 100 })
  totalMarks: number;

  @Column({ default: 40 })
  passMarks: number;

  @Column({ nullable: true })
  examDate: Date;

  @Column({ nullable: true })
  duration: number; // in minutes

  @OneToMany(() => Mark, (mark) => mark.examSubject)
  marks: Mark[];

  @CreateDateColumn()
  createdAt: Date;

  @UpdateDateColumn()
  updatedAt: Date;
}

@Entity('marks')
export class Mark {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @ManyToOne(() => ExamSubject, (examSubject) => examSubject.marks, { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'exam_subject_id' })
  examSubject: ExamSubject;

  @ManyToOne(() => Student, { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'student_id' })
  student: Student;

  @Column({ type: 'decimal', precision: 5, scale: 2 })
  marksObtained: number;

  @Column({ nullable: true })
  grade: string;

  @Column({ nullable: true })
  remarks: string;

  @Column({ nullable: true })
  gradedBy: string;

  @CreateDateColumn()
  createdAt: Date;

  @UpdateDateColumn()
  updatedAt: Date;
}

@Entity('grade_configurations')
export class GradeConfiguration {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @ManyToOne(() => School, { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'school_id' })
  school: School;

  @Column()
  grade: string; // A+, A, B+, etc.

  @Column({ type: 'decimal', precision: 5, scale: 2 })
  minPercentage: number;

  @Column({ type: 'decimal', precision: 5, scale: 2 })
  maxPercentage: number;

  @Column({ nullable: true })
  gradePoint: number;

  @Column({ nullable: true })
  description: string;

  @CreateDateColumn()
  createdAt: Date;

  @UpdateDateColumn()
  updatedAt: Date;
}
