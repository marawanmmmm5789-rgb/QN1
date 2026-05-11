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
import { User } from '../auth/user.entity';
import { School } from '../school/school.entity';
import { ClassGroup } from './academic/class-group.entity';
import { Subject } from './academic/class-group.entity';

@Entity('teachers')
export class Teacher {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @ManyToOne(() => User, { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'user_id' })
  user: User;

  @Column({ unique: true })
  employeeId: string;

  @ManyToOne(() => School, { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'school_id' })
  school: School;

  @Column()
  qualification: string;

  @Column({ nullable: true })
  experience: number;

  @Column({ nullable: true })
  specialization: string;

  @Column({ default: 'active' })
  employmentStatus: string;

  @Column({ nullable: true })
  dateOfJoining: Date;

  @OneToMany(() => ClassGroup, (classGroup) => classGroup.sections)
  classesTaught: ClassGroup[];

  @OneToMany(() => Subject, (subject) => subject.leadTeacher)
  subjectsTaught: Subject[];

  @CreateDateColumn()
  createdAt: Date;

  @UpdateDateColumn()
  updatedAt: Date;
}
