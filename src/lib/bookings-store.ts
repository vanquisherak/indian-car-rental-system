import { Booking } from './types';

// In-memory store for bookings (in production, use a database)
let bookings: Booking[] = [];

export const bookingsStore = {
  getAll: (): Booking[] => bookings,
  
  getById: (id: string): Booking | undefined => {
    return bookings.find(b => b.id === id);
  },
  
  getByCarId: (carId: string): Booking[] => {
    return bookings.filter(b => b.carId === carId && b.status !== 'cancelled');
  },
  
  create: (booking: Booking): Booking => {
    bookings.push(booking);
    return booking;
  },
  
  update: (id: string, updates: Partial<Booking>): Booking | undefined => {
    const index = bookings.findIndex(b => b.id === id);
    if (index !== -1) {
      bookings[index] = { ...bookings[index], ...updates };
      return bookings[index];
    }
    return undefined;
  },
  
  delete: (id: string): boolean => {
    const index = bookings.findIndex(b => b.id === id);
    if (index !== -1) {
      bookings.splice(index, 1);
      return true;
    }
    return false;
  },
  
  isCarAvailable: (carId: string, startDate: string, endDate: string): boolean => {
    const carBookings = bookings.filter(
      b => b.carId === carId && b.status !== 'cancelled'
    );
    
    const start = new Date(startDate);
    const end = new Date(endDate);
    
    for (const booking of carBookings) {
      const bookingStart = new Date(booking.startDate);
      const bookingEnd = new Date(booking.endDate);
      
      // Check if dates overlap
      if (start <= bookingEnd && end >= bookingStart) {
        return false;
      }
    }
    
    return true;
  }
};
