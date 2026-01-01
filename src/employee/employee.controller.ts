/*
https://docs.nestjs.com/controllers#controllers
*/

import {
  Controller,
  Delete,
  Get,
  Post,
  Put,
  Body,
  Param,
  UseGuards,
} from '@nestjs/common';
import { EmployeeService } from './employee.service';
import { createEmployeeDto } from './employee.service';
import { AuthGuard } from 'src/auth/auth.guard';
@Controller('employee')
export class EmployeeController {
  constructor(private readonly employeeService: EmployeeService) {}
  @UseGuards(AuthGuard)
  @Get()
  async getAllEmployees() {
    return await this.employeeService.getAllEmployees();
  }
  @Post()
  async createEmployee(@Body() createEmployeeDto: createEmployeeDto) {
    return await this.employeeService.createEmployee(createEmployeeDto);
  }
  @Put(':id')
  async updateEmployee(
    @Param('id') id: string,
    @Body() updateEmployeeDto: Partial<createEmployeeDto>,
  ) {
    return await this.employeeService.updateEmployee(id, updateEmployeeDto);
  }
  @Delete(':id')
  async deleteEmployee(@Param('id') id: string) {
    return await this.employeeService.deleteEmployee(id);
  }
  @Get(':id')
  async getEmployeeById(@Param('id') id: string) {
    return await this.employeeService.getEmployeeById(id);
  }
}
