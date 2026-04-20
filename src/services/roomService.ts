import { Room, RoomFilters } from '../types/room';
import { MOCK_ROOMS } from '../constants/mockData';

export function getRooms(): Room[] {
  return MOCK_ROOMS;
}

export function getRoomById(id: string): Room | undefined {
  return MOCK_ROOMS.find((r) => r.id === id);
}

export function filterRooms(rooms: Room[], filters: RoomFilters): Room[] {
  let result = [...rooms];

  if (filters.search.trim()) {
    const q = filters.search.toLowerCase();
    result = result.filter(
      (r) =>
        r.name.toLowerCase().includes(q) ||
        r.description.toLowerCase().includes(q) ||
        r.category.toLowerCase().includes(q) ||
        r.amenities.some((a) => a.toLowerCase().includes(q))
    );
  }

  if (filters.category && filters.category !== 'Todos') {
    result = result.filter((r) => r.category === filters.category);
  }

  if (filters.maxPrice !== null) {
    result = result.filter((r) => r.price <= filters.maxPrice!);
  }

  if (filters.capacity !== null) {
    result = result.filter((r) => r.capacity >= filters.capacity!);
  }

  switch (filters.sortBy) {
    case 'featured':
      result.sort((a, b) => (b.isFeatured ? 1 : 0) - (a.isFeatured ? 1 : 0));
      break;
    case 'price-asc':
      result.sort((a, b) => a.price - b.price);
      break;
    case 'price-desc':
      result.sort((a, b) => b.price - a.price);
      break;
    case 'rating':
      result.sort((a, b) => b.rating - a.rating);
      break;
  }

  return result;
}

export function getAvailableRooms(): Room[] {
  return MOCK_ROOMS.filter((r) => r.status === 'available');
}
