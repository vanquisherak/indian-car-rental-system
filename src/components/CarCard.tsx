"use client";

import { Car } from '@/lib/types';
import { formatINR } from '@/lib/utils';
import { Card, CardContent, CardFooter } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Users, Fuel, Settings } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';

interface CarCardProps {
  car: Car;
}

export default function CarCard({ car }: CarCardProps) {
  return (
    <Card className="overflow-hidden hover:shadow-lg transition-shadow duration-300">
      <div className="relative h-48 w-full overflow-hidden bg-gray-100">
        <Image
          src={car.image}
          alt={car.name}
          fill
          className="object-cover hover:scale-105 transition-transform duration-300"
        />
        {car.available && (
          <Badge className="absolute top-3 right-3 bg-green-500 hover:bg-green-600">
            Available
          </Badge>
        )}
      </div>
      
      <CardContent className="p-4">
        <div className="mb-2">
          <h3 className="text-lg font-bold text-foreground">{car.name}</h3>
          <p className="text-sm text-muted-foreground">{car.brand} • {car.year}</p>
        </div>
        
        <div className="flex flex-wrap gap-2 mb-3">
          <Badge variant="secondary" className="text-xs">
            <Users className="w-3 h-3 mr-1" />
            {car.seats} Seats
          </Badge>
          <Badge variant="secondary" className="text-xs">
            <Fuel className="w-3 h-3 mr-1" />
            {car.fuelType}
          </Badge>
          <Badge variant="secondary" className="text-xs">
            <Settings className="w-3 h-3 mr-1" />
            {car.transmission}
          </Badge>
        </div>
        
        <div className="flex flex-wrap gap-1 mb-3">
          {car.features.slice(0, 3).map((feature, index) => (
            <span key={index} className="text-xs text-muted-foreground">
              • {feature}
            </span>
          ))}
        </div>
        
        <div className="flex items-baseline gap-1">
          <span className="text-2xl font-bold text-primary">{formatINR(car.pricePerDay)}</span>
          <span className="text-sm text-muted-foreground">/day</span>
        </div>
      </CardContent>
      
      <CardFooter className="p-4 pt-0">
        <Link href={`/booking?carId=${car.id}`} className="w-full">
          <Button className="w-full" disabled={!car.available}>
            {car.available ? 'Book Now' : 'Not Available'}
          </Button>
        </Link>
      </CardFooter>
    </Card>
  );
}
