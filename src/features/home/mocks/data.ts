
import {
  User,
  Reservation,
  Room,
  QuickAction,
  DiningExperience,
  HomeScreenData,
} from '../types';

export const mockRooms: Record<string, Room> = {
  'deluxe-king-304': {
    id: 'room-304',
    number: '304',
    type: 'deluxe',
    name: 'Deluxe King Suite',
    capacity: 2,
    image: 'https://images.unsplash.com/photo-1566073771259-6a8506099945',
    price: 185,
    amenities: ['King Bed', 'Ocean View', 'WiFi', 'Smart TV', 'Mini Bar'],
  },
  'family-suite-412': {
    id: 'room-412',
    number: '412',
    type: 'suite',
    name: 'Family Suite',
    capacity: 4,
    image: 'https://images.unsplash.com/photo-1578683010236-d716f9a3f461',
    price: 245,
    amenities: ['2 Bedrooms', 'Living Area', 'WiFi', 'AC', 'Kitchenette'],
  },
};

export const mockUser: User = {
  id: 'user-001',
  name: 'John Doe',
  email: 'john.doe@example.com',
  phone: '+1 (305) 555-0123',
  avatar: 'https://via.placeholder.com/100',
  preferences: {
    roomCapacity: 2,
    mealPlan: 'half-board',
    language: 'es',
  },
};

export const mockCurrentReservation: Reservation = {
  id: 'res-001',
  confirmationNumber: 'GH-2938475A',
  room: mockRooms['deluxe-king-304'],
  guestName: 'John Doe',
  checkIn: new Date('2026-10-12'),
  checkOut: new Date('2026-10-15'),
  nights: 3,
  guests: 2,
  mealPlan: 'half-board',
  status: 'upcoming',
  totalPrice: 555,
  specialRequests: 'Piso alto y check-in tarde a las 8 PM',
};

export const mockUpcomingReservations: Reservation[] = [
  {
    id: 'res-002',
    confirmationNumber: 'GH-2938476B',
    room: mockRooms['family-suite-412'],
    guestName: 'John Doe',
    checkIn: new Date('2026-12-20'),
    checkOut: new Date('2026-12-27'),
    nights: 7,
    guests: 4,
    mealPlan: 'full-board',
    status: 'upcoming',
    totalPrice: 1715,
  },
  {
    id: 'res-003',
    confirmationNumber: 'GH-2938477C',
    room: mockRooms['deluxe-king-304'],
    guestName: 'John Doe',
    checkIn: new Date('2027-03-15'),
    checkOut: new Date('2027-03-18'),
    nights: 3,
    guests: 2,
    mealPlan: 'breakfast',
    status: 'upcoming',
    totalPrice: 555,
  },
];

export const mockQuickActions: QuickAction[] = [
  {
    id: 'action-explore',
    label: 'Explorar habitaciones',
    icon: '🔍',
    path: '/(tabs)/explore',
    color: '#FF8C00',
  },
  {
    id: 'action-bookings',
    label: 'Mis reservas',
    icon: '📅',
    path: '/(tabs)/stays',
    color: '#1F4E78',
  },
  {
    id: 'action-dining',
    label: 'Dining',
    icon: '🍽️',
    path: '/(tabs)/dining',
    color: '#D4A574',
  },
  {
    id: 'action-profile',
    label: 'Mi perfil',
    icon: '👤',
    path: '/(tabs)/profile',
    color: '#1F4E78',
  },
];

export const mockDiningExperience: DiningExperience = {
  id: 'dining-001',
  name: 'Cena reservada',
  time: '20:30',
  guests: 2,
  location: 'The Grand Kitchen',
  image: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4',
};

export const mockHomeScreenData: HomeScreenData = {
  user: mockUser,
  currentReservation: mockCurrentReservation,
  upcomingReservations: mockUpcomingReservations,
  quickActions: mockQuickActions,
  dining: mockDiningExperience,
};

export const mockData = {
  user: mockUser,
  currentReservation: mockCurrentReservation,
  upcomingReservations: mockUpcomingReservations,
  quickActions: mockQuickActions,
  diningExperience: mockDiningExperience,
  homeScreenData: mockHomeScreenData,
};