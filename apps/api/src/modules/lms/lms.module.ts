import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { LmsController } from './lms.controller';
import { LmsService } from './lms.service';
import { Course, CourseModule, CourseContent, Enrollment, StudentProgress, Assignment, AssignmentSubmission, Quiz, QuizQuestion, QuizAttempt } from './entities/course.entity';

@Module({
  imports: [TypeOrmModule.forFeature([Course, CourseModule, CourseContent, Enrollment, StudentProgress, Assignment, AssignmentSubmission, Quiz, QuizQuestion, QuizAttempt])],
  controllers: [LmsController],
  providers: [LmsService],
  exports: [LmsService, TypeOrmModule],
})
export class LmsModule {}
