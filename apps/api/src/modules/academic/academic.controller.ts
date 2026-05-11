import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
  Query,
  UseGuards,
  Request,
} from '@nestjs/common';
import { ApiTags, ApiOperation, ApiResponse, ApiBearerAuth } from '@nestjs/swagger';
import { AcademicService } from './academic.service';
import { CreateClassDto, UpdateClassDto, CreateSectionDto, UpdateSectionDto, CreateSubjectDto, UpdateSubjectDto } from './dtos/class.dto';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { PermissionsGuard } from '../auth/permissions.guard';

@ApiTags('Academic Management')
@Controller('academic')
@UseGuards(JwtAuthGuard, PermissionsGuard)
@ApiBearerAuth()
export class AcademicController {
  constructor(private readonly academicService: AcademicService) {}

  // Class Endpoints
  @Post('classes')
  @ApiOperation({ summary: 'Create a new class' })
  @ApiResponse({ status: 201, description: 'Class created successfully' })
  createClass(@Body() dto: CreateClassDto) {
    return this.academicService.createClass(dto);
  }

  @Get('classes')
  @ApiOperation({ summary: 'Get all classes for a school' })
  @ApiResponse({ status: 200, description: 'List of classes' })
  findAllClasses(@Query('schoolId') schoolId: string) {
    return this.academicService.findAllClasses(schoolId);
  }

  @Get('classes/:id')
  @ApiOperation({ summary: 'Get class by ID' })
  @ApiResponse({ status: 200, description: 'Class details' })
  findClassById(@Param('id') id: string) {
    return this.academicService.findClassById(id);
  }

  @Patch('classes/:id')
  @ApiOperation({ summary: 'Update class' })
  @ApiResponse({ status: 200, description: 'Class updated successfully' })
  updateClass(@Param('id') id: string, @Body() dto: UpdateClassDto) {
    return this.academicService.updateClass(id, dto);
  }

  @Delete('classes/:id')
  @ApiOperation({ summary: 'Delete class' })
  @ApiResponse({ status: 200, description: 'Class deleted successfully' })
  deleteClass(@Param('id') id: string) {
    return this.academicService.deleteClass(id);
  }

  // Section Endpoints
  @Post('sections')
  @ApiOperation({ summary: 'Create a new section' })
  @ApiResponse({ status: 201, description: 'Section created successfully' })
  createSection(@Body() dto: CreateSectionDto) {
    return this.academicService.createSection(dto);
  }

  @Get('sections')
  @ApiOperation({ summary: 'Get all sections' })
  @ApiResponse({ status: 200, description: 'List of sections' })
  findAllSections(@Query('classId') classId?: string) {
    return this.academicService.findAllSections(classId);
  }

  @Patch('sections/:id')
  @ApiOperation({ summary: 'Update section' })
  @ApiResponse({ status: 200, description: 'Section updated successfully' })
  updateSection(@Param('id') id: string, @Body() dto: UpdateSectionDto) {
    return this.academicService.updateSection(id, dto);
  }

  @Delete('sections/:id')
  @ApiOperation({ summary: 'Delete section' })
  @ApiResponse({ status: 200, description: 'Section deleted successfully' })
  deleteSection(@Param('id') id: string) {
    return this.academicService.deleteSection(id);
  }

  // Subject Endpoints
  @Post('subjects')
  @ApiOperation({ summary: 'Create a new subject' })
  @ApiResponse({ status: 201, description: 'Subject created successfully' })
  createSubject(@Body() dto: CreateSubjectDto) {
    return this.academicService.createSubject(dto);
  }

  @Get('subjects')
  @ApiOperation({ summary: 'Get all subjects for a school' })
  @ApiResponse({ status: 200, description: 'List of subjects' })
  findAllSubjects(@Query('schoolId') schoolId: string) {
    return this.academicService.findAllSubjects(schoolId);
  }

  @Patch('subjects/:id')
  @ApiOperation({ summary: 'Update subject' })
  @ApiResponse({ status: 200, description: 'Subject updated successfully' })
  updateSubject(@Param('id') id: string, @Body() dto: UpdateSubjectDto) {
    return this.academicService.updateSubject(id, dto);
  }

  @Delete('subjects/:id')
  @ApiOperation({ summary: 'Delete subject' })
  @ApiResponse({ status: 200, description: 'Subject deleted successfully' })
  deleteSubject(@Param('id') id: string) {
    return this.academicService.deleteSubject(id);
  }
}
