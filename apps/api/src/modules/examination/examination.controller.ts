import {
  Controller,
  Get,
  Post,
  Body,
  Param,
  Query,
  UseGuards,
} from '@nestjs/common';
import { ApiTags, ApiOperation, ApiResponse, ApiBearerAuth } from '@nestjs/swagger';
import { ExaminationService } from './examination.service';
import { CreateExaminationDto, CreateExamSubjectDto, CreateMarkDto, CreateGradeConfigurationDto } from './dtos/examination.dto';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { PermissionsGuard } from '../auth/permissions.guard';

@ApiTags('Examinations')
@Controller('examinations')
@UseGuards(JwtAuthGuard, PermissionsGuard)
@ApiBearerAuth()
export class ExaminationController {
  constructor(private readonly examinationService: ExaminationService) {}

  @Post()
  @ApiOperation({ summary: 'Create examination' })
  createExamination(@Body() dto: CreateExaminationDto) {
    return this.examinationService.createExamination(dto);
  }

  @Get()
  @ApiOperation({ summary: 'Get all examinations' })
  findAllExaminations(@Query('schoolId') schoolId: string) {
    return this.examinationService.findAllExaminations(schoolId);
  }

  @Post('subjects')
  @ApiOperation({ summary: 'Create exam subject' })
  createExamSubject(@Body() dto: CreateExamSubjectDto) {
    return this.examinationService.createExamSubject(dto);
  }

  @Post('marks')
  @ApiOperation({ summary: 'Create mark entry' })
  createMark(@Body() dto: CreateMarkDto) {
    return this.examinationService.createMark(dto);
  }

  @Get('marks/student/:studentId')
  @ApiOperation({ summary: 'Get student marks' })
  getStudentMarks(@Param('studentId') studentId: string) {
    return this.examinationService.getStudentMarks(studentId);
  }

  @Post('grade-configurations')
  @ApiOperation({ summary: 'Create grade configuration' })
  createGradeConfiguration(@Body() dto: CreateGradeConfigurationDto) {
    return this.examinationService.createGradeConfiguration(dto);
  }

  @Get('grade-configurations')
  @ApiOperation({ summary: 'Get grade configurations' })
  getGradeConfigurations(@Query('schoolId') schoolId: string) {
    return this.examinationService.getGradeConfigurations(schoolId);
  }
}
