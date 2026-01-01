export const ESC_POS = {
  INIT: Buffer.from('\x1b\x40'),
  ALIGN_LEFT: Buffer.from('\x1b\x61\x00'),
  ALIGN_CENTER: Buffer.from('\x1b\x61\x01'),
  ALIGN_RIGHT: Buffer.from('\x1b\x61\x02'),
  BOLD_ON: Buffer.from('\x1b\x45\x01'),
  BOLD_OFF: Buffer.from('\x1b\x45\x00'),
  CUT: Buffer.from('\x1d\x56\x41'),
  LINE_FEED: Buffer.from('\x0a'),
};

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
