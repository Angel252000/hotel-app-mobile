import { useEffect, useState } from 'react';
import { BookingDraft } from '../types/room';
import { Room } from '../types/room';

const initialDraft: BookingDraft = {
  roomId: null,
  room: null,
  checkIn: '',
  checkOut: '',
  nights: 1,
  guests: 1,
  guestName: '',
  phone: '',
  specialRequests: '',
};

let draft: BookingDraft = { ...initialDraft };
const listeners = new Set<() => void>();

function notify() {
  listeners.forEach((l) => l());
}

export function useBookingStore() {
  const [, tick] = useState(0);

  useEffect(() => {
    const handler = () => tick((n) => n + 1);
    listeners.add(handler);
    return () => {
      listeners.delete(handler);
    };
  }, []);

  function setRoom(room: Room) {
    draft = { ...draft, roomId: room.id, room };
    notify();
  }

  function updateDraft(fields: Partial<Omit<BookingDraft, 'room' | 'roomId'>>) {
    draft = { ...draft, ...fields };
    notify();
  }

  function clearDraft() {
    draft = { ...initialDraft };
    notify();
  }

  function getTotalPrice(): number {
    if (!draft.room) return 0;
    return draft.room.price * draft.nights;
  }

  return {
    draft,
    setRoom,
    updateDraft,
    clearDraft,
    totalPrice: getTotalPrice(),
  };
}
