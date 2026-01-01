/*
https://docs.nestjs.com/providers#services
*/

import { Injectable, UnauthorizedException } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { EmployeeService } from 'src/employee/employee.service';
import { Employee } from '../employee/entities/employee.entityt';

@Injectable()
export class AuthService {
  constructor(
    private readonly EmployeeService: EmployeeService,
    private jwtService: JwtService,
  ) {}

  async signIn(
    username: string,
    password: string,
  ): Promise<{ access_token: string; employee: Employee }> {
    const employee = await this.EmployeeService.findByUsername(username);
    if (!employee || employee.password !== password) {
      throw new UnauthorizedException('Invalid credentials');
    }
    const payload = { username: employee.username, sub: employee.employeeID };
    const token: string = this.jwtService.sign(payload);
    return {
      access_token: token,
      employee: employee,
    };
  }
}
