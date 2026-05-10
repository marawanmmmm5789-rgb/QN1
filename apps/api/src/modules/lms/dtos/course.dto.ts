import { IsString, IsOptional, IsUUID, IsNumber, Min, IsBoolean, IsEnum } from 'class-validator';
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { CourseStatus, ContentType } from '../entities/course.entity';

export class CreateCourseDto {
  @ApiProperty()
  @IsString()
  title: string;

  @ApiPropertyOptional()
  @IsString()
  @IsOptional()
  description?: string;

  @ApiProperty()
  @IsUUID()
  instructorId: string;

  @ApiProperty()
  @IsUUID()
  schoolId: string;

  @ApiPropertyOptional()
  @IsEnum(CourseStatus)
  @IsOptional()
  status?: CourseStatus;

  @ApiPropertyOptional()
  @IsString()
  @IsOptional()
  thumbnail?: string;
}

export class UpdateCourseDto {
  @ApiPropertyOptional()
  @IsString()
  @IsOptional()
  title?: string;

  @ApiPropertyOptional()
  @IsString()
  @IsOptional()
  description?: string;

  @ApiPropertyOptional()
  @IsEnum(CourseStatus)
  @IsOptional()
  status?: CourseStatus;

  @ApiPropertyOptional()
  @IsString()
  @IsOptional()
  thumbnail?: string;
}

export class CreateCourseModuleDto {
  @ApiProperty()
  @IsString()
  title: string;

  @ApiPropertyOptional()
  @IsString()
  @IsOptional()
  description?: string;

  @ApiProperty()
  @IsUUID()
  courseId: string;

  @ApiPropertyOptional()
  @IsNumber()
  @Min(0)
  @IsOptional()
  order?: number;
}

export class CreateCourseContentDto {
  @ApiProperty()
  @IsString()
  title: string;

  @ApiPropertyOptional()
  @IsString()
  @IsOptional()
  description?: string;

  @ApiProperty()
  @IsEnum(ContentType)
  contentType: ContentType;

  @ApiPropertyOptional()
  @IsString()
  @IsOptional()
  contentUrl?: string;

  @ApiPropertyOptional()
  @IsString()
  @IsOptional()
  attachmentUrl?: string;

  @ApiProperty()
  @IsUUID()
  moduleId: string;

  @ApiPropertyOptional()
  @IsNumber()
  @Min(0)
  @IsOptional()
  order?: number;

  @ApiPropertyOptional()
  @IsBoolean()
  @IsOptional()
  isRequired?: boolean;

  @ApiPropertyOptional()
  @IsNumber()
  @Min(0)
  @IsOptional()
  duration?: number;
}

export class EnrollStudentDto {
  @ApiProperty()
  @IsUUID()
  courseId: string;

  @ApiProperty()
  @IsUUID()
  studentId: string;
}

export class CreateAssignmentDto {
  @ApiProperty()
  @IsString()
  title: string;

  @ApiPropertyOptional()
  @IsString()
  @IsOptional()
  description?: string;

  @ApiProperty()
  @IsUUID()
  courseId: string;

  @ApiProperty()
  @IsString()
  dueDate: Date;

  @ApiPropertyOptional()
  @IsNumber()
  @Min(1)
  @IsOptional()
  totalMarks?: number;

  @ApiPropertyOptional()
  @IsString()
  @IsOptional()
  attachmentUrl?: string;
}

export class SubmitAssignmentDto {
  @ApiProperty()
  @IsUUID()
  assignmentId: string;

  @ApiPropertyOptional()
  @IsString()
  @IsOptional()
  submissionText?: string;

  @ApiPropertyOptional()
  @IsString()
  @IsOptional()
  attachmentUrl?: string;
}

export class GradeAssignmentDto {
  @ApiProperty()
  @IsUUID()
  submissionId: string;

  @ApiProperty()
  @IsNumber()
  @Min(0)
  marksObtained: number;

  @ApiPropertyOptional()
  @IsString()
  @IsOptional()
  feedback?: string;
}

export class CreateQuizDto {
  @ApiProperty()
  @IsString()
  title: string;

  @ApiPropertyOptional()
  @IsString()
  @IsOptional()
  description?: string;

  @ApiProperty()
  @IsUUID()
  courseId: string;

  @ApiPropertyOptional()
  @IsNumber()
  @Min(1)
  @IsOptional()
  duration?: number;

  @ApiPropertyOptional()
  @IsNumber()
  @Min(1)
  @IsOptional()
  totalMarks?: number;

  @ApiPropertyOptional()
  @IsNumber()
  @Min(1)
  @Max(100)
  @IsOptional()
  passingPercentage?: number;
}

export class CreateQuizQuestionDto {
  @ApiProperty()
  @IsUUID()
  quizId: string;

  @ApiProperty()
  @IsString()
  questionText: string;

  @ApiProperty()
  @IsString()
  questionType: string;

  @ApiProperty()
  options: string[];

  @ApiProperty()
  correctAnswer: string;

  @ApiPropertyOptional()
  @IsNumber()
  @Min(1)
  @IsOptional()
  marks?: number;

  @ApiPropertyOptional()
  @IsNumber()
  @Min(0)
  @IsOptional()
  order?: number;
}

export class SubmitQuizAttemptDto {
  @ApiProperty()
  @IsUUID()
  quizId: string;

  @ApiProperty()
  answers: Record<string, string>;
}
