import { Injectable } from '@nestjs/common';

export type GarmentStatus = 'received' | 'in_cleaning' | 'ready' | 'delivered';

export interface Garment {
  id: string;
  description: string;
  status: GarmentStatus;
}

export interface Order {
  id: string;
  customerName: string;
  createdAt: string;
  garments: Garment[];
}

const ORDERS: Order[] = [
  {
    id: 'ORD-1001',
    customerName: 'Rahul Sharma',
    createdAt: new Date().toISOString(),
    garments: [
      { id: 'G-1', description: 'Formal Shirt', status: 'received' },
      { id: 'G-2', description: 'Office Trousers', status: 'in_cleaning' },
    ],
  },
  {
    id: 'ORD-1002',
    customerName: 'Priya Nair',
    createdAt: new Date().toISOString(),
    garments: [
      { id: 'G-3', description: 'Silk Saree', status: 'ready' },
    ],
  },
];

@Injectable()
export class OrdersService {
  findAll(): Order[] {
    return ORDERS;
  }

  findOne(id: string): Order | undefined {
    return ORDERS.find((o) => o.id === id);
  }

  getGarmentStatusSummary(): { [status: string]: number } {
    const summary: { [status: string]: number } = {};

    for (const order of ORDERS) {
      for (const garment of order.garments) {
        summary[garment.status] =
          (summary[garment.status] || 0) + 1;
      }
    }

    return summary;
  }
}