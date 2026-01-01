import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
  ManyToOne,
  JoinColumn,
  OneToMany,
} from 'typeorm';
import { Customer } from '../../customer/entities/customer.entity.js';
import { ProductInOrder } from './productInOrder.entity.js';

export enum OrderStatus {
  PENDING = 'PENDING',
  PROCESSING = 'PROCESSING',
  COMPLETED = 'COMPLETED',
  CANCELLED = 'CANCELLED',
}

@Entity('orders')
export class Order {
  @PrimaryGeneratedColumn('uuid')
  orderID: string;
  @Column({ nullable: true })
  customerId: string;
  @ManyToOne(() => Customer, (customer) => customer.orders, { nullable: true })
  @JoinColumn({ name: 'customerId' })
  customers: Customer;
  @CreateDateColumn({ type: 'timestamp' })
  orderDate: Date;
  @Column('decimal')
  totalAmount: number;
  @Column({ nullable: true })
  note: string;
  @Column()
  status: OrderStatus;
  @Column({ nullable: true })
  discount: number;
  @OneToMany(() => ProductInOrder, (productInOrder) => productInOrder.order)
  productInOrders: ProductInOrder[];
}
