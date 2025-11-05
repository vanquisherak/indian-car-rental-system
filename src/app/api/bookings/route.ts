import { NextRequest, NextResponse } from 'next/server';
import { bookingsStore } from '@/lib/bookings-store';
import { carsData } from '@/lib/cars-data';
import { BookingRequest } from '@/lib/types';

export async function GET() {
  try {
    const bookings = bookingsStore.getAll();
    return NextResponse.json({
      success: true,
      data: bookings,
      count: bookings.length
    });
  } catch (error) {
    return NextResponse.json(
      { success: false, error: 'Failed to fetch bookings' },
      { status: 500 }
    );
  }
}

export async function POST(request: NextRequest) {
  try {
    const body: BookingRequest = await request.json();
    
    // Validate required fields
    if (!body.carId || !body.customerName || !body.email || !body.phone || !body.startDate || !body.endDate) {
      return NextResponse.json(
        { success: false, error: 'Missing required fields' },
        { status: 400 }
      );
    }
    
    // Check if car exists
    const car = carsData.find(c => c.id === body.carId);
    if (!car) {
      return NextResponse.json(
        { success: false, error: 'Car not found' },
        { status: 404 }
      );
    }
    
    // Check if car is available for the dates
    const isAvailable = bookingsStore.isCarAvailable(body.carId, body.startDate, body.endDate);
    if (!isAvailable) {
      return NextResponse.json(
        { success: false, error: 'Car is not available for selected dates' },
        { status: 400 }
      );
    }
    
    // Calculate total price
    const startDate = new Date(body.startDate);
    const endDate = new Date(body.endDate);
    const days = Math.ceil((endDate.getTime() - startDate.getTime()) / (1000 * 60 * 60 * 24));
    const totalPrice = days * car.pricePerDay;
    
    // Create booking
    const booking = bookingsStore.create({
      id: `BK${Date.now()}`,
      carId: body.carId,
      customerName: body.customerName,
      email: body.email,
      phone: body.phone,
      startDate: body.startDate,
      endDate: body.endDate,
      totalPrice,
      status: 'confirmed',
      createdAt: new Date().toISOString()
    });
    
    return NextResponse.json({
      success: true,
      data: booking,
      message: 'Booking created successfully'
    }, { status: 201 });
  } catch (error) {
    return NextResponse.json(
      { success: false, error: 'Failed to create booking' },
      { status: 500 }
    );
  }
}
