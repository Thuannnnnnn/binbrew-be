import {
  Injectable,
  BadRequestException,
  NotFoundException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
// import { IsDate, IsNotEmpty, IsString } from 'class-validator';
import { EmployeeRole } from './entities/employee.entityt';
import { Employee } from './entities/employee.entityt';
export class createEmployeeDto {
  name: string;
  DOB: Date;
  role: EmployeeRole;
  username: string;
  password: string;
}

@Injectable()
export class EmployeeService {
  constructor(
    @InjectRepository(Employee)
    private readonly employeeRepository: Repository<Employee>,
  ) {}
  async createEmployee(createEmployeeDto: createEmployeeDto) {
    if (
      !createEmployeeDto.name ||
      !createEmployeeDto.DOB ||
      !createEmployeeDto.role ||
      !createEmployeeDto.username ||
      !createEmployeeDto.password
    ) {
      throw new BadRequestException('All fields are required');
    }
    const employee = new Employee();
    employee.name = createEmployeeDto.name;
    employee.DOB = createEmployeeDto.DOB;
    employee.role = createEmployeeDto.role;
    employee.username = createEmployeeDto.username;
    employee.password = createEmployeeDto.password;
    return await this.employeeRepository.save(employee);
  }
  async getAllEmployees(): Promise<Employee[]> {
    return await this.employeeRepository.find();
  }
  async getEmployeeById(employeeID: string): Promise<Employee> {
    const employee = await this.employeeRepository.findOneBy({ employeeID });
    if (!employee) {
      throw new NotFoundException('Employee not found');
    }
    return employee;
  }
  async updateEmployee(
    employeeID: string,
    updateEmployeeDto: Partial<createEmployeeDto>,
  ): Promise<Employee> {
    const employee = await this.employeeRepository.findOneBy({ employeeID });
    if (!employee) {
      throw new NotFoundException('Employee not found');
    }
    Object.assign(employee, updateEmployeeDto);
    return await this.employeeRepository.save(employee);
  }
  async deleteEmployee(employeeID: string): Promise<void> {
    await this.employeeRepository.delete({ employeeID });
  }
  async findByUsername(username: string): Promise<Employee | null> {
    return await this.employeeRepository.findOneBy({ username });
  }
}
