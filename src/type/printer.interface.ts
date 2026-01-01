import * as escpos from 'escpos';

export interface IOrderItem {
  name: string;
  qty: number;
  price: number;
}

export interface IOrderData {
  id: string;
  total: number;
  items: IOrderItem[];
  createdAt: Date;
}

/** Interface hỗ trợ Method Chaining */
export interface IPrinter {
  font(type: string): IPrinter;
  align(pos: string): IPrinter;
  style(type: string): IPrinter;
  size(width: number, height: number): IPrinter;
  text(content: string | Buffer): IPrinter;
  cut(): IPrinter;
  feed(n: number): IPrinter;
  close(cb?: (error?: Error) => void): IPrinter;
}

/** Sửa lỗi kế thừa: open/close phải trả về INetworkAdapter */
export interface INetworkAdapter extends escpos.Adapter {
  open(callback: (error?: unknown) => void): INetworkAdapter;
  close(callback?: (error?: unknown) => void): INetworkAdapter;
  write(data: Buffer, callback: (error?: unknown) => void): INetworkAdapter;
}

export interface NetworkConstructor {
  new (address: string, port: number): INetworkAdapter;
}

export interface IEscposModule {
  Printer: {
    new (
      adapter: escpos.Adapter,
      options?: { encoding?: string },
    ): escpos.Printer;
  };
}
