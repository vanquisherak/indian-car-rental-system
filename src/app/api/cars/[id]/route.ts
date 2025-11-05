import { NextRequest, NextResponse } from 'next/server';
import { carsData } from '@/lib/cars-data';

export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    const car = carsData.find(c => c.id === id);
    
    if (!car) {
      return NextResponse.json(
        { success: false, error: 'Car not found' },
        { status: 404 }
      );
    }
    
    return NextResponse.json({
      success: true,
      data: car
    });
  } catch (error) {
    return NextResponse.json(
      { success: false, error: 'Failed to fetch car' },
      { status: 500 }
    );
  }
}
