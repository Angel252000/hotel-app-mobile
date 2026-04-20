import { Reservation, ReservationStats, ReservationStatus, ReviewDraft } from '../types/reservation';
import { MOCK_RESERVATIONS } from '../features/reservations/mocks/data';

let reservations: Reservation[] = [...MOCK_RESERVATIONS];
const listeners = new Set<() => void>();

function notify() {
  listeners.forEach((l) => l());
}

export function subscribe(listener: () => void) {
  listeners.add(listener);
  return () => listeners.delete(listener);
}

export function getReservations(): Reservation[] {
  return reservations;
}

export function getReservationById(id: string): Reservation | undefined {
  return reservations.find((r) => r.id === id);
}

export function filterByStatus(status: ReservationStatus | 'all'): Reservation[] {
  if (status === 'all') return reservations;
  return reservations.filter((r) => r.status === status);
}

export function getStats(): ReservationStats {
  const active = reservations.filter((r) => r.status === 'active').length;
  const upcoming = reservations.filter((r) => r.status === 'upcoming').length;
  const completed = reservations.filter((r) => r.status === 'completed').length;
  const cancelled = reservations.filter((r) => r.status === 'cancelled').length;

  const paid = reservations.filter((r) => r.status !== 'cancelled');
  const totalSpent = paid.reduce((sum, r) => sum + r.totalPrice, 0);
  const totalNights = paid.reduce((sum, r) => sum + r.nights, 0);
  const avgPricePerNight = totalNights > 0 ? Math.round(totalSpent / totalNights) : 0;

  return { active, upcoming, completed, cancelled, totalSpent, totalNights, avgPricePerNight };
}

export function submitReview(draft: ReviewDraft): void {
  reservations = reservations.map((r) =>
    r.id === draft.reservationId
      ? { ...r, rating: draft.rating, reviewText: draft.text, reviewed: true }
      : r
  );
  notify();
}

export function cancelReservation(id: string): void {
  reservations = reservations.map((r) =>
    r.id === id
      ? {
          ...r,
          status: 'cancelled',
          cancelledDate: new Date().toISOString().slice(0, 10),
          refundStatus: 'pending',
          refundAmount: r.totalPrice,
        }
      : r
  );
  notify();
}

export function getMealPlanLabel(plan: string): string {
  const labels: Record<string, string> = {
    'room-only': 'Solo habitación',
    breakfast: 'Con desayuno',
    'half-board': 'Media pensión',
    'full-board': 'Pensión completa',
  };
  return labels[plan] ?? plan;
}

export function formatDate(dateStr: string): string {
  return new Date(dateStr + 'T00:00:00').toLocaleDateString('es-MX', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  });
}

export function formatShortDate(dateStr: string): string {
  return new Date(dateStr + 'T00:00:00').toLocaleDateString('es-MX', {
    day: 'numeric',
    month: 'short',
  });
}
