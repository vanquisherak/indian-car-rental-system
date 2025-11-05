"use client";

import { useEffect, useState } from 'react';
import { Booking, Car } from '@/lib/types';
import { formatINR, formatDate } from '@/lib/utils';
import Header from '@/components/Header';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Badge } from '@/components/ui/badge';
import { Loader2, Car as CarIcon, Calendar, TrendingUp, IndianRupee } from 'lucide-react';
import { toast } from 'sonner';

export default function AdminPage() {
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [cars, setCars] = useState<Car[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      setLoading(true);
      
      const [bookingsResponse, carsResponse] = await Promise.all([
        fetch('/api/bookings'),
        fetch('/api/cars')
      ]);
      
      const bookingsData = await bookingsResponse.json();
      const carsData = await carsResponse.json();
      
      if (bookingsData.success) {
        setBookings(bookingsData.data);
      }
      
      if (carsData.success) {
        setCars(carsData.data);
      }
    } catch (error) {
      console.error('Error fetching data:', error);
      toast.error('Failed to load data');
    } finally {
      setLoading(false);
    }
  };

  const getCarById = (carId: string) => {
    return cars.find(car => car.id === carId);
  };

  // Calculate statistics
  const stats = {
    totalBookings: bookings.length,
    confirmedBookings: bookings.filter(b => b.status === 'confirmed').length,
    cancelledBookings: bookings.filter(b => b.status === 'cancelled').length,
    totalRevenue: bookings
      .filter(b => b.status !== 'cancelled')
      .reduce((sum, b) => sum + b.totalPrice, 0),
    totalCars: cars.length,
    availableCars: cars.filter(c => c.available).length,
  };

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
          <h1 className="text-3xl font-bold mb-2">Admin Dashboard</h1>
          <p className="text-muted-foreground">
            Manage your car rental business
          </p>
        </div>

        {/* Statistics Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Total Bookings</CardTitle>
              <Calendar className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{stats.totalBookings}</div>
              <p className="text-xs text-muted-foreground">
                {stats.confirmedBookings} confirmed
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Total Cars</CardTitle>
              <CarIcon className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{stats.totalCars}</div>
              <p className="text-xs text-muted-foreground">
                {stats.availableCars} available
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Total Revenue</CardTitle>
              <IndianRupee className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{formatINR(stats.totalRevenue)}</div>
              <p className="text-xs text-muted-foreground">
                From active bookings
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Success Rate</CardTitle>
              <TrendingUp className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">
                {stats.totalBookings > 0
                  ? Math.round(((stats.totalBookings - stats.cancelledBookings) / stats.totalBookings) * 100)
                  : 0}%
              </div>
              <p className="text-xs text-muted-foreground">
                {stats.cancelledBookings} cancelled
              </p>
            </CardContent>
          </Card>
        </div>

        {/* Tabs for different views */}
        <Tabs defaultValue="bookings" className="space-y-4">
          <TabsList>
            <TabsTrigger value="bookings">All Bookings</TabsTrigger>
            <TabsTrigger value="cars">Car Inventory</TabsTrigger>
          </TabsList>

          <TabsContent value="bookings" className="space-y-4">
            <Card>
              <CardHeader>
                <CardTitle>Recent Bookings</CardTitle>
              </CardHeader>
              <CardContent>
                {bookings.length === 0 ? (
                  <div className="text-center py-8 text-muted-foreground">
                    No bookings yet
                  </div>
                ) : (
                  <div className="space-y-4">
                    {bookings.map((booking) => {
                      const car = getCarById(booking.carId);
                      
                      return (
                        <div
                          key={booking.id}
                          className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-4 border rounded-lg hover:bg-muted/50 transition-colors"
                        >
                          <div className="space-y-1 flex-1">
                            <div className="flex items-center gap-2">
                              <p className="font-semibold">{booking.id}</p>
                              <Badge className={getStatusColor(booking.status)}>
                                {booking.status}
                              </Badge>
                            </div>
                            <p className="text-sm text-muted-foreground">
                              {car?.name || 'Unknown car'} - {booking.customerName}
                            </p>
                            <p className="text-xs text-muted-foreground">
                              {formatDate(booking.startDate)} to {formatDate(booking.endDate)}
                            </p>
                          </div>
                          <div className="text-right">
                            <p className="font-bold text-primary">{formatINR(booking.totalPrice)}</p>
                            <p className="text-xs text-muted-foreground">
                              {formatDate(booking.createdAt)}
                            </p>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                )}
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="cars" className="space-y-4">
            <Card>
              <CardHeader>
                <CardTitle>Car Inventory</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {cars.map((car) => {
                    const carBookings = bookings.filter(
                      b => b.carId === car.id && b.status !== 'cancelled'
                    );
                    
                    return (
                      <div
                        key={car.id}
                        className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-4 border rounded-lg hover:bg-muted/50 transition-colors"
                      >
                        <div className="space-y-1 flex-1">
                          <div className="flex items-center gap-2">
                            <p className="font-semibold">{car.name}</p>
                            <Badge variant={car.available ? "default" : "secondary"}>
                              {car.available ? 'Available' : 'Unavailable'}
                            </Badge>
                          </div>
                          <p className="text-sm text-muted-foreground">
                            {car.brand} • {car.year} • {car.type}
                          </p>
                          <div className="flex gap-2 text-xs">
                            <Badge variant="outline">{car.transmission}</Badge>
                            <Badge variant="outline">{car.fuelType}</Badge>
                            <Badge variant="outline">{car.seats} Seats</Badge>
                          </div>
                        </div>
                        <div className="text-right">
                          <p className="font-bold text-primary">{formatINR(car.pricePerDay)}/day</p>
                          <p className="text-xs text-muted-foreground">
                            {carBookings.length} {carBookings.length === 1 ? 'booking' : 'bookings'}
                          </p>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}
