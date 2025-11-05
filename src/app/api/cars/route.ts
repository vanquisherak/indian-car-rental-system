import { NextRequest, NextResponse } from 'next/server';
import { carsData } from '@/lib/cars-data';

export async function GET(request: NextRequest) {
  try {
    const searchParams = request.nextUrl.searchParams;
    const type = searchParams.get('type');
    const transmission = searchParams.get('transmission');
    const available = searchParams.get('available');
    
    let filteredCars = [...carsData];
    
    if (type) {
      filteredCars = filteredCars.filter(car => car.type === type);
    }
    
    if (transmission) {
      filteredCars = filteredCars.filter(car => car.transmission === transmission);
    }
    
    if (available) {
      filteredCars = filteredCars.filter(car => car.available === (available === 'true'));
    }
    
    return NextResponse.json({
      success: true,
      data: filteredCars,
      count: filteredCars.length
    });
  } catch (error) {
    return NextResponse.json(
      { success: false, error: 'Failed to fetch cars' },
      { status: 500 }
    );
  }
}
