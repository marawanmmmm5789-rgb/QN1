import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Message, Announcement, Notification } from './entities/message.entity';
import { SendMessageDto, CreateAnnouncementDto, UpdateAnnouncementDto } from './dtos/message.dto';

@Injectable()
export class CommunicationService {
  constructor(
    @InjectRepository(Message)
    private messageRepo: Repository<Message>,
    @InjectRepository(Announcement)
    private announcementRepo: Repository<Announcement>,
    @InjectRepository(Notification)
    private notificationRepo: Repository<Notification>,
  ) {}

  // Messages
  async sendMessage(dto: SendMessageDto): Promise<Message> {
    const message = this.messageRepo.create(dto);
    return await this.messageRepo.save(message);
  }

  async getInbox(userId: string): Promise<Message[]> {
    return await this.messageRepo.find({
      where: { recipient: { id: userId } },
      relations: ['sender', 'recipient'],
      order: { createdAt: 'DESC' },
    });
  }

  async getSent(userId: string): Promise<Message[]> {
    return await this.messageRepo.find({
      where: { sender: { id: userId } },
      relations: ['recipient'],
      order: { createdAt: 'DESC' },
    });
  }

  // Announcements
  async createAnnouncement(dto: CreateAnnouncementDto): Promise<Announcement> {
    const announcement = this.announcementRepo.create(dto);
    return await this.announcementRepo.save(announcement);
  }

  async getActiveAnnouncements(schoolId: string, audience?: string): Promise<Announcement[]> {
    const where: any = { school: { id: schoolId }, isActive: true };
    if (audience) where.targetAudience = audience;
    return await this.announcementRepo.find({
      where,
      relations: ['postedBy', 'school'],
      order: { postedAt: 'DESC' },
    });
  }

  // Notifications
  async createNotification(userId: string, title: string, type: string, message?: string, relatedEntityId?: string): Promise<Notification> {
    const notification = this.notificationRepo.create({
      user: { id: userId },
      title,
      message,
      type,
      relatedEntityId,
      relatedEntityType: type,
    });
    return await this.notificationRepo.save(notification);
  }

  async getNotifications(userId: string, unreadOnly = false): Promise<Notification[]> {
    const where: any = { user: { id: userId } };
    if (unreadOnly) where.isRead = false;
    return await this.notificationRepo.find({
      where,
      order: { createdAt: 'DESC' },
    });
  }

  async markNotificationAsRead(notificationId: string): Promise<void> {
    await this.notificationRepo.update(notificationId, { isRead: true, readAt: new Date() });
  }
}
