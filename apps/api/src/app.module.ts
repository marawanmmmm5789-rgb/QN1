import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { TypeOrmModule } from '@nestjs/typeorm';
import { CacheModule } from '@nestjs/cache-manager';
import { ThrottlerModule } from '@nestjs/throttler';
import * as redisStore from 'cache-manager-redis-store';

// Config
import { config } from './config/app.config';

// Common modules
import { LoggerModule } from './common/logger/logger.module';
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

// Database entities will be imported here
import { User } from './modules/users/entities/user.entity';
import { Role } from './modules/roles/entities/role.entity';
import { School } from './modules/schools/entities/school.entity';

@Module({
  imports: [
    // Configuration
    ConfigModule.forRoot({
      isGlobal: true,
      load: [config],
    }),

    // Database
    TypeOrmModule.forRootAsync({
      useFactory: (configService) => ({
        type: 'postgres',
        host: configService.get('DATABASE_HOST', 'localhost'),
        port: configService.get('DATABASE_PORT', 5432),
        username: configService.get('DATABASE_USER', 'postgres'),
        password: configService.get('DATABASE_PASSWORD', 'postgres'),
        database: configService.get('DATABASE_NAME', 'sms_lms'),
        entities: [
          User,
          Role,
          School,
          // Add all other entities here
        ],
        synchronize: configService.get('NODE_ENV') === 'development',
        logging: configService.get('NODE_ENV') === 'development',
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
  ],
})
export class AppModule {}
