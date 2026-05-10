import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Course, CourseModule, CourseContent, Enrollment, Assignment, AssignmentSubmission, Quiz, QuizAttempt } from './entities/course.entity';
import { CreateCourseDto, UpdateCourseDto, CreateCourseModuleDto, CreateCourseContentDto, EnrollStudentDto, CreateAssignmentDto, SubmitAssignmentDto, GradeAssignmentDto, CreateQuizDto, SubmitQuizAttemptDto } from './dtos/course.dto';

@Injectable()
export class LmsService {
  constructor(
    @InjectRepository(Course)
    private courseRepo: Repository<Course>,
    @InjectRepository(CourseModule)
    private moduleRepo: Repository<CourseModule>,
    @InjectRepository(CourseContent)
    private contentRepo: Repository<CourseContent>,
    @InjectRepository(Enrollment)
    private enrollmentRepo: Repository<Enrollment>,
    @InjectRepository(Assignment)
    private assignmentRepo: Repository<Assignment>,
    @InjectRepository(AssignmentSubmission)
    private submissionRepo: Repository<AssignmentSubmission>,
    @InjectRepository(Quiz)
    private quizRepo: Repository<Quiz>,
    @InjectRepository(QuizAttempt)
    private quizAttemptRepo: Repository<QuizAttempt>,
  ) {}

  // Course Management
  async createCourse(dto: CreateCourseDto): Promise<Course> {
    const course = this.courseRepo.create(dto);
    return await this.courseRepo.save(course);
  }

  async findAllCourses(schoolId?: string, instructorId?: string): Promise<Course[]> {
    const where: any = {};
    if (schoolId) where.school = { id: schoolId };
    if (instructorId) where.instructor = { id: instructorId };
    return await this.courseRepo.find({ where, relations: ['instructor', 'school', 'modules'] });
  }

  async enrollStudent(dto: EnrollStudentDto): Promise<Enrollment> {
    const enrollment = this.enrollmentRepo.create(dto);
    return await this.enrollmentRepo.save(enrollment);
  }

  async getStudentCourses(studentId: string): Promise<Course[]> {
    const enrollments = await this.enrollmentRepo.find({
      where: { student: { id: studentId } },
      relations: ['course', 'course.instructor'],
    });
    return enrollments.map(e => e.course);
  }

  // Module & Content
  async createModule(dto: CreateCourseModuleDto): Promise<CourseModule> {
    const module = this.moduleRepo.create(dto);
    return await this.moduleRepo.save(module);
  }

  async createContent(dto: CreateCourseContentDto): Promise<CourseContent> {
    const content = this.contentRepo.create(dto);
    return await this.contentRepo.save(content);
  }

  // Assignments
  async createAssignment(dto: CreateAssignmentDto): Promise<Assignment> {
    const assignment = this.assignmentRepo.create(dto);
    return await this.assignmentRepo.save(assignment);
  }

  async submitAssignment(dto: SubmitAssignmentDto): Promise<AssignmentSubmission> {
    const submission = this.submissionRepo.create(dto);
    return await this.submissionRepo.save(submission);
  }

  async gradeAssignment(dto: GradeAssignmentDto): Promise<AssignmentSubmission> {
    const submission = await this.submissionRepo.findOne({ where: { id: dto.submissionId } });
    if (!submission) throw new NotFoundException('Submission not found');
    submission.marksObtained = dto.marksObtained;
    submission.feedback = dto.feedback;
    submission.status = 'graded';
    return await this.submissionRepo.save(submission);
  }

  // Quizzes
  async createQuiz(dto: CreateQuizDto): Promise<Quiz> {
    const quiz = this.quizRepo.create(dto);
    return await this.quizRepo.save(quiz);
  }

  async submitQuizAttempt(dto: SubmitQuizAttemptDto, studentId: string): Promise<QuizAttempt> {
    const attempt = this.quizAttemptRepo.create({
      quizId: dto.quizId,
      studentId,
      answers: dto.answers,
      isCompleted: true,
      completedAt: new Date(),
    });
    return await this.quizAttemptRepo.save(attempt);
  }
}
