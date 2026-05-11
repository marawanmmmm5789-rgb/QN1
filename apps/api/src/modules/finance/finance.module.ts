import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { FinanceController } from './finance.controller';
import { FinanceService } from './finance.service';
import { FeeStructure, FeeInvoice, FeePayment } from './entities/fee.entity';

@Module({
  imports: [TypeOrmModule.forFeature([FeeStructure, FeeInvoice, FeePayment])],
  controllers: [FinanceController],
  providers: [FinanceService],
  exports: [FinanceService, TypeOrmModule],
})
export class FinanceModule {}
