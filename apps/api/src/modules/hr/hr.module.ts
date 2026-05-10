import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { HrController } from './hr.controller';
import { HrService } from './hr.service';
import { LeaveApplication, StaffAttendance } from './entities/hr.entity';

@Module({
  imports: [TypeOrmModule.forFeature([LeaveApplication, StaffAttendance])],
  controllers: [HrController],
  providers: [HrService],
  exports: [HrService, TypeOrmModule],
})
export class HrModule {}
