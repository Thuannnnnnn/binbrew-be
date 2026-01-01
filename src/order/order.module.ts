/*
https://docs.nestjs.com/modules
*/

import { Module } from '@nestjs/common';
import { OrderService } from './order.service';
import { OrderController } from './order.controller';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Order } from './entities/order.entity';
import { ProductInOrder } from './entities/productInOrder.entity';

@Module({
  imports: [TypeOrmModule.forFeature([Order, ProductInOrder])],
  controllers: [OrderController],
  providers: [OrderService],
  exports: [OrderService],
})
export class OrderModule {}
