import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { CommunicationController } from './communication.controller';
import { CommunicationService } from './communication.service';
import { Message, Announcement, Notification } from './entities/message.entity';

@Module({
  imports: [TypeOrmModule.forFeature([Message, Announcement, Notification])],
  controllers: [CommunicationController],
  providers: [CommunicationService],
  exports: [CommunicationService, TypeOrmModule],
})
export class CommunicationModule {}
