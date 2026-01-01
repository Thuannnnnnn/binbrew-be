/*
https://docs.nestjs.com/modules
*/

import { Module } from '@nestjs/common';
import { JwtModule, JwtService } from '@nestjs/jwt';
import { AuthController } from './auth.controller';
import { AuthService } from './auth.service';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Employee } from '../employee/entities/employee.entityt';
import { EmployeeModule } from '../employee/employee.module';
import { EmployeeService } from 'src/employee/employee.service';
import { jwtConstants } from './constants';

@Module({
  imports: [
    JwtModule.register({
      secret: jwtConstants.secret,
      signOptions: { expiresIn: '7d' },
    }),
    TypeOrmModule.forFeature([Employee]),
    EmployeeModule,
  ],
  controllers: [AuthController],
  providers: [AuthService, EmployeeService, JwtService],
})
export class AuthModule {}
