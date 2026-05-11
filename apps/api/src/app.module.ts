import { Module } from '@nestjs/common';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { CacheModule } from '@nestjs/cache-manager';
import { ThrottlerModule } from '@nestjs/throttler';
import * as redisStore from 'cache-manager-redis-store';

// Config
import { config } from './config/app.config';

// Common modules
import { LoggerModule } from './common/logger/logger.module';
import { PrismaModule } from './prisma/prisma.module';
import { AuthModule } from './modules/auth/auth.module';
import { UsersModule } from './modules/users/users.module';
import { RolesModule } from './modules/roles/roles.module';
import { SchoolsModule } from './modules/schools/schools.module';
import { StudentsModule } from './modules/students/students.module';
import { TeachersModule } from './modules/teachers/teachers.module';
import { ClassesModule } from './modules/classes/classes.module';
import { SubjectsModule } from './modules/subjects/subjects.module';
import { AttendanceModule } from './modules/attendance/attendance.module';
import { ExaminationsModule } from './modules/examinations/examinations.module';
import { GradesModule } from './modules/grades/grades.module';
import { FinanceModule } from './modules/finance/finance.module';
import { CoursesModule } from './modules/courses/courses.module';
import { AssignmentsModule } from './modules/assignments/assignments.module';
import { QuizzesModule } from './modules/quizzes/quizzes.module';
import { AnnouncementsModule } from './modules/announcements/announcements.module';
import { NotificationsModule } from './modules/notifications/notifications.module';
import { ReportsModule } from './modules/reports/reports.module';

// New TypeORM-based modules
import { TypeOrmModule } from '@nestjs/typeorm';
import { AcademicModule } from './modules/academic/academic.module';
import { TeacherModule } from './modules/teacher/teacher.module';
import { ExaminationModule } from './modules/examination/examination.module';
import { LmsModule } from './modules/lms/lms.module';
import { CommunicationModule } from './modules/communication/communication.module';
import { HrModule } from './modules/hr/hr.module';

@Module({
  imports: [
    // Configuration
    ConfigModule.forRoot({
      isGlobal: true,
      load: [config],
    }),

    // Prisma ORM (Global)
    PrismaModule,

    // TypeORM for new modules
    TypeOrmModule.forRootAsync({
      useFactory: (configService: ConfigService) => ({
        type: 'postgres',
        host: configService.get('DB_HOST', 'localhost'),
        port: configService.get('DB_PORT', 5432),
        username: configService.get('DB_USERNAME', 'postgres'),
        password: configService.get('DB_PASSWORD', 'postgres'),
        database: configService.get('DB_NAME', 'smslms_db'),
        entities: [__dirname + '/modules/**/entities/*.entity{.ts,.js}'],
        synchronize: configService.get('NODE_ENV') === 'development',
      }),
      inject: [ConfigService],
    }),

    // Redis Cache
    CacheModule.registerAsync({
      isGlobal: true,
      useFactory: (configService) => ({
        store: redisStore,
        host: configService.get('REDIS_HOST', 'localhost'),
        port: configService.get('REDIS_PORT', 6379),
        ttl: configService.get('CACHE_TTL', 300), // 5 minutes default
      }),
      inject: [ConfigService],
    }),

    // Rate Limiting
    ThrottlerModule.forRootAsync({
      useFactory: (configService) => ({
        throttlers: [
          {
            name: 'short',
            ttl: configService.get('THROTTLE_TTL_SHORT', 10000),
            limit: configService.get('THROTTLE_LIMIT_SHORT', 10),
          },
          {
            name: 'medium',
            ttl: configService.get('THROTTLE_TTL_MEDIUM', 60000),
            limit: configService.get('THROTTLE_LIMIT_MEDIUM', 30),
          },
          {
            name: 'long',
            ttl: configService.get('THROTTLE_TTL_LONG', 3600000),
            limit: configService.get('THROTTLE_LIMIT_LONG', 100),
          },
        ],
      }),
      inject: [ConfigService],
    }),

    // Application Modules
    LoggerModule,
    AuthModule,
    UsersModule,
    RolesModule,
    SchoolsModule,
    StudentsModule,
    TeachersModule,
    ClassesModule,
    SubjectsModule,
    AttendanceModule,
    ExaminationsModule,
    GradesModule,
    FinanceModule,
    CoursesModule,
    AssignmentsModule,
    QuizzesModule,
    AnnouncementsModule,
    NotificationsModule,
    ReportsModule,

    // New TypeORM-based modules
    AcademicModule,
    TeacherModule,
    ExaminationModule,
    LmsModule,
    CommunicationModule,
    HrModule,
  ],
})
export class AppModule {}
