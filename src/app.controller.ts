import {
  Body,
  Controller,
  Get,
  HttpCode,
  HttpStatus,
  Post,
} from '@nestjs/common';
import { AppService } from './app.service';
import { IOrderData } from './type/printer.constants';
import { PrinterService } from './util/printer';

export interface IOrderItem {
  name: string;
  price: number;
  quantity: number;
}
@Controller()
export class AppController {
  constructor(
    private readonly appService: AppService,
    private readonly printerService: PrinterService,
  ) {}

  @Get()
  getHello(): string {
    return this.appService.getHello();
  }
  @Post('print-invoice')
  @HttpCode(HttpStatus.OK)
  async print(
    @Body() orderBody: Omit<IOrderData, 'createdAt'>,
  ): Promise<{ status: string }> {
    // Bổ sung ngày tháng hiện tại trước khi in
    const finalData: IOrderData = {
      ...orderBody,
      createdAt: new Date(),
    };

    await this.printerService.printInvoice(finalData);

    return { status: 'Success' };
  }
  @Get('sample-invoice')
  getSampleInvoice(): IOrderItem {
    return {
      name: 'Sample Item 1',
      quantity: 2,
      price: 100,
    };
  }
}
