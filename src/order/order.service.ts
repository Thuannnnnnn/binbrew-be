/*
https://docs.nestjs.com/providers#services
*/

import { Injectable, InternalServerErrorException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Order } from './entities/order.entity';
import { ProductInOrder } from './entities/productInOrder.entity';
import { OrderStatus } from './entities/order.entity';
import { Between } from 'typeorm';
// import { Product } from './../product/entities/product.entity';
// import { Customer } from './../customer/entities/customer.entity';
// import { Product } from 'src/product/entities/product.entity';
export interface CreateOrderDto {
  customers: string | null;
  products: {
    productID: string;
    quantity: number;
  }[];
  totalAmount: number;
  note: string;
  status?: OrderStatus;
  discount?: number | null;
}
export interface UpdateOrderDto {
  productIds?: string[];
  totalAmount?: number;
}
export class OrderItemResponseDto {
  productID: string;
  productName: string;
  quantity: number;
  price: number;
}

export class OrderResponseDto {
  orderID: string;
  customerName: string;
  orderDate: Date;
  totalAmount: number;
  discount: number;
  note: string;
  status: string;
  items: OrderItemResponseDto[];
}

interface RevenueRaw {
  totalRevenue: string | null;
  totalOrders: string;
}

interface CupsRaw {
  totalCups: string | null;
}

interface AllTimeRevenueRaw {
  totalRevenue: string | null;
  totalOrders: string;
}

interface AllTimeCupsRaw {
  totalCups: string | null;
}
@Injectable()
export class OrderService {
  constructor(
    @InjectRepository(Order)
    private orderRepository: Repository<Order>,
    @InjectRepository(ProductInOrder)
    private productInOrderRepository: Repository<ProductInOrder>,
  ) {}

  async createOrder(createOrderDto: CreateOrderDto): Promise<Order> {
    const { customers, products, totalAmount, note, status, discount } =
      createOrderDto;

    try {
      // 1. Tạo Order
      const order = this.orderRepository.create({
        totalAmount,
        note: note ?? '',
        status: status ?? OrderStatus.PENDING,
        discount: discount ?? 0,
        customerId: customers ?? undefined,
      });

      const savedOrder = await this.orderRepository.save(order);

      // 2. Tạo ProductInOrder (Nhiều món)
      if (products && products.length > 0) {
        const productInOrderEntities = products.map((item) => {
          return this.productInOrderRepository.create({
            // Cả hai đều là string, gán cực kỳ an toàn
            productId: item.productID,
            order: savedOrder,
            quantity: item.quantity,
            price: totalAmount / products.length,
          });
        });

        await this.productInOrderRepository.save(productInOrderEntities);
      }

      return this.findOrderById(savedOrder.orderID);
    } catch (error) {
      console.error('Lỗi tạo đơn hàng Binbrew:', error);
      throw new InternalServerErrorException('Không thể tạo đơn hàng.');
    }
  }

  async createProductInOrder(
    productInOrder: ProductInOrder,
  ): Promise<ProductInOrder> {
    return this.productInOrderRepository.save(productInOrder);
  }

  async findAllOrders(): Promise<any> {
    const orders = await this.orderRepository.find({
      // Load 3 cấp: Khách hàng -> Các item trong order -> Thông tin sản phẩm chi tiết
      relations: ['customers', 'productInOrders', 'productInOrders.product'],
    });

    // Map trực tiếp kết quả để trả về Client
    return orders.map((order) => ({
      orderID: order.orderID,
      orderDate: order.orderDate,
      status: order.status,
      totalAmount: order.totalAmount,
      customer: {
        name: order.customers?.name,
      },
      // Map danh sách sản phẩm trong đơn hàng
      products:
        order.productInOrders?.map((item) => ({
          productName: item.product?.name,
          quantity: item.quantity,
          price: item.price,
        })) || [],
    }));
  }

  async findOrderById(id: string): Promise<Order> {
    try {
      const order = await this.orderRepository.findOneOrFail({
        where: { orderID: id },
      });
      return order;
    } catch {
      throw new Error(`Order with ID ${id} not found`);
    }
  }

  async updateOrder(
    id: string,
    updateOrderDto: UpdateOrderDto,
  ): Promise<Order> {
    try {
      await this.orderRepository.update(id, updateOrderDto);
      const updatedOrder = await this.orderRepository.findOneOrFail({
        where: { orderID: id },
      });
      return updatedOrder;
    } catch {
      throw new Error(`Order with ID ${id} not found`);
    }
  }

  async deleteOrder(id: string): Promise<void> {
    await this.orderRepository.delete(id);
  }

