import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { FeeStructure, FeeInvoice, FeePayment } from './entities/fee.entity';
import { CreateFeeStructureDto, UpdateFeeStructureDto, CreateFeeInvoiceDto, UpdateFeeInvoiceDto, CreateFeePaymentDto } from './dtos/fee.dto';

@Injectable()
export class FinanceService {
  constructor(
    @InjectRepository(FeeStructure)
    private feeStructureRepo: Repository<FeeStructure>,
    @InjectRepository(FeeInvoice)
    private feeInvoiceRepo: Repository<FeeInvoice>,
    @InjectRepository(FeePayment)
    private feePaymentRepo: Repository<FeePayment>,
  ) {}

  // Fee Structure
  async createFeeStructure(dto: CreateFeeStructureDto): Promise<FeeStructure> {
    const feeStructure = this.feeStructureRepo.create(dto);
    return await this.feeStructureRepo.save(feeStructure);
  }

  async findAllFeeStructures(schoolId: string): Promise<FeeStructure[]> {
    return await this.feeStructureRepo.find({
      where: { school: { id: schoolId } },
      relations: ['school'],
    });
  }

  // Fee Invoice
  async createFeeInvoice(dto: CreateFeeInvoiceDto): Promise<FeeInvoice> {
    const invoice = this.feeInvoiceRepo.create(dto);
    invoice.invoiceNumber = `INV-${Date.now()}`;
    return await this.feeInvoiceRepo.save(invoice);
  }

  async findAllInvoices(studentId?: string): Promise<FeeInvoice[]> {
    const where = studentId ? { student: { id: studentId } } : {};
    return await this.feeInvoiceRepo.find({
      where,
      relations: ['student', 'feeStructure'],
    });
  }

  async recordPayment(dto: CreateFeePaymentDto): Promise<FeePayment> {
    const payment = this.feePaymentRepo.create(dto);
    payment.transactionId = `TXN-${Date.now()}`;
    return await this.feePaymentRepo.save(payment);
  }
}
