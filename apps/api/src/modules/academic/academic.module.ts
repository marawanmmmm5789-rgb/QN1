import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { AcademicController } from './academic.controller';
import { AcademicService } from './academic.service';
import { ClassGroup, Section, Subject } from './entities/class-group.entity';
import { Timetable } from './entities/timetable.entity';

@Module({
  imports: [TypeOrmModule.forFeature([ClassGroup, Section, Subject, Timetable])],
  controllers: [AcademicController],
  providers: [AcademicService],
  exports: [AcademicService, TypeOrmModule],
})
export class AcademicModule {}
