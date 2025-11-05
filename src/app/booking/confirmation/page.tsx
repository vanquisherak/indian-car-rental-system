"use client";

import { useEffect, useState } from 'react';
import { useSearchParams, useRouter } from 'next/navigation';
import { Booking, Car } from '@/lib/types';
import { formatINR, formatDate, calculateDays } from '@/lib/utils';
import Header from '@/components/Header';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { CheckCircle2, Loader2, Download, Calendar, User, Mail, Phone, Car as CarIcon } from 'lucide-react';
import Link from 'next/link';

export default function ConfirmationPage() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const bookingId = searchParams.get('bookingId');

  const [booking, setBooking] = useState<Booking | null>(null);
  const [car, setCar] = useState<Car | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (bookingId) {
      fetchBookingDetails();
    }
  }, [bookingId]);

  const fetchBookingDetails = async () => {
    try {
      setLoading(true);
      
      // Fetch booking
      const bookingResponse = await fetch(`/api/bookings/${bookingId}`);
      const bookingData = await bookingResponse.json();
      
      if (bookingData.success) {
        setBooking(bookingData.data);
        
        // Fetch car details
        const carResponse = await fetch(`/api/cars/${bookingData.data.carId}`);
        const carData = await carResponse.json();
        
        if (carData.success) {
          setCar(carData.data);
        }
      }
    } catch (error) {
      console.error('Error fetching booking details:', error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-background">
        <Header />
        <div className="container mx-auto px-4 py-8">
          <div className="flex items-center justify-center min-h-[60vh]">
            <Loader2 className="h-8 w-8 animate-spin text-primary" />
          </div>
        </div>
      </div>
    );
  }

  if (!booking || !car) {
    return (
      <div className="min-h-screen bg-background">
        <Header />
        <div className="container mx-auto px-4 py-8">
          <div className="text-center py-12">
            <h1 className="text-2xl font-bold mb-4">Booking not found</h1>
            <Button onClick={() => router.push('/')}>Back to Home</Button>
          </div>
        </div>
      </div>
    );
  }

  const days = calculateDays(booking.startDate, booking.endDate);

  return (
    <div className="min-h-screen bg-background">
      <Header />

      <div className="container mx-auto px-4 py-8">
        <div className="max-w-3xl mx-auto">
          {/* Success Message */}
          <div className="text-center mb-8">
            <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-green-100 mb-4">
              <CheckCircle2 className="h-8 w-8 text-green-600" />
            </div>
            <h1 className="text-3xl font-bold mb-2">Booking Confirmed!</h1>
            <p className="text-muted-foreground">
              Your booking has been successfully confirmed. We've sent the details to your email.
            </p>
          </div>

          {/* Booking Details Card */}
          <Card className="mb-6">
            <CardHeader>
              <CardTitle className="flex items-center justify-between">
                <span>Booking Details</span>
                <span className="text-sm font-normal text-muted-foreground">
                  ID: {booking.id}
                </span>
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              {/* Car Information */}
              <div>
                <h3 className="font-semibold mb-3 flex items-center gap-2">
                  <CarIcon className="h-4 w-4" />
                  Vehicle Details
                </h3>
                <div className="bg-muted rounded-lg p-4">
                  <p className="font-bold text-lg">{car.name}</p>
                  <p className="text-sm text-muted-foreground">{car.brand} • {car.year}</p>
                  <div className="mt-2 flex flex-wrap gap-2 text-sm">
                    <span className="px-2 py-1 bg-background rounded">
                      {car.transmission}
                    </span>
                    <span className="px-2 py-1 bg-background rounded">
                      {car.fuelType}
                    </span>
                    <span className="px-2 py-1 bg-background rounded">
                      {car.seats} Seats
                    </span>
                  </div>
                </div>
              </div>

              {/* Rental Period */}
              <div>
                <h3 className="font-semibold mb-3 flex items-center gap-2">
                  <Calendar className="h-4 w-4" />
                  Rental Period
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="bg-muted rounded-lg p-4">
                    <p className="text-sm text-muted-foreground mb-1">Pick-up Date</p>
                    <p className="font-semibold">{formatDate(booking.startDate)}</p>
                  </div>
                  <div className="bg-muted rounded-lg p-4">
                    <p className="text-sm text-muted-foreground mb-1">Return Date</p>
                    <p className="font-semibold">{formatDate(booking.endDate)}</p>
                  </div>
                </div>
                <p className="text-sm text-muted-foreground mt-2">
                  Total Duration: {days} {days === 1 ? 'day' : 'days'}
                </p>
              </div>

              {/* Customer Information */}
              <div>
                <h3 className="font-semibold mb-3 flex items-center gap-2">
                  <User className="h-4 w-4" />
                  Customer Information
                </h3>
                <div className="bg-muted rounded-lg p-4 space-y-2">
                  <div className="flex items-center gap-2 text-sm">
                    <User className="h-4 w-4 text-muted-foreground" />
                    <span>{booking.customerName}</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm">
                    <Mail className="h-4 w-4 text-muted-foreground" />
                    <span>{booking.email}</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm">
                    <Phone className="h-4 w-4 text-muted-foreground" />
                    <span>{booking.phone}</span>
                  </div>
                </div>
              </div>

              {/* Payment Summary */}
              <div>
                <h3 className="font-semibold mb-3">Payment Summary</h3>
                <div className="bg-muted rounded-lg p-4 space-y-2">
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">Price per day:</span>
                    <span>{formatINR(car.pricePerDay)}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">Number of days:</span>
                    <span>{days}</span>
                  </div>
                  <div className="flex justify-between text-lg font-bold pt-2 border-t border-border">
                    <span>Total Amount:</span>
                    <span className="text-primary">{formatINR(booking.totalPrice)}</span>
                  </div>
                </div>
              </div>

              {/* Status */}
              <div className="flex items-center justify-center gap-2 py-3 bg-green-50 dark:bg-green-950/20 rounded-lg">
                <CheckCircle2 className="h-5 w-5 text-green-600" />
                <span className="font-semibold text-green-700 dark:text-green-400">
                  Status: {booking.status.toUpperCase()}
                </span>
              </div>
            </CardContent>
          </Card>

          {/* Action Buttons */}
          <div className="flex flex-col sm:flex-row gap-4">
            <Button className="flex-1" variant="outline" onClick={() => window.print()}>
              <Download className="mr-2 h-4 w-4" />
              Download Receipt
            </Button>
            <Link href="/bookings" className="flex-1">
              <Button className="w-full">View My Bookings</Button>
            </Link>
            <Link href="/" className="flex-1">
              <Button variant="secondary" className="w-full">
                Back to Home
              </Button>
            </Link>
          </div>

          {/* Important Notes */}
          <Card className="mt-6 border-primary/20">
            <CardHeader>
              <CardTitle className="text-base">Important Information</CardTitle>
            </CardHeader>
            <CardContent>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li>• Please bring a valid driving license and ID proof at the time of pick-up</li>
                <li>• The vehicle should be returned with a full fuel tank</li>
                <li>• Any damage to the vehicle will be charged as per company policy</li>
                <li>• Cancellation is free up to 24 hours before pick-up time</li>
                <li>• For any queries, contact us at support@driveindia.com</li>
              </ul>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
