import { OrderModule } from './order/order.module';
import { OrderService } from './order/order.service';
import { OrderController } from './order/order.controller';
import { CustomerModule } from './customer/customer.module';
import { CustomerService } from './customer/customer.service';
import { CustomerController } from './customer/customer.controller';
import { ProductModule } from './product/product.module';
import { ProductService } from './product/product.service';
import { ProductController } from './product/product.controller';
import { AuthModule } from './auth/auth.module';
import { AuthService } from './auth/auth.service';
import { AuthController } from './auth/auth.controller';
import { EmployeeModule } from './employee/employee.module';
import { EmployeeService } from './employee/employee.service';
import { EmployeeController } from './employee/employee.controller';
import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { PrinterService } from './util/printer';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Employee } from './employee/entities/employee.entityt';
import { ConfigModule } from '@nestjs/config';
import { JwtModule } from '@nestjs/jwt';
import { jwtConstants } from './auth/constants';
import { Product } from './product/entities/product.entity';
import { Customer } from './customer/entities/customer.entity';
import { Order } from './order/entities/order.entity';
import { ProductInOrder } from './order/entities/productInOrder.entity';
@Module({
  imports: [
    OrderModule,
    CustomerModule,
    ProductModule,
    AuthModule,
    ConfigModule,
    EmployeeModule,
    JwtModule.register({
      secret: jwtConstants.secret,
      signOptions: { expiresIn: '7d' },
    }),
    TypeOrmModule.forRoot({
      type: 'postgres',
      host: 'localhost',
      port: 5432,
      username: process.env.POSTGRES_USER ?? 'binbrew',
      password: 'binbrew_password',
      database: process.env.POSTGRES_DB ?? 'binbrew_db',
      autoLoadEntities: true,
      synchronize: true,
    }),
    TypeOrmModule.forFeature([
      Employee,
      Product,
      Customer,
      Order,
      ProductInOrder,
    ]),
  ],
  controllers: [
    OrderController,
    CustomerController,
    ProductController,
    AuthController,
    EmployeeController,
    AppController,
  ],
  providers: [
    OrderService,
    CustomerService,
    ProductService,
    AuthService,
    EmployeeService,
    AppService,
    PrinterService,
  ],
})
export class AppModule {}
