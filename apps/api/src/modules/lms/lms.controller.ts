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
import { LmsService } from './lms.service';
import { CreateCourseDto, CreateCourseModuleDto, CreateCourseContentDto, EnrollStudentDto, CreateAssignmentDto, SubmitAssignmentDto, GradeAssignmentDto, CreateQuizDto, SubmitQuizAttemptDto } from './dtos/course.dto';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { PermissionsGuard } from '../auth/permissions.guard';

@ApiTags('LMS')
@Controller('lms')
@UseGuards(JwtAuthGuard, PermissionsGuard)
@ApiBearerAuth()
export class LmsController {
  constructor(private readonly lmsService: LmsService) {}

  @Post('courses')
  @ApiOperation({ summary: 'Create course' })
  createCourse(@Body() dto: CreateCourseDto) {
    return this.lmsService.createCourse(dto);
  }

  @Get('courses')
  @ApiOperation({ summary: 'Get all courses' })
  findAllCourses(@Query('schoolId') schoolId?: string, @Query('instructorId') instructorId?: string) {
    return this.lmsService.findAllCourses(schoolId, instructorId);
  }

  @Post('enroll')
  @ApiOperation({ summary: 'Enroll student in course' })
  enrollStudent(@Body() dto: EnrollStudentDto) {
    return this.lmsService.enrollStudent(dto);
  }

  @Get('student/courses')
  @ApiOperation({ summary: 'Get student courses' })
  getStudentCourses(@Query('studentId') studentId: string) {
    return this.lmsService.getStudentCourses(studentId);
  }

  @Post('modules')
  @ApiOperation({ summary: 'Create course module' })
  createModule(@Body() dto: CreateCourseModuleDto) {
    return this.lmsService.createModule(dto);
  }

  @Post('content')
  @ApiOperation({ summary: 'Create course content' })
  createContent(@Body() dto: CreateCourseContentDto) {
    return this.lmsService.createContent(dto);
  }

  @Post('assignments')
  @ApiOperation({ summary: 'Create assignment' })
  createAssignment(@Body() dto: CreateAssignmentDto) {
    return this.lmsService.createAssignment(dto);
  }

  @Post('assignments/submit')
  @ApiOperation({ summary: 'Submit assignment' })
  submitAssignment(@Body() dto: SubmitAssignmentDto) {
    return this.lmsService.submitAssignment(dto);
  }

  @Post('assignments/grade')
  @ApiOperation({ summary: 'Grade assignment' })
  gradeAssignment(@Body() dto: GradeAssignmentDto) {
    return this.lmsService.gradeAssignment(dto);
  }

  @Post('quizzes')
  @ApiOperation({ summary: 'Create quiz' })
  createQuiz(@Body() dto: CreateQuizDto) {
    return this.lmsService.createQuiz(dto);
  }

  @Post('quizzes/attempt')
  @ApiOperation({ summary: 'Submit quiz attempt' })
  submitQuizAttempt(@Body() dto: SubmitQuizAttemptDto, @Request() req: any) {
    return this.lmsService.submitQuizAttempt(dto, req.user.sub);
  }
}
