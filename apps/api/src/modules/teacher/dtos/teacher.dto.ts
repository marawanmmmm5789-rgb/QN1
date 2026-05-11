import { IsString, IsOptional, IsInt, Min, IsUUID, IsDateString, IsEnum } from 'class-validator';
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';

export class CreateTeacherDto {
  @ApiProperty()
  @IsUUID()
  userId: string;

  @ApiProperty()
  @IsString()
  employeeId: string;

  @ApiProperty()
  @IsUUID()
  schoolId: string;

  @ApiProperty()
  @IsString()
  qualification: string;

  @ApiPropertyOptional()
  @IsInt()
  @Min(0)
  @IsOptional()
  experience?: number;

  @ApiPropertyOptional()
  @IsString()
  @IsOptional()
  specialization?: string;

  @ApiPropertyOptional()
  @IsEnum(['active', 'inactive', 'terminated'])
  @IsOptional()
  employmentStatus?: string;

  @ApiPropertyOptional()
  @IsDateString()
  @IsOptional()
  dateOfJoining?: Date;
}

export class UpdateTeacherDto {
  @ApiPropertyOptional()
  @IsString()
  @IsOptional()
  employeeId?: string;

  @ApiPropertyOptional()
  @IsString()
  @IsOptional()
  qualification?: string;

  @ApiPropertyOptional()
  @IsInt()
  @Min(0)
  @IsOptional()
  experience?: number;

  @ApiPropertyOptional()
  @IsString()
  @IsOptional()
  specialization?: string;

  @ApiPropertyOptional()
  @IsEnum(['active', 'inactive', 'terminated'])
  @IsOptional()
  employmentStatus?: string;

  @ApiPropertyOptional()
  @IsDateString()
  @IsOptional()
  dateOfJoining?: Date;
}
