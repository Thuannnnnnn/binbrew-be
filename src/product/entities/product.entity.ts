import { Entity, PrimaryGeneratedColumn, Column } from 'typeorm';

@Entity('product')
export class Product {
  @PrimaryGeneratedColumn('uuid')
  productID: string;

  @Column()
  name: string;

  @Column()
  description: string;

  @Column('decimal')
  price: number;
}
