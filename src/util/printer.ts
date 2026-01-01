import {
  Injectable,
  Logger,
  InternalServerErrorException,
} from '@nestjs/common';
import * as escposModule from 'escpos';
import * as NetworkModule from 'escpos-network';
import {
  IOrderData,
  IPrinter,
  NetworkConstructor,
  IEscposModule,
} from '../type/printer.interface';

@Injectable()
export class PrinterService {
  private readonly logger = new Logger(PrinterService.name);
  private readonly PRINTER_IP = '192.168.1.229';
  private readonly PRINTER_PORT = 9100;

  public async printInvoice(data: IOrderData): Promise<void> {
    /** * GIẢI PHÁP FIX LỖI "Network is not a constructor":
     * Ép kiểu thông qua unknown để lấy Constructor từ .default (nếu có) hoặc trực tiếp module.
     */
    const Network =
      (NetworkModule as unknown as { default: NetworkConstructor }).default ||
      (NetworkModule as unknown as NetworkConstructor);

    const escpos = escposModule as unknown as IEscposModule;

    // Khởi tạo thiết bị
    const device = new Network(this.PRINTER_IP, this.PRINTER_PORT);

    // Khởi tạo Printer (ép kiểu sang IPrinter để dùng chaining)
    const printer = new escpos.Printer(device, {
      encoding: 'GB18030',
    }) as unknown as IPrinter;

    return new Promise((resolve, reject) => {
      device.open((error: unknown) => {
        if (error instanceof Error) {
          this.logger.error(`Lỗi kết nối máy in: ${error.message}`);
          return reject(new InternalServerErrorException('Printer Offline'));
        }

        try {
          this.logger.log(`Bắt đầu in hóa đơn cho đơn hàng: ${data.id}`);

          // Luồng in hóa đơn chuẩn cho Binbrew Coffee
          printer
            .font('a')
            .align('ct')
            .style('bu')
            .size(1, 1)
            .text('BINBREW COFFEE')
            .size(0, 0)
            .style('normal')
            .text('TP. Ho Chi Minh')
            .text('--------------------------------')
            .align('lt')
            .text(`Ma HD: ${data.id}`)
            .text(`Ngay: ${data.createdAt.toLocaleString('vi-VN')}`)
            .text(' ');

          data.items.forEach((item) => {
            printer
              .text(`${item.name}`)
              .text(
                `${item.qty} x ${item.price.toLocaleString()} = ${(item.qty * item.price).toLocaleString()}`,
              );
          });

          printer
            .text('--------------------------------')
            .align('rt')
            .style('b')
            .text(`TONG CONG: ${data.total.toLocaleString()} VND`)
            .style('normal')
            .align('ct')
            .feed(1)
            .text('Cam on Quy khach!')
            .text('')
            // .cut() sẽ đẩy giấy tới vị trí dao và cắt, giúp bill sau không bị mất chữ đầu
            .cut()
            .close((closeError?: Error) => {
              if (closeError) {
                this.logger.error(
                  `Lỗi khi đóng kết nối: ${closeError.message}`,
                );
              }
              this.logger.log('Hoàn tất lệnh in.');
              resolve();
            });
        } catch (err: unknown) {
          const msg = err instanceof Error ? err.message : 'Lỗi logic in ấn';
          this.logger.error(msg);
          device.close();
          reject(new InternalServerErrorException(msg));
        }
      });
    });
  }
}
