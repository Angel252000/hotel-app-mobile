export type RoomType = 'standard' | 'deluxe' | 'suite' | 'villa' | 'family';
export type RoomStatus = 'available' | 'booked' | 'maintenance';
export type SortOption = 'featured' | 'price-asc' | 'price-desc' | 'rating';

export interface Room {
  id: string;
  number: string;
  name: string;
  type: RoomType;
  category: string;
  capacity: number;
  beds: string;
  size: number;
  floor: number;
  image: string;
  images: string[];
  price: number;
  originalPrice?: number;
  status: RoomStatus;
  amenities: string[];
  description: string;
  rating: number;
  reviewCount: number;
  isFeatured?: boolean;
  discount?: number;
}

export interface RoomFilters {
  search: string;
  category: string | null;
  sortBy: SortOption;
  maxPrice: number | null;
  capacity: number | null;
}

export interface BookingDraft {
  roomId: string | null;
  room: Room | null;
  checkIn: string;
  checkOut: string;
  nights: number;
  guests: number;
  guestName: string;
  phone: string;
  specialRequests: string;
}
