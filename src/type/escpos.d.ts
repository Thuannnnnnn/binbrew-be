// src/type/printer.d.ts

declare module 'iconv-lite' {
  export function encode(content: string, encoding: string): Buffer;
}

declare module 'escpos-network' {
  import { Adapter } from 'escpos';
  export default class Network extends Adapter {
    constructor(address: string, port: number);
  }
}

/** Interface hỗ trợ Method Chaining và in Buffer/String */
interface IPrinter {
  font(type: string): IPrinter;
  align(pos: string): IPrinter;
  style(type: string): IPrinter;
  size(width: number, height: number): IPrinter;
  text(content: string | Buffer): IPrinter;
  cut(): IPrinter;
  feed(n: number): IPrinter;
  close(cb?: (error?: Error) => void): IPrinter;
}
