import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ExaminationController } from './examination.controller';
import { ExaminationService } from './examination.service';
import { Examination, ExamSubject, Mark, GradeConfiguration } from './entities/examination.entity';

@Module({
  imports: [TypeOrmModule.forFeature([Examination, ExamSubject, Mark, GradeConfiguration])],
  controllers: [ExaminationController],
  providers: [ExaminationService],
  exports: [ExaminationService, TypeOrmModule],
})
export class ExaminationModule {}
