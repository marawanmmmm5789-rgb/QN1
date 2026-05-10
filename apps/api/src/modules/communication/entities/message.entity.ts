import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  ManyToOne,
  OneToMany,
  JoinColumn,
  CreateDateColumn,
} from 'typeorm';
import { User } from '../auth/user.entity';
import { School } from '../school/school.entity';

export enum MessageType {
  DIRECT = 'direct',
  ANNOUNCEMENT = 'announcement',
  GROUP = 'group',
}

export enum MessageStatus {
  SENT = 'sent',
  READ = 'read',
  ARCHIVED = 'archived',
}

@Entity('messages')
export class Message {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @ManyToOne(() => User, { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'sender_id' })
  sender: User;

  @ManyToOne(() => User, { nullable: true })
  @JoinColumn({ name: 'recipient_id' })
  recipient: User;

  @ManyToOne(() => School, { nullable: true })
  @JoinColumn({ name: 'school_id' })
  school: School;

  @Column()
  subject: string;

  @Column('text')
  body: string;

  @Column({ default: MessageType.DIRECT })
  messageType: MessageType;

  @Column({ default: MessageStatus.SENT })
  status: MessageStatus;

  @Column({ default: false })
  isRead: boolean;

  @Column({ nullable: true })
  readAt: Date;

  @Column({ nullable: true })
  attachmentUrl: string;

  @CreateDateColumn()
  createdAt: Date;
}

@Entity('announcements')
export class Announcement {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column()
  title: string;

  @Column('text')
  content: string;

  @ManyToOne(() => School, { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'school_id' })
  school: School;

  @ManyToOne(() => User, { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'posted_by_id' })
  postedBy: User;

  @Column({ default: true })
  isActive: boolean;

  @Column({ nullable: true })
  targetAudience: string; // all, students, teachers, parents, staff

  @Column({ nullable: true })
  priority: string; // low, medium, high, urgent

  @Column({ nullable: true })
  expiryDate: Date;

  @CreateDateColumn()
  postedAt: Date;

  @UpdateDateColumn()
  updatedAt: Date;
}

@Entity('notifications')
export class Notification {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @ManyToOne(() => User, { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'user_id' })
  user: User;

  @Column()
  title: string;

  @Column({ nullable: true })
  message: string;

  @Column()
  type: string; // attendance, exam, fee, assignment, announcement, etc.

  @Column({ nullable: true })
  relatedEntityId: string;

  @Column({ nullable: true })
  relatedEntityType: string;

  @Column({ default: false })
  isRead: boolean;

  @Column({ nullable: true })
  readAt: Date;

  @Column({ nullable: true })
  actionUrl: string;

  @CreateDateColumn()
  createdAt: Date;
}
