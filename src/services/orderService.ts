import type { PreOrderPayload, ReservationPayload } from '@/types/menu';

export type PreOrderResult = {
  reference: string;
  message: string;
};

export type ReservationResult = {
  reference: string;
  message: string;
};

const delay = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

const createReference = (prefix: string) =>
  `${prefix}-${Math.random().toString(36).slice(2, 5).toUpperCase()}-${Date.now().toString().slice(-4)}`;

export interface OrderService {
  createPreOrder(payload: PreOrderPayload): Promise<PreOrderResult>;
}

export interface ReservationService {
  createReservation(payload: ReservationPayload): Promise<ReservationResult>;
}

export const orderService: OrderService = {
  async createPreOrder(_payload) {
    await delay(450);
    return {
      reference: createReference('ORD'),
      message: 'Your pre-order request has been received and is being prepared for review.',
    };
  },
};

export const reservationService: ReservationService = {
  async createReservation(_payload) {
    await delay(450);
    return {
      reference: createReference('RES'),
      message: 'Your reservation request has been received and is awaiting confirmation.',
    };
  },
};
