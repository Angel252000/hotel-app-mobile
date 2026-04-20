export type ReservationStatus = 'active' | 'upcoming' | 'completed' | 'cancelled';
export type MealPlan = 'room-only' | 'breakfast' | 'half-board' | 'full-board';
export type RefundStatus = 'pending' | 'processed' | 'not-applicable';

export interface Reservation {
  id: string;
  confirmationCode: string;
  roomId: string;
  roomName: string;
  roomNumber: string;
  roomImage: string;
  roomCategory: string;
  hotelName: string;
  location: string;
  checkIn: string;
  checkOut: string;
  checkInTime: string;
  checkOutTime: string;
  nights: number;
  guests: number;
  mealPlan: MealPlan;
  price: number;
  totalPrice: number;
  status: ReservationStatus;
  amenities: string[];
  daysRemaining?: number;
  daysUntil?: number;
  rating?: number;
  reviewed?: boolean;
  reviewText?: string;
  cancelledDate?: string;
  refundStatus?: RefundStatus;
  refundAmount?: number;
  specialRequests?: string;
}

export interface ReservationStats {
  active: number;
  upcoming: number;
  completed: number;
  cancelled: number;
  totalSpent: number;
  totalNights: number;
  avgPricePerNight: number;
}

export interface ReviewDraft {
  reservationId: string;
  rating: number;
  text: string;
}
