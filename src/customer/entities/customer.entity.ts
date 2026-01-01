import { Order } from '../../order/entities/order.entity';
import { Entity, PrimaryGeneratedColumn, Column, OneToMany } from 'typeorm';

@Entity('customer')
export class Customer {
  @PrimaryGeneratedColumn('uuid')
  customerID: string;
  @Column()
  name: string;
  @Column({ nullable: true })
  DOB: Date;
  @Column({ nullable: true })
  phone: string;
  @Column({ nullable: true })
  Email: string;
  @Column({ nullable: true })
  password: string;
  @OneToMany(() => Order, (order) => order.customers, { nullable: true })
  orders: Order[];
}
