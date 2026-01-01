import { Product } from 'src/product/entities/product.entity';
import {
  Entity,
  PrimaryGeneratedColumn,
  ManyToOne,
  Column,
  JoinColumn,
} from 'typeorm';
import { Order } from './order.entity';

@Entity('products_in_order')
export class ProductInOrder {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @ManyToOne(() => Order, (order) => order.orderID) // Giữ nguyên hoặc map tới order.products
  order: Order;

  @Column()
  productId: string;

  // FIX: Đổi OneToOne thành ManyToOne
  // Vì nhiều bản ghi "sản phẩm trong đơn" có thể cùng trỏ về 1 loại Sản phẩm (Cafe sữa)
  @ManyToOne(() => Product)
  @JoinColumn({ name: 'productId' })
  product: Product;

  @Column('int')
  quantity: number;

  // Đừng quên thêm cột price nếu em muốn lưu giá tại thời điểm bán
  @Column('decimal', { nullable: true })
  price: number;
}
