import {
  Body,
  Controller,
  Get,
  Post,
  Param,
  HttpStatus,
  HttpCode,
} from '@nestjs/common';
import { OrderService } from './order.service';
import type { CreateOrderDto } from './order.service';
import { Order } from './entities/order.entity';

@Controller('orders')
export class OrderController {
  constructor(private readonly orderService: OrderService) {}
  @Get('dashboard')
  async getDashboard() {
    return await this.orderService.getDashboardStats();
  }

  @Get('reports/all-time')
  async getAllTimeReports() {
    return await this.orderService.getAllTimeStats();
  }

  @Post()
  @HttpCode(HttpStatus.CREATED)
  async createOrder(@Body() createOrderDto: CreateOrderDto): Promise<Order> {
    return this.orderService.createOrder(createOrderDto);
  }

  @Get()
  @HttpCode(HttpStatus.OK)
  async findAllOrders(): Promise<any> {
    return this.orderService.findAllOrders();
  }

  @Get(':id')
  @HttpCode(HttpStatus.OK)
  async findOne(@Param('id') id: string): Promise<Order> {
    return this.orderService.findOrderById(id);
  }
}
