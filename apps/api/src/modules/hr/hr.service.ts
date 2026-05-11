import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { LeaveApplication, StaffAttendance } from './entities/hr.entity';

@Injectable()
export class HrService {
  constructor(
    @InjectRepository(LeaveApplication)
    private leaveRepo: Repository<LeaveApplication>,
    @InjectRepository(StaffAttendance)
    private attendanceRepo: Repository<StaffAttendance>,
  ) {}

  // Leave Management
  async applyLeave(employeeId: string, leaveType: string, startDate: Date, endDate: Date, reason?: string): Promise<LeaveApplication> {
    const leave = this.leaveRepo.create({
      employee: { id: employeeId },
      leaveType,
      startDate,
      endDate,
      reason,
    });
    return await this.leaveRepo.save(leave);
  }

  async getLeaveApplications(employeeId?: string, status?: string): Promise<LeaveApplication[]> {
    const where: any = {};
    if (employeeId) where.employee = { id: employeeId };
    if (status) where.status = status;
    return await this.leaveRepo.find({ where, relations: ['employee'] });
  }

  async approveLeave(applicationId: string, approvedBy: string, remarks?: string): Promise<LeaveApplication> {
    await this.leaveRepo.update(applicationId, {
      status: 'approved',
      approvedBy,
      approvedAt: new Date(),
      remarks,
    });
    return this.leaveRepo.findOne({ where: { id: applicationId } });
  }

  async rejectLeave(applicationId: string, approvedBy: string, remarks?: string): Promise<LeaveApplication> {
    await this.leaveRepo.update(applicationId, {
      status: 'rejected',
      approvedBy,
      approvedAt: new Date(),
      remarks,
    });
    return this.leaveRepo.findOne({ where: { id: applicationId } });
  }

  // Staff Attendance
  async markAttendance(employeeId: string, date: Date, checkIn?: Date, checkOut?: Date, status = 'present'): Promise<StaffAttendance> {
    const attendance = this.attendanceRepo.create({
      employee: { id: employeeId },
      date,
      checkIn,
      checkOut,
      status,
    });
    return await this.attendanceRepo.save(attendance);
  }

  async getAttendance(employeeId?: string, startDate?: Date, endDate?: Date): Promise<StaffAttendance[]> {
    const where: any = {};
    if (employeeId) where.employee = { id: employeeId };
    if (startDate && endDate) where.date = { between: { start: startDate, end: endDate } };
    return await this.attendanceRepo.find({ where, relations: ['employee'] });
  }
}
