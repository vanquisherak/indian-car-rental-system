"use client";

import { useEffect, useState } from 'react';
import { Car } from '@/lib/types';
import CarCard from '@/components/CarCard';
import Header from '@/components/Header';
import FilterSection from '@/components/FilterSection';
import { Skeleton } from '@/components/ui/skeleton';

export default function Home() {
  const [cars, setCars] = useState<Car[]>([]);
  const [filteredCars, setFilteredCars] = useState<Car[]>([]);
  const [loading, setLoading] = useState(true);
  const [typeFilter, setTypeFilter] = useState('all');
  const [transmissionFilter, setTransmissionFilter] = useState('all');

  useEffect(() => {
    fetchCars();
  }, []);

  useEffect(() => {
    filterCars();
  }, [cars, typeFilter, transmissionFilter]);

  const fetchCars = async () => {
    try {
      setLoading(true);
      const response = await fetch('/api/cars');
      const data = await response.json();
      if (data.success) {
        setCars(data.data);
        setFilteredCars(data.data);
      }
    } catch (error) {
      console.error('Error fetching cars:', error);
    } finally {
      setLoading(false);
    }
  };

  const filterCars = () => {
    let filtered = [...cars];

    if (typeFilter !== 'all') {
      filtered = filtered.filter(car => car.type === typeFilter);
    }

    if (transmissionFilter !== 'all') {
      filtered = filtered.filter(car => car.transmission === transmissionFilter);
    }

    setFilteredCars(filtered);
  };

  return (
    <div className="min-h-screen bg-background">
      <Header />

      {/* Hero Section */}
      <section className="bg-gradient-to-r from-primary to-primary/80 text-primary-foreground py-16">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl">
            <h1 className="text-4xl md:text-5xl font-bold mb-4">
              Rent Your Perfect Car in India
            </h1>
            <p className="text-lg md:text-xl opacity-90">
              Choose from our wide range of vehicles. Best prices, easy booking, and top-notch service.
            </p>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <main className="container mx-auto px-4 py-8">
        <FilterSection
          onTypeChange={setTypeFilter}
          onTransmissionChange={setTransmissionFilter}
        />

        <div className="mb-6">
          <h2 className="text-2xl font-bold mb-2">Available Cars</h2>
          <p className="text-muted-foreground">
            {filteredCars.length} {filteredCars.length === 1 ? 'car' : 'cars'} available
          </p>
        </div>

        {loading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[...Array(6)].map((_, i) => (
              <div key={i} className="space-y-3">
                <Skeleton className="h-48 w-full" />
                <Skeleton className="h-4 w-3/4" />
                <Skeleton className="h-4 w-1/2" />
              </div>
            ))}
          </div>
        ) : filteredCars.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredCars.map((car) => (
              <CarCard key={car.id} car={car} />
            ))}
          </div>
        ) : (
          <div className="text-center py-12">
            <p className="text-muted-foreground text-lg">No cars found matching your filters.</p>
          </div>
        )}
      </main>

      {/* Footer */}
      <footer className="bg-muted mt-16 py-8 border-t">
        <div className="container mx-auto px-4 text-center text-muted-foreground">
          <p>&copy; 2024 DriveIndia. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}