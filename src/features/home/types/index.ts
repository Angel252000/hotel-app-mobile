// src/features/home/types/index.ts

export type ReservationStatus = 'upcoming' | 'active' | 'completed' | 'cancelled';
export type RoomType = 'standard' | 'deluxe' | 'suite' | 'villa';
export type MealPlan = 'room-only' | 'breakfast' | 'half-board' | 'full-board';

export interface Room {
  id: string;
  number: string;
  type: RoomType;
  name: string;
  capacity: number;
  image: string;
  price: number;
  amenities: string[];
}

export interface Reservation {
  id: string;
  confirmationNumber: string;
  room: Room;
  guestName: string;
  checkIn: Date;
  checkOut: Date;
  nights: number;
  guests: number;
  mealPlan: MealPlan;
  status: ReservationStatus;
  totalPrice: number;
  specialRequests?: string;
}

export interface User {
  id: string;
  name: string;
  email: string;
  phone?: string;
  avatar?: string;
  preferences?: {
    roomCapacity: number;
    mealPlan: MealPlan;
    language: string;
  };
}

export interface DiningExperience {
  id: string;
  name: string;
  time: string;
  guests: number;
  location: string;
  image: string;
}

export interface QuickAction {
  id: string;
  label: string;
  icon: string;
  path: string;
  color?: string;
}

export interface HomeScreenData {
  user: User;
  currentReservation?: Reservation;
  upcomingReservations: Reservation[];
  quickActions: QuickAction[];
  dining?: DiningExperience;
}