  async getDashboardStats() {
    // 1. Xác định khoảng thời gian của ngày hôm nay
    const startOfDay = new Date();
    startOfDay.setHours(0, 0, 0, 0);

    const endOfDay = new Date();
    endOfDay.setHours(23, 59, 59, 999);

    try {
      // 2. Tính Tổng doanh thu và Tổng số đơn hàng
      const revenueAndOrders = await this.orderRepository
        .createQueryBuilder('order')
        .select('SUM(order.totalAmount)', 'totalRevenue')
        .addSelect('COUNT(order.orderID)', 'totalOrders')
        .where('order.orderDate BETWEEN :start AND :end', {
          start: startOfDay,
          end: endOfDay,
        })
        .getRawOne<RevenueRaw>(); // Định nghĩa Type ở đây

      const cupsSold = await this.productInOrderRepository
        .createQueryBuilder('pio')
        .innerJoin('pio.order', 'order')
        .select('SUM(pio.quantity)', 'totalCups')
        .getRawOne<CupsRaw>();

      // 4. Lấy danh sách 5 giao dịch gần đây nhất
      const recentTransactions = await this.orderRepository.find({
        where: {
          orderDate: Between(startOfDay, endOfDay),
        },
        relations: ['customers'],
        order: { orderDate: 'DESC' },
        take: 5,
      });

      // 5. Thống kê theo giờ (Dùng cho biểu đồ)
      const hourlyStats = await this.orderRepository
        .createQueryBuilder('order')
        .select("DATE_PART('hour', order.orderDate)", 'hour')
        .addSelect('SUM(order.totalAmount)', 'revenue')
        .where('order.orderDate BETWEEN :start AND :end', {
          start: startOfDay,
          end: endOfDay,
        })
        .groupBy("DATE_PART('hour', order.orderDate)")
        .orderBy('hour', 'ASC')
        .getRawMany();

      return {
        today: {
          // Ép kiểu an toàn sau khi đã check null/undefined
          revenue: parseFloat(revenueAndOrders?.totalRevenue ?? '0'),
          orders: parseInt(revenueAndOrders?.totalOrders ?? '0', 10),
          cups: parseInt(cupsSold?.totalCups ?? '0', 10),
        },
        recentTransactions: recentTransactions.map((order) => ({
          id: order.orderID,
          customer: order.customers?.name || 'Khách vãng lai',
          amount: order.totalAmount,
          time: order.orderDate,
          status: order.status,
        })),
        chartData: hourlyStats,
      };
    } catch (error) {
      console.error('Lỗi lấy Dashboard Binbrew:', error);
      throw new InternalServerErrorException(
        'Lỗi hệ thống khi lấy dữ liệu thống kê',
      );
    }
  }
  async getAllTimeStats() {
    try {
      // 1. Tính tổng doanh thu và tổng đơn hàng từ trước đến nay
      const totalStats = await this.orderRepository
        .createQueryBuilder('order')
        .select('SUM(order.totalAmount)', 'totalRevenue')
        .addSelect('COUNT(order.orderID)', 'totalOrders')
        .where('order.status != :status', { status: OrderStatus.CANCELLED })
        .getRawOne<AllTimeRevenueRaw>(); // Định nghĩa Type rõ ràng

      // 2. Tính tổng số ly bán được toàn thời gian
      const totalCups = await this.productInOrderRepository
        .createQueryBuilder('pio')
        .select('SUM(pio.quantity)', 'totalCups')
        .getRawOne<AllTimeCupsRaw>();

      // 3. Lấy 10 giao dịch gần nhất
      const recentTransactions = await this.orderRepository.find({
        relations: ['customers'],
        order: { orderDate: 'DESC' },
        take: 10,
      });

      // 4. Thống kê theo tháng (Dùng cho biểu đồ dài hạn)
      const monthlyStats = await this.orderRepository
        .createQueryBuilder('order')
        .select("TO_CHAR(order.orderDate, 'MM/YYYY')", 'month')
        .addSelect('SUM(order.totalAmount)', 'revenue')
        .groupBy("TO_CHAR(order.orderDate, 'MM/YYYY')")
        .orderBy('month', 'ASC')
        .getRawMany();

      return {
        allTime: {
          revenue: parseFloat(totalStats?.totalRevenue ?? '0'),
          orders: parseInt(totalStats?.totalOrders ?? '0', 10),
          cups: parseInt(totalCups?.totalCups ?? '0', 10),
        },
        recentTransactions: recentTransactions.map((order) => ({
          id: order.orderID,
          customer: order.customers?.name || 'Khách vãng lai',
          amount: order.totalAmount,
          time: order.orderDate,
          status: order.status,
        })),
        chartData: monthlyStats,
      };
    } catch (error: unknown) {
      if (error instanceof Error) {
        console.error('Lỗi báo cáo toàn bộ:', error.message);
        throw new InternalServerErrorException(
          'Không thể lấy báo cáo tổng hợp',
        );
      }
      throw new InternalServerErrorException('Lỗi hệ thống Binbrew');
    }
  }
}
