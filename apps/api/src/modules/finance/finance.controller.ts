import {
  Controller,
  Get,
  Post,
  Body,
  Param,
  Query,
  UseGuards,
} from '@nestjs/common';
import { ApiTags, ApiOperation, ApiResponse, ApiBearerAuth } from '@nestjs/swagger';
import { FinanceService } from './finance.service';
import { CreateFeeStructureDto, CreateFeeInvoiceDto, CreateFeePaymentDto } from './dtos/fee.dto';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { PermissionsGuard } from '../auth/permissions.guard';

@ApiTags('Finance')
@Controller('finance')
@UseGuards(JwtAuthGuard, PermissionsGuard)
@ApiBearerAuth()
export class FinanceController {
  constructor(private readonly financeService: FinanceService) {}

  @Post('fee-structures')
  @ApiOperation({ summary: 'Create fee structure' })
  createFeeStructure(@Body() dto: CreateFeeStructureDto) {
    return this.financeService.createFeeStructure(dto);
  }

  @Get('fee-structures')
  @ApiOperation({ summary: 'Get all fee structures' })
  findAllFeeStructures(@Query('schoolId') schoolId: string) {
    return this.financeService.findAllFeeStructures(schoolId);
  }

  @Post('invoices')
  @ApiOperation({ summary: 'Create fee invoice' })
  createFeeInvoice(@Body() dto: CreateFeeInvoiceDto) {
    return this.financeService.createFeeInvoice(dto);
  }

  @Get('invoices')
  @ApiOperation({ summary: 'Get all invoices' })
  findAllInvoices(@Query('studentId') studentId?: string) {
    return this.financeService.findAllInvoices(studentId);
  }

  @Post('payments')
  @ApiOperation({ summary: 'Record fee payment' })
  recordPayment(@Body() dto: CreateFeePaymentDto) {
    return this.financeService.recordPayment(dto);
  }
}
