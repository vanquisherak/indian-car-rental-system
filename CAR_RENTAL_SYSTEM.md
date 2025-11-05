# DriveIndia - Car Rental System 🚗

A complete, responsive car rental web application built with **Next.js 15**, featuring Indian cars with prices in INR.

## 🌟 Features

### Frontend
- **Responsive Homepage** with car catalog grid
- **Advanced Filtering** by car type and transmission
- **Booking System** with date picker and customer details form
- **Booking Confirmation** page with printable receipt
- **My Bookings** page to view and cancel reservations
- **Admin Dashboard** with statistics and inventory management
- **Mobile-First Design** optimized for all screen sizes
- **Indian Rupee (₹) Formatting** throughout the application

### Backend (Next.js API Routes)
- **RESTful API** endpoints for cars, bookings, and availability
- **Car Listings API** with filtering support
- **Booking Management API** (Create, Read, Update, Delete)
- **Availability Checker** to prevent double bookings
- **In-Memory Data Store** (can be easily replaced with a database)

## 📁 Project Structure

```
src/
├── app/
│   ├── api/
│   │   ├── cars/
│   │   │   ├── route.ts              # GET all cars with filters
│   │   │   └── [id]/route.ts         # GET car by ID
│   │   ├── bookings/
│   │   │   ├── route.ts              # GET all bookings, POST new booking
│   │   │   └── [id]/route.ts         # GET, PATCH, DELETE booking
│   │   └── availability/route.ts     # Check car availability
│   ├── booking/
│   │   ├── page.tsx                  # Booking form page
│   │   └── confirmation/page.tsx     # Booking confirmation
│   ├── bookings/page.tsx             # My bookings page
│   ├── admin/page.tsx                # Admin dashboard
│   ├── page.tsx                      # Homepage
│   ├── layout.tsx                    # Root layout
│   └── globals.css                   # Global styles
├── components/
│   ├── CarCard.tsx                   # Car display card
│   ├── Header.tsx                    # Navigation header
│   └── FilterSection.tsx             # Filter controls
└── lib/
    ├── types.ts                      # TypeScript types
    ├── cars-data.ts                  # Indian car inventory
    ├── bookings-store.ts             # Booking data store
    └── utils.ts                      # Utility functions
```

## 🚀 Getting Started

### Prerequisites
- Node.js 18+ or Bun
- npm, yarn, pnpm, or bun

### Installation

1. Install dependencies:
```bash
npm install
# or
bun install
```

2. Run the development server:
```bash
npm run dev
# or
bun dev
```

