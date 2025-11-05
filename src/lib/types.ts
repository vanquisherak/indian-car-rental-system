export interface Car {
  id: string;
  name: string;
  brand: string;
  model: string;
  year: number;
  type: 'sedan' | 'suv' | 'hatchback' | 'luxury';
  fuelType: 'petrol' | 'diesel' | 'electric' | 'hybrid';
  transmission: 'manual' | 'automatic';
  seats: number;
  pricePerDay: number; // in INR
  image: string;
  features: string[];
  available: boolean;
}

export interface Booking {
  id: string;
  carId: string;
  customerName: string;
  email: string;
  phone: string;
  startDate: string;
  endDate: string;
  totalPrice: number;
  status: 'pending' | 'confirmed' | 'cancelled' | 'completed';
  createdAt: string;
}

export interface BookingRequest {
  carId: string;
  customerName: string;
  email: string;
  phone: string;
  startDate: string;
  endDate: string;
}
