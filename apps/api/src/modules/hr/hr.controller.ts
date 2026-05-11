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
import { HrService } from './hr.service';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { PermissionsGuard } from '../auth/permissions.guard';

@ApiTags('HR')
@Controller('hr')
@UseGuards(JwtAuthGuard, PermissionsGuard)
@ApiBearerAuth()
export class HrController {
  constructor(private readonly hrService: HrService) {}

  @Post('leave/apply')
  @ApiOperation({ summary: 'Apply for leave' })
  applyLeave(
    @Body() body: { leaveType: string; startDate: Date; endDate: Date; reason?: string },
    @Request() req: any,
  ) {
    return this.hrService.applyLeave(req.user.sub, body.leaveType, body.startDate, body.endDate, body.reason);
  }

  @Get('leave/applications')
  @ApiOperation({ summary: 'Get leave applications' })
  getLeaveApplications(@Query('employeeId') employeeId?: string, @Query('status') status?: string) {
    return this.hrService.getLeaveApplications(employeeId, status);
  }

  @Post('leave/:id/approve')
  @ApiOperation({ summary: 'Approve leave' })
  approveLeave(@Param('id') id: string, @Body() body: { remarks?: string }, @Request() req: any) {
    return this.hrService.approveLeave(id, req.user.sub, body.remarks);
  }

  @Post('leave/:id/reject')
  @ApiOperation({ summary: 'Reject leave' })
  rejectLeave(@Param('id') id: string, @Body() body: { remarks?: string }, @Request() req: any) {
    return this.hrService.rejectLeave(id, req.user.sub, body.remarks);
  }

  @Post('attendance/mark')
  @ApiOperation({ summary: 'Mark staff attendance' })
  markAttendance(
    @Body() body: { employeeId: string; date: Date; checkIn?: Date; checkOut?: Date; status?: string },
  ) {
    return this.hrService.markAttendance(body.employeeId, body.date, body.checkIn, body.checkOut, body.status);
  }

  @Get('attendance')
  @ApiOperation({ summary: 'Get staff attendance' })
  getAttendance(@Query('employeeId') employeeId?: string, @Query('startDate') startDate?: Date, @Query('endDate') endDate?: Date) {
    return this.hrService.getAttendance(employeeId, startDate, endDate);
  }
}
