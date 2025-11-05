"use client";

import { useEffect, useState } from 'react';
import { Booking, Car } from '@/lib/types';
import { formatINR, formatDate, calculateDays } from '@/lib/utils';
import Header from '@/components/Header';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle, AlertDialogTrigger } from '@/components/ui/alert-dialog';
import { Loader2, Search, Calendar, Car as CarIcon, X } from 'lucide-react';
import { toast } from 'sonner';

export default function BookingsPage() {
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [cars, setCars] = useState<Car[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [cancelling, setCancelling] = useState<string | null>(null);

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      setLoading(true);
      
      // Fetch bookings
      const bookingsResponse = await fetch('/api/bookings');
      const bookingsData = await bookingsResponse.json();
      
      // Fetch cars
      const carsResponse = await fetch('/api/cars');
      const carsData = await carsResponse.json();
      
      if (bookingsData.success) {
        setBookings(bookingsData.data);
      }
      
      if (carsData.success) {
        setCars(carsData.data);
      }
    } catch (error) {
      console.error('Error fetching data:', error);
      toast.error('Failed to load bookings');
    } finally {
      setLoading(false);
    }
  };

  const getCarById = (carId: string) => {
    return cars.find(car => car.id === carId);
  };

  const handleCancelBooking = async (bookingId: string) => {
    setCancelling(bookingId);
    try {
      const response = await fetch(`/api/bookings/${bookingId}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ status: 'cancelled' }),
      });

      const data = await response.json();

      if (data.success) {
        toast.success('Booking cancelled successfully');
        fetchData();
      } else {
        toast.error(data.error || 'Failed to cancel booking');
      }
    } catch (error) {
      console.error('Error cancelling booking:', error);
      toast.error('Failed to cancel booking');
    } finally {
      setCancelling(null);
    }
  };

  const filteredBookings = bookings.filter(booking => {
    const car = getCarById(booking.carId);
    const searchLower = searchTerm.toLowerCase();
    return (
      booking.id.toLowerCase().includes(searchLower) ||
      booking.customerName.toLowerCase().includes(searchLower) ||
      booking.email.toLowerCase().includes(searchLower) ||
      car?.name.toLowerCase().includes(searchLower)
    );
  });

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'confirmed':
        return 'bg-green-100 text-green-800 dark:bg-green-950 dark:text-green-400';
      case 'pending':
        return 'bg-yellow-100 text-yellow-800 dark:bg-yellow-950 dark:text-yellow-400';
      case 'cancelled':
        return 'bg-red-100 text-red-800 dark:bg-red-950 dark:text-red-400';
      case 'completed':
        return 'bg-blue-100 text-blue-800 dark:bg-blue-950 dark:text-blue-400';
      default:
        return 'bg-gray-100 text-gray-800 dark:bg-gray-950 dark:text-gray-400';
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

  return (
    <div className="min-h-screen bg-background">
      <Header />

      <div className="container mx-auto px-4 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold mb-2">My Bookings</h1>
          <p className="text-muted-foreground">
            View and manage your car rental bookings
          </p>
        </div>

        {/* Search */}
        <div className="mb-6">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder="Search by booking ID, name, email, or car..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10"
            />
          </div>
        </div>

        {/* Bookings List */}
        {filteredBookings.length === 0 ? (
          <Card>
            <CardContent className="py-12 text-center">
              <Calendar className="h-12 w-12 mx-auto mb-4 text-muted-foreground" />
              <h3 className="text-lg font-semibold mb-2">No bookings found</h3>
              <p className="text-muted-foreground mb-4">
                {searchTerm ? 'Try adjusting your search' : 'You haven\'t made any bookings yet'}
              </p>
              {!searchTerm && (
                <Button onClick={() => window.location.href = '/'}>
                  Browse Cars
                </Button>
              )}
            </CardContent>
          </Card>
        ) : (
          <div className="space-y-4">
            {filteredBookings.map((booking) => {
              const car = getCarById(booking.carId);
              const days = calculateDays(booking.startDate, booking.endDate);
              
              return (
                <Card key={booking.id} className="overflow-hidden">
                  <CardHeader className="bg-muted/50">
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                      <div>
                        <CardTitle className="text-lg mb-1">
                          Booking ID: {booking.id}
                        </CardTitle>
                        <p className="text-sm text-muted-foreground">
                          Booked on {formatDate(booking.createdAt)}
                        </p>
                      </div>
                      <Badge className={getStatusColor(booking.status)}>
                        {booking.status.toUpperCase()}
                      </Badge>
                    </div>
                  </CardHeader>
                  <CardContent className="pt-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      {/* Car Details */}
                      <div>
                        <div className="flex items-center gap-2 mb-3">
                          <CarIcon className="h-4 w-4 text-muted-foreground" />
                          <h4 className="font-semibold">Vehicle</h4>
                        </div>
                        {car ? (
                          <div className="space-y-2">
                            <p className="font-bold">{car.name}</p>
                            <p className="text-sm text-muted-foreground">
                              {car.brand} • {car.year}
                            </p>
                            <div className="flex gap-2 text-xs">
                              <Badge variant="secondary">{car.transmission}</Badge>
                              <Badge variant="secondary">{car.fuelType}</Badge>
                              <Badge variant="secondary">{car.seats} Seats</Badge>
                            </div>
                          </div>
                        ) : (
                          <p className="text-sm text-muted-foreground">Car details unavailable</p>
                        )}
                      </div>

                      {/* Rental Details */}
                      <div>
                        <div className="flex items-center gap-2 mb-3">
                          <Calendar className="h-4 w-4 text-muted-foreground" />
                          <h4 className="font-semibold">Rental Period</h4>
                        </div>
                        <div className="space-y-2 text-sm">
                          <div>
                            <span className="text-muted-foreground">Pick-up: </span>
                            <span className="font-medium">{formatDate(booking.startDate)}</span>
                          </div>
                          <div>
                            <span className="text-muted-foreground">Return: </span>
                            <span className="font-medium">{formatDate(booking.endDate)}</span>
                          </div>
                          <div>
                            <span className="text-muted-foreground">Duration: </span>
                            <span className="font-medium">{days} {days === 1 ? 'day' : 'days'}</span>
                          </div>
                        </div>
                      </div>

                      {/* Customer Details */}
                      <div>
                        <h4 className="font-semibold mb-3">Customer Details</h4>
                        <div className="space-y-1 text-sm">
                          <p>{booking.customerName}</p>
                          <p className="text-muted-foreground">{booking.email}</p>
                          <p className="text-muted-foreground">{booking.phone}</p>
                        </div>
                      </div>

                      {/* Payment */}
                      <div>
                        <h4 className="font-semibold mb-3">Payment</h4>
                        <div className="space-y-1 text-sm">
                          <div className="flex justify-between">
                            <span className="text-muted-foreground">Total Amount:</span>
                            <span className="font-bold text-primary text-lg">
                              {formatINR(booking.totalPrice)}
                            </span>
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Actions */}
                    {booking.status !== 'cancelled' && booking.status !== 'completed' && (
                      <div className="flex gap-3 mt-6 pt-6 border-t">
                        <AlertDialog>
                          <AlertDialogTrigger asChild>
                            <Button
                              variant="destructive"
                              size="sm"
                              disabled={cancelling === booking.id}
                            >
                              {cancelling === booking.id ? (
                                <>
                                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                                  Cancelling...
                                </>
                              ) : (
                                <>
                                  <X className="mr-2 h-4 w-4" />
                                  Cancel Booking
                                </>
                              )}
                            </Button>
                          </AlertDialogTrigger>
                          <AlertDialogContent>
                            <AlertDialogHeader>
                              <AlertDialogTitle>Cancel Booking</AlertDialogTitle>
                              <AlertDialogDescription>
                                Are you sure you want to cancel this booking? This action cannot be undone.
                              </AlertDialogDescription>
                            </AlertDialogHeader>
                            <AlertDialogFooter>
                              <AlertDialogCancel>No, Keep It</AlertDialogCancel>
                              <AlertDialogAction
                                onClick={() => handleCancelBooking(booking.id)}
                                className="bg-destructive text-destructive-foreground hover:bg-destructive/90"
                              >
                                Yes, Cancel
                              </AlertDialogAction>
                            </AlertDialogFooter>
                          </AlertDialogContent>
                        </AlertDialog>
                      </div>
                    )}
                  </CardContent>
                </Card>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
