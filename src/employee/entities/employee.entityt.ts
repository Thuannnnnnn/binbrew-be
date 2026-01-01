import { Entity, PrimaryGeneratedColumn, Column } from 'typeorm';

export enum EmployeeRole {
  ADMIN = 'ADMIN',
  MANAGER = 'MANAGER',
  STAFF = 'STAFF',
}

@Entity('employees')
export class Employee {
  @PrimaryGeneratedColumn('uuid')
  employeeID: string;

  @Column({ type: 'varchar', length: 100 })
  name: string;

  @Column({ type: 'date' })
  DOB: Date;

  @Column({ type: 'enum', enum: EmployeeRole })
  role: EmployeeRole;

  @Column({ type: 'varchar', length: 50, unique: true })
  username: string;

  @Column({ type: 'varchar', length: 255 })
  password: string;
}
