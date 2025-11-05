import { NextRequest, NextResponse } from 'next/server';
import { bookingsStore } from '@/lib/bookings-store';

export async function GET(request: NextRequest) {
  try {
    const searchParams = request.nextUrl.searchParams;
    const carId = searchParams.get('carId');
    const startDate = searchParams.get('startDate');
    const endDate = searchParams.get('endDate');
    
    if (!carId || !startDate || !endDate) {
      return NextResponse.json(
        { success: false, error: 'Missing required parameters' },
        { status: 400 }
      );
    }
    
    const isAvailable = bookingsStore.isCarAvailable(carId, startDate, endDate);
    
    return NextResponse.json({
      success: true,
      data: {
        carId,
        startDate,
        endDate,
        available: isAvailable
      }
    });
  } catch (error) {
    return NextResponse.json(
      { success: false, error: 'Failed to check availability' },
      { status: 500 }
    );
  }
}
