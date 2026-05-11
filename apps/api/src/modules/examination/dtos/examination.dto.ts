import { IsString, IsOptional, IsUUID, IsNumber, Min, IsDateString, IsEnum, IsBoolean } from 'class-validator';
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { ExamType } from '../entities/examination.entity';

export class CreateExaminationDto {
  @ApiProperty()
  @IsString()
  name: string;

  @ApiProperty()
  @IsUUID()
  schoolId: string;

  @ApiProperty()
  @IsEnum(ExamType)
  examType: ExamType;

  @ApiProperty()
  @IsDateString()
  startDate: Date;

  @ApiProperty()
  @IsDateString()
  endDate: Date;

  @ApiPropertyOptional()
  @IsString()
  @IsOptional()
  academicYear?: string;

  @ApiPropertyOptional()
  @IsBoolean()
  @IsOptional()
  isActive?: boolean;
}

export class UpdateExaminationDto {
  @ApiPropertyOptional()
  @IsString()
  @IsOptional()
  name?: string;

  @ApiPropertyOptional()
  @IsEnum(ExamType)
  @IsOptional()
  examType?: ExamType;

  @ApiPropertyOptional()
  @IsDateString()
  @IsOptional()
  startDate?: Date;

  @ApiPropertyOptional()
  @IsDateString()
  @IsOptional()
  endDate?: Date;

  @ApiPropertyOptional()
  @IsString()
  @IsOptional()
  academicYear?: string;

  @ApiPropertyOptional()
  @IsBoolean()
  @IsOptional()
  isActive?: boolean;
}

export class CreateExamSubjectDto {
  @ApiProperty()
  @IsUUID()
  examinationId: string;

  @ApiProperty()
  @IsUUID()
  classId: string;

  @ApiProperty()
  @IsString()
  subjectName: string;

  @ApiPropertyOptional()
  @IsNumber()
  @Min(1)
  @IsOptional()
  totalMarks?: number;

  @ApiPropertyOptional()
  @IsNumber()
  @Min(1)
  @IsOptional()
  passMarks?: number;

  @ApiPropertyOptional()
  @IsDateString()
  @IsOptional()
  examDate?: Date;

  @ApiPropertyOptional()
  @IsNumber()
  @Min(1)
  @IsOptional()
  duration?: number;
}

export class UpdateExamSubjectDto {
  @ApiPropertyOptional()
  @IsString()
  @IsOptional()
  subjectName?: string;

  @ApiPropertyOptional()
  @IsNumber()
  @Min(1)
  @IsOptional()
  totalMarks?: number;

  @ApiPropertyOptional()
  @IsNumber()
  @Min(1)
  @IsOptional()
  passMarks?: number;

  @ApiPropertyOptional()
  @IsDateString()
  @IsOptional()
  examDate?: Date;

  @ApiPropertyOptional()
  @IsNumber()
  @Min(1)
  @IsOptional()
  duration?: number;
}

export class CreateMarkDto {
  @ApiProperty()
  @IsUUID()
  examSubjectId: string;

  @ApiProperty()
  @IsUUID()
  studentId: string;

  @ApiProperty()
  @IsNumber()
  @Min(0)
  marksObtained: number;

  @ApiPropertyOptional()
  @IsString()
  @IsOptional()
  grade?: string;

  @ApiPropertyOptional()
  @IsString()
  @IsOptional()
  remarks?: string;
}

export class UpdateMarkDto {
  @ApiPropertyOptional()
  @IsNumber()
  @Min(0)
  @IsOptional()
  marksObtained?: number;

  @ApiPropertyOptional()
  @IsString()
  @IsOptional()
  grade?: string;

  @ApiPropertyOptional()
  @IsString()
  @IsOptional()
  remarks?: string;
}

export class CreateGradeConfigurationDto {
  @ApiProperty()
  @IsUUID()
  schoolId: string;

  @ApiProperty()
  @IsString()
  grade: string;

  @ApiProperty()
  @IsNumber()
  @Min(0)
  @Max(100)
  minPercentage: number;

  @ApiProperty()
  @IsNumber()
  @Min(0)
  @Max(100)
  maxPercentage: number;

  @ApiPropertyOptional()
  @IsNumber()
  @IsOptional()
  gradePoint?: number;

  @ApiPropertyOptional()
  @IsString()
  @IsOptional()
  description?: string;
}
