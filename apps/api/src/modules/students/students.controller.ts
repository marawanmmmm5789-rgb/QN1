import {
  Controller,
  Get,
  Post,
  Put,
  Delete,
  Body,
  Param,
  Query,
  UseGuards,
  ParseUUIDPipe,
} from '@nestjs/common';
import { ApiTags, ApiOperation, ApiResponse } from '@nestjs/swagger';
import { StudentsService } from './students.service';
import { CreateStudentDto, UpdateStudentDto, EnrollStudentDto } from './dto/create-student.dto';
import { StudentResponseDto, StudentListResponseDto } from './dto/student-response.dto';
import { AuthGuard } from '../../auth/guards/auth.guard';
import { RequirePermissions } from '../../common/decorators/permissions.decorator';
import { CurrentUser } from '../../common/decorators/current-user.decorator';

@ApiTags('students')
@Controller('students')
@UseGuards(AuthGuard)
export class StudentsController {
  constructor(private readonly studentsService: StudentsService) {}

  @Post()
  @RequirePermissions('students.create')
  @ApiOperation({ summary: 'Create a new student' })
  @ApiResponse({ status: 201, type: StudentResponseDto })
  async create(@Body() createStudentDto: CreateStudentDto, @CurrentUser() user: any) {
    return this.studentsService.create(createStudentDto, user.id);
  }

  @Get()
  @RequirePermissions('students.view')
  @ApiOperation({ summary: 'Get all students with pagination and filters' })
  @ApiResponse({ status: 200, type: StudentListResponseDto })
  async findAll(
    @Query('page', query => parseInt(query, 10) || 1) page: number = 1,
    @Query('limit', query => parseInt(query, 10) || 10) limit: number = 10,
    @Query('search') search?: string,
    @Query('classId') classId?: string,
    @Query('gradeId') gradeId?: string,
    @Query('status') status?: 'active' | 'inactive',
  ) {
    return this.studentsService.findAll({
      page,
      limit,
      search,
      classId,
      gradeId,
      status,
    });
  }

  @Get(':id')
  @RequirePermissions('students.view')
  @ApiOperation({ summary: 'Get student by ID' })
  @ApiResponse({ status: 200, type: StudentResponseDto })
  async findOne(@Param('id', ParseUUIDPipe) id: string) {
    return this.studentsService.findOne(id);
  }

  @Put(':id')
  @RequirePermissions('students.update')
  @ApiOperation({ summary: 'Update student information' })
  @ApiResponse({ status: 200, type: StudentResponseDto })
  async update(
    @Param('id', ParseUUIDPipe) id: string,
    @Body() updateStudentDto: UpdateStudentDto,
    @CurrentUser() user: any,
  ) {
    return this.studentsService.update(id, updateStudentDto, user.id);
  }

  @Delete(':id')
  @RequirePermissions('students.delete')
  @ApiOperation({ summary: 'Deactivate/Delete student' })
  @ApiResponse({ status: 200 })
  async remove(@Param('id', ParseUUIDPipe) id: string, @CurrentUser() user: any) {
    return this.studentsService.remove(id, user.id);
  }

  @Post(':id/enroll')
  @RequirePermissions('students.manage')
  @ApiOperation({ summary: 'Enroll student in a class' })
  @ApiResponse({ status: 200, type: StudentResponseDto })
  async enroll(
    @Param('id', ParseUUIDPipe) id: string,
    @Body() enrollDto: EnrollStudentDto,
    @CurrentUser() user: any,
  ) {
    return this.studentsService.enrollInClass(id, enrollDto, user.id);
  }

  @Get(':id/attendance')
  @RequirePermissions('attendance.view')
  @ApiOperation({ summary: 'Get student attendance records' })
  @ApiResponse({ status: 200 })
  async getAttendance(
    @Param('id', ParseUUIDPipe) id: string,
    @Query('startDate') startDate?: string,
    @Query('endDate') endDate?: string,
  ) {
    return this.studentsService.getAttendanceRecords(id, { startDate, endDate });
  }

  @Get(':id/grades')
  @RequirePermissions('grades.view')
  @ApiOperation({ summary: 'Get student grades' })
  @ApiResponse({ status: 200 })
  async getGrades(@Param('id', ParseUUIDPipe) id: string) {
    return this.studentsService.getGrades(id);
  }

  @Get(':id/courses')
  @RequirePermissions('courses.view')
  @ApiOperation({ summary: 'Get enrolled courses for student' })
  @ApiResponse({ status: 200 })
  async getCourses(@Param('id', ParseUUIDPipe) id: string) {
    return this.studentsService.getEnrolledCourses(id);
  }

  @Get('stats/overview')
  @RequirePermissions('students.view')
  @ApiOperation({ summary: 'Get student statistics overview' })
  @ApiResponse({ status: 200 })
  async getOverview() {
    return this.studentsService.getStatistics();
  }
}
