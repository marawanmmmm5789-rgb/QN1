import {
  Controller,
  Get,
  Post,
  Body,
  Param,
  Query,
  UseGuards,
  Request,
} from '@nestjs/common';
import { ApiTags, ApiOperation, ApiResponse, ApiBearerAuth } from '@nestjs/swagger';
import { CommunicationService } from './communication.service';
import { SendMessageDto, CreateAnnouncementDto, UpdateAnnouncementDto } from './dtos/message.dto';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { PermissionsGuard } from '../auth/permissions.guard';

@ApiTags('Communication')
@Controller('communication')
@UseGuards(JwtAuthGuard, PermissionsGuard)
@ApiBearerAuth()
export class CommunicationController {
  constructor(private readonly communicationService: CommunicationService) {}

  @Post('messages')
  @ApiOperation({ summary: 'Send message' })
  sendMessage(@Body() dto: SendMessageDto) {
    return this.communicationService.sendMessage(dto);
  }

  @Get('messages/inbox')
  @ApiOperation({ summary: 'Get inbox messages' })
  getInbox(@Request() req: any) {
    return this.communicationService.getInbox(req.user.sub);
  }

  @Get('messages/sent')
  @ApiOperation({ summary: 'Get sent messages' })
  getSent(@Request() req: any) {
    return this.communicationService.getSent(req.user.sub);
  }

  @Post('announcements')
  @ApiOperation({ summary: 'Create announcement' })
  createAnnouncement(@Body() dto: CreateAnnouncementDto) {
    return this.communicationService.createAnnouncement(dto);
  }

  @Get('announcements')
  @ApiOperation({ summary: 'Get active announcements' })
  getAnnouncements(@Query('schoolId') schoolId: string, @Query('audience') audience?: string) {
    return this.communicationService.getActiveAnnouncements(schoolId, audience);
  }

  @Get('notifications')
  @ApiOperation({ summary: 'Get notifications' })
  getNotifications(@Request() req: any, @Query('unreadOnly') unreadOnly?: string) {
    return this.communicationService.getNotifications(req.user.sub, unreadOnly === 'true');
  }

  @Post('notifications/:id/read')
  @ApiOperation({ summary: 'Mark notification as read' })
  markAsRead(@Param('id') id: string) {
    return this.communicationService.markNotificationAsRead(id);
  }
}