3. Open [http://localhost:3000](http://localhost:3000) in your browser

## 🚗 Available Cars

The system includes 12 popular Indian cars:

| Brand | Model | Type | Transmission | Price/Day (₹) |
|-------|-------|------|--------------|---------------|
| Maruti Suzuki | Swift | Hatchback | Manual | ₹1,500 |
| Hyundai | Creta | SUV | Automatic | ₹3,500 |
| Tata | Nexon | SUV | Automatic | ₹2,800 |
| Honda | City | Sedan | Automatic | ₹2,500 |
| Mahindra | Scorpio | SUV | Manual | ₹3,200 |
| Maruti Suzuki | Dzire | Sedan | Manual | ₹1,800 |
| Tata | Harrier | SUV | Automatic | ₹4,200 |
| Hyundai | Verna | Sedan | Automatic | ₹2,700 |
| Kia | Seltos | SUV | Automatic | ₹3,800 |
| Toyota | Innova Crysta | SUV | Automatic | ₹4,500 |
| Maruti Suzuki | Baleno | Hatchback | Automatic | ₹2,000 |
| MG | Hector | SUV | Hybrid | ₹4,000 |

## 📱 Pages & Routes

### Public Pages
- **`/`** - Homepage with car catalog and filters
- **`/booking?carId={id}`** - Booking form for selected car
- **`/booking/confirmation?bookingId={id}`** - Booking confirmation with receipt

### User Pages
- **`/bookings`** - View and manage your bookings

### Admin Pages
- **`/admin`** - Dashboard with statistics and inventory management

## 🔌 API Endpoints

### Cars
- `GET /api/cars` - Get all cars (supports `?type=`, `?transmission=`, `?available=` filters)
- `GET /api/cars/[id]` - Get specific car details

### Bookings
- `GET /api/bookings` - Get all bookings
- `POST /api/bookings` - Create new booking
- `GET /api/bookings/[id]` - Get specific booking
- `PATCH /api/bookings/[id]` - Update booking (e.g., cancel)
- `DELETE /api/bookings/[id]` - Delete booking

### Availability
- `GET /api/availability?carId={id}&startDate={date}&endDate={date}` - Check availability

## 💡 Key Features Explained

### 1. Car Filtering
Users can filter cars by:
- Type (Sedan, SUV, Hatchback, Luxury)
- Transmission (Manual, Automatic)

### 2. Booking Flow
1. Browse cars on homepage
2. Click "Book Now" on desired car
3. Select pick-up and return dates
4. Fill in customer details (name, email, phone)
5. Review booking summary with total price
6. Confirm booking
7. View confirmation with booking ID

### 3. Booking Management
- View all bookings with search functionality
- Cancel bookings (changes status to 'cancelled')
- Print booking receipts
- See booking status (Pending, Confirmed, Cancelled, Completed)

### 4. Admin Dashboard
- View total bookings, cars, and revenue statistics
- Success rate calculation
- List all bookings with customer details
- View car inventory with booking count per car

### 5. Indian Rupee Formatting
All prices are displayed in INR format using `Intl.NumberFormat`:
```typescript
formatINR(2500) // ₹2,500
```

### 6. Date Validation
- Start date must be today or later
- End date must be after start date
- Checks for conflicting bookings

## 🎨 Responsive Design

The application is fully responsive with:
- **Mobile-first approach**
- **Breakpoints**: sm (640px), md (768px), lg (1024px)
- **Flexible grids**: 1 column on mobile, 2 on tablet, 3 on desktop
- **Touch-friendly**: Buttons and interactive elements optimized for touch
- **Print-friendly**: Booking confirmations can be printed

## 🛠️ Tech Stack

### Frontend
- **Next.js 15** - React framework with App Router
- **TypeScript** - Type safety
- **Tailwind CSS v4** - Utility-first styling
- **Shadcn/UI** - Component library
- **Lucide React** - Icons
- **date-fns** - Date manipulation
- **Sonner** - Toast notifications

### Backend
- **Next.js API Routes** - Serverless API endpoints
- **In-memory store** - Simple data persistence (can be replaced with database)

## 🔄 Replacing with Real Backend

To integrate with a Java Spring Boot backend:

1. Update API endpoints in components to point to your Java backend:
```typescript
// Instead of '/api/cars'
const response = await fetch('http://your-java-api.com/api/cars');
```

2. Ensure your Java backend implements the same API contract:
```java
@GetMapping("/api/cars")
public ResponseEntity<ApiResponse<List<Car>>> getAllCars(
    @RequestParam(required = false) String type,
    @RequestParam(required = false) String transmission
) {
    // Implementation
}
```

3. Add CORS configuration in your Spring Boot application:
```java
@Configuration
public class CorsConfig {
    @Bean
    public WebMvcConfigurer corsConfigurer() {
        return new WebMvcConfigurer() {
            @Override
            public void addCorsMappings(CorsRegistry registry) {
                registry.addMapping("/api/**")
                    .allowedOrigins("http://localhost:3000")
                    .allowedMethods("GET", "POST", "PUT", "PATCH", "DELETE");
            }
        };
    }
}
```

## 📦 Database Integration

To add a real database (PostgreSQL, MySQL, MongoDB):

1. Install database client:
```bash
npm install prisma @prisma/client
# or
npm install mongoose
```

2. Replace `src/lib/bookings-store.ts` with actual database queries
3. Update `src/lib/cars-data.ts` to fetch from database
4. Add database schema/models

## 🚀 Deployment

### Deploy to Vercel
```bash
npm install -g vercel
vercel
```

### Deploy to Netlify
```bash
npm run build
# Upload .next folder to Netlify
```

## 📝 Future Enhancements

- [ ] User authentication and profiles
- [ ] Payment gateway integration (Razorpay, Stripe)
- [ ] Email notifications
- [ ] SMS confirmations
- [ ] Advanced search with location
- [ ] Car reviews and ratings
- [ ] Multi-language support
- [ ] Real-time availability updates
- [ ] Insurance options
- [ ] Driver add-on service
- [ ] Loyalty program

## 🤝 Contributing

This is a demonstration project. Feel free to fork and customize for your needs.

## 📄 License

This project is open source and available under the MIT License.

## 📧 Support

For questions or issues, please contact support@driveindia.com

---

**Built with ❤️ for the Indian car rental market**
