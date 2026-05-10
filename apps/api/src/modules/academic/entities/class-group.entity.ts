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
import { Teacher } from '../teacher/teacher.entity';
import { Student } from '../student/student.entity';
import { Timetable } from './timetable.entity';

@Entity('classes')
export class ClassGroup {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column()
  name: string;

  @Column()
  numericLevel: number;

  @ManyToOne(() => School, (school) => school.classes, { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'school_id' })
  school: School;

  @Column({ nullable: true })
  description: string;

  @OneToMany(() => Section, (section) => section.classGroup)
  sections: Section[];

  @OneToMany(() => Timetable, (timetable) => timetable.classGroup)
  timetables: Timetable[];

  @CreateDateColumn()
  createdAt: Date;

  @UpdateDateColumn()
  updatedAt: Date;
}

@Entity('sections')
export class Section {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column()
  name: string;

  @ManyToOne(() => ClassGroup, (classGroup) => classGroup.sections, { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'class_id' })
  classGroup: ClassGroup;

  @ManyToOne(() => Teacher, { nullable: true })
  @JoinColumn({ name: 'class_teacher_id' })
  classTeacher: Teacher;

  @Column({ default: 30 })
  capacity: number;

  @Column({ default: 0 })
  currentStrength: number;

  @Column({ nullable: true })
  roomNumber: string;

  @OneToMany(() => Student, (student) => student.section)
  students: Student[];

  @OneToMany(() => Timetable, (timetable) => timetable.section)
  timetables: Timetable[];

  @CreateDateColumn()
  createdAt: Date;

  @UpdateDateColumn()
  updatedAt: Date;
}

@Entity('subjects')
export class Subject {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column()
  name: string;

  @Column({ nullable: true })
  code: string;

  @Column({ nullable: true })
  description: string;

  @ManyToOne(() => School, { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'school_id' })
  school: School;

  @ManyToOne(() => Teacher, { nullable: true })
  @JoinColumn({ name: 'lead_teacher_id' })
  leadTeacher: Teacher;

  @Column({ default: false })
  isExamSubject: boolean;

  @Column({ default: 100 })
  totalMarks: number;

  @Column({ default: 40 })
  passMarks: number;

  @CreateDateColumn()
  createdAt: Date;

  @UpdateDateColumn()
  updatedAt: Date;
}
