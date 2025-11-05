# Java Spring Boot Backend - Car Rental System

This guide provides a complete Java Spring Boot 3.4 backend implementation for your car rental system.

## 📋 Table of Contents
1. [Project Setup](#project-setup)
2. [Project Structure](#project-structure)
3. [Source Code Files](#source-code-files)
4. [Configuration](#configuration)
5. [Database Setup](#database-setup)
6. [Running the Backend](#running-the-backend)
7. [Frontend Integration](#frontend-integration)
8. [API Endpoints](#api-endpoints)

---

## 🚀 Project Setup

### Prerequisites
- **Java 17** or higher
- **Maven 3.8+** or **Gradle 7.5+**
- **MySQL 8.0+** or **PostgreSQL 14+**
- **IDE**: IntelliJ IDEA, Eclipse, or VS Code with Java extensions

### Create Spring Boot Project

**Option 1: Using Spring Initializr (Recommended)**
1. Go to https://start.spring.io/
2. Configure:
   - **Project**: Maven
   - **Language**: Java
   - **Spring Boot**: 3.4.1
   - **Packaging**: Jar
   - **Java**: 17
   - **Group**: com.carrental
   - **Artifact**: car-rental-api
   - **Name**: CarRentalAPI
   - **Package name**: com.carrental

3. Add Dependencies:
   - Spring Web
   - Spring Data JPA
   - MySQL Driver (or PostgreSQL Driver)
   - Validation
   - Lombok

4. Click "Generate" and extract the zip file

**Option 2: Manual Maven Project**
Create a new folder `car-rental-backend` and add the files below.

---

## 📁 Project Structure

```
car-rental-backend/
├── src/
│   └── main/
│       ├── java/
│       │   └── com/
│       │       └── carrental/
│       │           ├── CarRentalApplication.java
│       │           ├── config/
│       │           │   └── CorsConfig.java
│       │           ├── controller/
│       │           │   ├── CarController.java
│       │           │   └── BookingController.java
│       │           ├── dto/
│       │           │   ├── CarRequestDTO.java
│       │           │   ├── CarResponseDTO.java
│       │           │   ├── BookingRequestDTO.java
│       │           │   ├── BookingResponseDTO.java
│       │           │   └── ErrorResponse.java
│       │           ├── entity/
│       │           │   ├── Car.java
│       │           │   └── Booking.java
│       │           ├── exception/
│       │           │   ├── GlobalExceptionHandler.java
│       │           │   ├── ResourceNotFoundException.java
│       │           │   └── InvalidBookingException.java
│       │           ├── repository/
│       │           │   ├── CarRepository.java
│       │           │   └── BookingRepository.java
│       │           └── service/
│       │               ├── CarService.java
│       │               └── BookingService.java
│       └── resources/
│           ├── application.yml
│           └── data.sql (optional - for initial data)
├── pom.xml (Maven)
└── README.md
```

---

## 💻 Source Code Files

### 1. `pom.xml` (Maven Configuration)

```xml
<?xml version="1.0" encoding="UTF-8"?>
<project xmlns="http://maven.apache.org/POM/4.0.0"
         xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance"
         xsi:schemaLocation="http://maven.apache.org/POM/4.0.0 
         https://maven.apache.org/xsd/maven-4.0.0.xsd">
    <modelVersion>4.0.0</modelVersion>
    
    <parent>
        <groupId>org.springframework.boot</groupId>
        <artifactId>spring-boot-starter-parent</artifactId>
        <version>3.4.1</version>
        <relativePath/>
    </parent>
    
    <groupId>com.carrental</groupId>
    <artifactId>car-rental-api</artifactId>
    <version>1.0.0</version>
    <name>Car Rental API</name>
    <description>Spring Boot REST API for Car Rental System</description>
    
    <properties>
        <java.version>17</java.version>
    </properties>
    
    <dependencies>
        <!-- Spring Boot Web -->
        <dependency>
            <groupId>org.springframework.boot</groupId>
            <artifactId>spring-boot-starter-web</artifactId>
        </dependency>
        
        <!-- Spring Data JPA -->
        <dependency>
            <groupId>org.springframework.boot</groupId>
            <artifactId>spring-boot-starter-data-jpa</artifactId>
        </dependency>
        
        <!-- MySQL Driver -->
        <dependency>
            <groupId>com.mysql</groupId>
            <artifactId>mysql-connector-j</artifactId>
            <scope>runtime</scope>
        </dependency>
        
        <!-- Validation -->
        <dependency>
            <groupId>org.springframework.boot</groupId>
            <artifactId>spring-boot-starter-validation</artifactId>
        </dependency>
        
        <!-- Lombok -->
        <dependency>
            <groupId>org.projectlombok</groupId>
            <artifactId>lombok</artifactId>
            <optional>true</optional>
        </dependency>
        
        <!-- Spring Boot DevTools -->
        <dependency>
            <groupId>org.springframework.boot</groupId>
            <artifactId>spring-boot-devtools</artifactId>
            <scope>runtime</scope>
            <optional>true</optional>
        </dependency>
    </dependencies>
    
    <build>
        <plugins>
            <plugin>
                <groupId>org.springframework.boot</groupId>
                <artifactId>spring-boot-maven-plugin</artifactId>
                <configuration>
                    <excludes>
                        <exclude>
                            <groupId>org.projectlombok</groupId>
                            <artifactId>lombok</artifactId>
                        </exclude>
                    </excludes>
                </configuration>
            </plugin>
        </plugins>
    </build>
</project>
```

### 2. `src/main/resources/application.yml`

```yaml
spring:
  application:
    name: car-rental-api
    
  datasource:
    url: jdbc:mysql://localhost:3306/car_rental_db?createDatabaseIfNotExist=true
    username: root
    password: your_password_here
    driver-class-name: com.mysql.cj.jdbc.Driver
    
  jpa:
    hibernate:
      ddl-auto: update
    properties:
      hibernate:
        dialect: org.hibernate.dialect.MySQL8Dialect
        format_sql: true
    show-sql: true
    open-in-view: false
    
  jackson:
    serialization:
      write-dates-as-timestamps: false
    time-zone: UTC

server:
  port: 8080
  servlet:
    context-path: /api

logging:
  level:
    com.carrental: DEBUG
    org.hibernate.SQL: DEBUG
```

### 3. Entity Classes

**`src/main/java/com/carrental/entity/Car.java`**:
```java
package com.carrental.entity;

import jakarta.persistence.*;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;
import java.math.BigDecimal;
import java.time.LocalDateTime;

@Entity
@Table(name = "cars")
@Data
@NoArgsConstructor
@AllArgsConstructor
public class Car {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    
    @Column(nullable = false)
    private String name;
    
    @Column(nullable = false)
    private String brand;
    
    @Column(nullable = false)
    private String model;
    
    @Column(nullable = false)
    private Integer year;
    
    @Column(nullable = false)
    private String type; // sedan, suv, hatchback, luxury
    
    @Column(nullable = false)
    private String fuelType; // petrol, diesel, electric, hybrid
    
    @Column(nullable = false)
    private String transmission; // manual, automatic
    
    @Column(nullable = false)
    private Integer seats;
    
    @Column(nullable = false, precision = 10, scale = 2)
    private BigDecimal pricePerDay;
    
    @Column(length = 1000)
    private String image;
    
    @Column(length = 2000)
    private String features;
    
    @Column(nullable = false)
    private Boolean available = true;
    
    @Column(nullable = false, updatable = false)
    private LocalDateTime createdAt;
    
    private LocalDateTime updatedAt;
    
    @PrePersist
    protected void onCreate() {
        this.createdAt = LocalDateTime.now();
        this.updatedAt = LocalDateTime.now();
    }
    
    @PreUpdate
    protected void onUpdate() {
        this.updatedAt = LocalDateTime.now();
    }
}
```

**`src/main/java/com/carrental/entity/Booking.java`**:
```java
package com.carrental.entity;

import jakarta.persistence.*;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;
import java.math.BigDecimal;
import java.time.LocalDateTime;

@Entity
@Table(name = "bookings")
@Data
@NoArgsConstructor
@AllArgsConstructor
public class Booking {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    
    @Column(nullable = false)
    private String carId;
    
    @Column(nullable = false)
    private String customerName;
    
    @Column(nullable = false)
    private String email;
    
    @Column(nullable = false)
    private String phone;
    
    @Column(nullable = false)
    private LocalDateTime startDate;
    
    @Column(nullable = false)
    private LocalDateTime endDate;
    
    @Column(nullable = false, precision = 10, scale = 2)
    private BigDecimal totalPrice;
    
    @Column(nullable = false)
    private String status; // pending, confirmed, cancelled, completed
    
    @Column(nullable = false, updatable = false)
    private LocalDateTime createdAt;
    
    private LocalDateTime updatedAt;
    
    @PrePersist
    protected void onCreate() {
        this.createdAt = LocalDateTime.now();
        this.updatedAt = LocalDateTime.now();
        if (this.status == null) {
            this.status = "confirmed";
        }
    }
    
    @PreUpdate
    protected void onUpdate() {
        this.updatedAt = LocalDateTime.now();
    }
}
```

### 4. DTOs

**`src/main/java/com/carrental/dto/CarResponseDTO.java`**:
```java
package com.carrental.dto;

import java.math.BigDecimal;

public record CarResponseDTO(
    String id,
    String name,
    String brand,
    String model,
    Integer year,
    String type,
    String fuelType,
    String transmission,
    Integer seats,
    BigDecimal pricePerDay,
    String image,
    String[] features,
    Boolean available
) {}
```

**`src/main/java/com/carrental/dto/BookingRequestDTO.java`**:
```java
package com.carrental.dto;

import jakarta.validation.constraints.*;

public record BookingRequestDTO(
    @NotBlank(message = "Car ID is required")
    String carId,
    
    @NotBlank(message = "Customer name is required")
    String customerName,
    
    @NotBlank(message = "Email is required")
    @Email(message = "Invalid email format")
    String email,
    
    @NotBlank(message = "Phone is required")
    @Pattern(regexp = "^[0-9]{10}$", message = "Phone must be 10 digits")
    String phone,
    
    @NotBlank(message = "Start date is required")
    String startDate,
    
    @NotBlank(message = "End date is required")
    String endDate
) {}
```

**`src/main/java/com/carrental/dto/BookingResponseDTO.java`**:
```java
package com.carrental.dto;

import java.math.BigDecimal;

public record BookingResponseDTO(
    String id,
    String carId,
    String customerName,
    String email,
    String phone,
    String startDate,
    String endDate,
    BigDecimal totalPrice,
    String status,
    String createdAt
) {}
```

**`src/main/java/com/carrental/dto/ErrorResponse.java`**:
```java
package com.carrental.dto;

public record ErrorResponse(
    boolean success,
    String error,
    String message
) {
    public ErrorResponse(String error) {
        this(false, error, null);
    }
}
```

### 5. Repositories

**`src/main/java/com/carrental/repository/CarRepository.java`**:
```java
package com.carrental.repository;

import com.carrental.entity.Car;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
import java.util.List;

@Repository
public interface CarRepository extends JpaRepository<Car, Long> {
    List<Car> findByType(String type);
    List<Car> findByTransmission(String transmission);
    List<Car> findByAvailable(Boolean available);
    List<Car> findByTypeAndTransmission(String type, String transmission);
}
```

**`src/main/java/com/carrental/repository/BookingRepository.java`**:
```java
package com.carrental.repository;

import com.carrental.entity.Booking;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.stereotype.Repository;
import java.time.LocalDateTime;
import java.util.List;

@Repository
public interface BookingRepository extends JpaRepository<Booking, Long> {
    List<Booking> findByCarId(String carId);
    List<Booking> findByEmail(String email);
    List<Booking> findByStatus(String status);
    
    @Query("SELECT b FROM Booking b WHERE b.carId = :carId " +
           "AND b.status != 'cancelled' " +
           "AND NOT (b.endDate < :startDate OR b.startDate > :endDate)")
    List<Booking> findConflictingBookings(String carId, LocalDateTime startDate, LocalDateTime endDate);
}
```

### 6. Services

**`src/main/java/com/carrental/service/CarService.java`**:
```java
package com.carrental.service;

import com.carrental.dto.CarResponseDTO;
import com.carrental.entity.Car;
import com.carrental.repository.CarRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import java.util.List;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
@Transactional(readOnly = true)
public class CarService {
    private final CarRepository carRepository;
    
    public List<CarResponseDTO> getAllCars(String type, String transmission, Boolean available) {
        List<Car> cars;
        
        if (type != null && transmission != null) {
            cars = carRepository.findByTypeAndTransmission(type, transmission);
        } else if (type != null) {
            cars = carRepository.findByType(type);
        } else if (transmission != null) {
            cars = carRepository.findByTransmission(transmission);
        } else if (available != null) {
            cars = carRepository.findByAvailable(available);
        } else {
            cars = carRepository.findAll();
        }
        
        return cars.stream()
            .map(this::toDTO)
            .collect(Collectors.toList());
    }
    
    public CarResponseDTO getCarById(Long id) {
        Car car = carRepository.findById(id)
            .orElseThrow(() -> new RuntimeException("Car not found"));
        return toDTO(car);
    }
    
    private CarResponseDTO toDTO(Car car) {
        String[] featuresArray = car.getFeatures() != null ? 
            car.getFeatures().split(",") : new String[0];
            
        return new CarResponseDTO(
            car.getId().toString(),
            car.getName(),
            car.getBrand(),
            car.getModel(),
            car.getYear(),
            car.getType(),
            car.getFuelType(),
            car.getTransmission(),
            car.getSeats(),
            car.getPricePerDay(),
            car.getImage(),
            featuresArray,
            car.getAvailable()
        );
    }
}
```

**`src/main/java/com/carrental/service/BookingService.java`**:
```java
package com.carrental.service;

import com.carrental.dto.BookingRequestDTO;
import com.carrental.dto.BookingResponseDTO;
import com.carrental.entity.Booking;
import com.carrental.entity.Car;
import com.carrental.exception.InvalidBookingException;
import com.carrental.repository.BookingRepository;
import com.carrental.repository.CarRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import java.math.BigDecimal;
import java.time.LocalDateTime;
import java.time.format.DateTimeFormatter;
import java.time.temporal.ChronoUnit;
import java.util.List;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
@Transactional
public class BookingService {
    private final BookingRepository bookingRepository;
    private final CarRepository carRepository;
    
    public BookingResponseDTO createBooking(BookingRequestDTO request) {
        // Parse dates
        DateTimeFormatter formatter = DateTimeFormatter.ISO_DATE_TIME;
        LocalDateTime startDate = LocalDateTime.parse(request.startDate(), formatter);
        LocalDateTime endDate = LocalDateTime.parse(request.endDate(), formatter);
        
        // Validate dates
        if (endDate.isBefore(startDate) || endDate.isEqual(startDate)) {
            throw new InvalidBookingException("End date must be after start date");
        }
        
        // Get car
        Car car = carRepository.findById(Long.parseLong(request.carId()))
            .orElseThrow(() -> new RuntimeException("Car not found"));
        
        // Check availability
        List<Booking> conflicts = bookingRepository.findConflictingBookings(
            request.carId(), startDate, endDate
        );
        
        if (!conflicts.isEmpty()) {
            throw new InvalidBookingException("Car is not available for selected dates");
        }
        
        // Calculate total price
        long days = ChronoUnit.DAYS.between(startDate, endDate);
        if (days == 0) days = 1;
        BigDecimal totalPrice = car.getPricePerDay().multiply(BigDecimal.valueOf(days));
        
        // Create booking
        Booking booking = new Booking();
        booking.setCarId(request.carId());
        booking.setCustomerName(request.customerName());
        booking.setEmail(request.email());
        booking.setPhone(request.phone());
        booking.setStartDate(startDate);
        booking.setEndDate(endDate);
        booking.setTotalPrice(totalPrice);
        booking.setStatus("confirmed");
        
        Booking saved = bookingRepository.save(booking);
        return toDTO(saved);
    }
    
    @Transactional(readOnly = true)
    public List<BookingResponseDTO> getAllBookings() {
        return bookingRepository.findAll().stream()
            .map(this::toDTO)
            .collect(Collectors.toList());
    }
    
    @Transactional(readOnly = true)
    public BookingResponseDTO getBookingById(Long id) {
        Booking booking = bookingRepository.findById(id)
            .orElseThrow(() -> new RuntimeException("Booking not found"));
        return toDTO(booking);
    }
    
    public BookingResponseDTO updateBookingStatus(Long id, String status) {
        Booking booking = bookingRepository.findById(id)
            .orElseThrow(() -> new RuntimeException("Booking not found"));
        booking.setStatus(status);
        Booking updated = bookingRepository.save(booking);
        return toDTO(updated);
    }
    
    private BookingResponseDTO toDTO(Booking booking) {
        DateTimeFormatter formatter = DateTimeFormatter.ISO_DATE_TIME;
        return new BookingResponseDTO(
            booking.getId().toString(),
            booking.getCarId(),
            booking.getCustomerName(),
            booking.getEmail(),
            booking.getPhone(),
            booking.getStartDate().format(formatter),
            booking.getEndDate().format(formatter),
            booking.getTotalPrice(),
            booking.getStatus(),
            booking.getCreatedAt().format(formatter)
        );
    }
}
```

### 7. Controllers

**`src/main/java/com/carrental/controller/CarController.java`**:
```java
package com.carrental.controller;

import com.carrental.dto.CarResponseDTO;
import com.carrental.service.CarService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import java.util.HashMap;
import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/cars")
@RequiredArgsConstructor
@CrossOrigin(origins = {"http://localhost:3000"})
public class CarController {
    private final CarService carService;
    
    @GetMapping
    public ResponseEntity<Map<String, Object>> getAllCars(
        @RequestParam(required = false) String type,
        @RequestParam(required = false) String transmission,
        @RequestParam(required = false) Boolean available
    ) {
        List<CarResponseDTO> cars = carService.getAllCars(type, transmission, available);
        Map<String, Object> response = new HashMap<>();
        response.put("success", true);
        response.put("data", cars);
        response.put("count", cars.size());
        return ResponseEntity.ok(response);
    }
    
    @GetMapping("/{id}")
    public ResponseEntity<Map<String, Object>> getCarById(@PathVariable Long id) {
        CarResponseDTO car = carService.getCarById(id);
        Map<String, Object> response = new HashMap<>();
        response.put("success", true);
        response.put("data", car);
        return ResponseEntity.ok(response);
    }
}
```

**`src/main/java/com/carrental/controller/BookingController.java`**:
```java
package com.carrental.controller;

import com.carrental.dto.BookingRequestDTO;
import com.carrental.dto.BookingResponseDTO;
import com.carrental.service.BookingService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import java.util.HashMap;
import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/bookings")
@RequiredArgsConstructor
@CrossOrigin(origins = {"http://localhost:3000"})
public class BookingController {
    private final BookingService bookingService;
    
    @GetMapping
    public ResponseEntity<Map<String, Object>> getAllBookings() {
        List<BookingResponseDTO> bookings = bookingService.getAllBookings();
        Map<String, Object> response = new HashMap<>();
        response.put("success", true);
        response.put("data", bookings);
        response.put("count", bookings.size());
        return ResponseEntity.ok(response);
    }
    
    @GetMapping("/{id}")
    public ResponseEntity<Map<String, Object>> getBookingById(@PathVariable Long id) {
        BookingResponseDTO booking = bookingService.getBookingById(id);
        Map<String, Object> response = new HashMap<>();
        response.put("success", true);
        response.put("data", booking);
        return ResponseEntity.ok(response);
    }
    
    @PostMapping
    public ResponseEntity<Map<String, Object>> createBooking(@Valid @RequestBody BookingRequestDTO request) {
        BookingResponseDTO booking = bookingService.createBooking(request);
        Map<String, Object> response = new HashMap<>();
        response.put("success", true);
        response.put("data", booking);
        response.put("message", "Booking created successfully");
        return ResponseEntity.status(HttpStatus.CREATED).body(response);
    }
    
    @PatchMapping("/{id}")
    public ResponseEntity<Map<String, Object>> updateBookingStatus(
        @PathVariable Long id,
        @RequestParam String status
    ) {
        BookingResponseDTO booking = bookingService.updateBookingStatus(id, status);
        Map<String, Object> response = new HashMap<>();
        response.put("success", true);
        response.put("data", booking);
        return ResponseEntity.ok(response);
    }
}
```

### 8. Exception Handling

**`src/main/java/com/carrental/exception/InvalidBookingException.java`**:
```java
package com.carrental.exception;

public class InvalidBookingException extends RuntimeException {
    public InvalidBookingException(String message) {
        super(message);
    }
}
```

**`src/main/java/com/carrental/exception/GlobalExceptionHandler.java`**:
```java
package com.carrental.exception;

import com.carrental.dto.ErrorResponse;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.ControllerAdvice;
import org.springframework.web.bind.annotation.ExceptionHandler;

@ControllerAdvice
public class GlobalExceptionHandler {
    
    @ExceptionHandler(InvalidBookingException.class)
    public ResponseEntity<ErrorResponse> handleInvalidBooking(InvalidBookingException ex) {
        ErrorResponse error = new ErrorResponse(false, ex.getMessage(), "INVALID_BOOKING");
        return ResponseEntity.status(HttpStatus.BAD_REQUEST).body(error);
    }
    
    @ExceptionHandler(RuntimeException.class)
    public ResponseEntity<ErrorResponse> handleRuntimeException(RuntimeException ex) {
        ErrorResponse error = new ErrorResponse(false, ex.getMessage(), "ERROR");
        return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).body(error);
    }
}
```

### 9. CORS Configuration

**`src/main/java/com/carrental/config/CorsConfig.java`**:
```java
package com.carrental.config;

import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.web.cors.CorsConfiguration;
import org.springframework.web.cors.CorsConfigurationSource;
import org.springframework.web.cors.UrlBasedCorsConfigurationSource;
import java.util.Arrays;

@Configuration
public class CorsConfig {
    
    @Bean
    public CorsConfigurationSource corsConfigurationSource() {
        CorsConfiguration configuration = new CorsConfiguration();
        configuration.setAllowedOrigins(Arrays.asList("http://localhost:3000"));
        configuration.setAllowedMethods(Arrays.asList("GET", "POST", "PUT", "PATCH", "DELETE", "OPTIONS"));
        configuration.setAllowedHeaders(Arrays.asList("*"));
        configuration.setAllowCredentials(true);
        
        UrlBasedCorsConfigurationSource source = new UrlBasedCorsConfigurationSource();
        source.registerCorsConfiguration("/**", configuration);
        return source;
    }
}
```

### 10. Main Application

**`src/main/java/com/carrental/CarRentalApplication.java`**:
```java
package com.carrental;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;

@SpringBootApplication
public class CarRentalApplication {
    public static void main(String[] args) {
        SpringApplication.run(CarRentalApplication.class, args);
    }
}
```

---

## 🗄️ Database Setup

### MySQL Setup

1. **Install MySQL** (if not already installed):
   ```bash
   # Ubuntu/Debian
   sudo apt-get install mysql-server
   
   # macOS
   brew install mysql
   
   # Windows - Download from mysql.com
   ```

2. **Create Database**:
   ```bash
   mysql -u root -p
   ```
   
   ```sql
   CREATE DATABASE car_rental_db;
   USE car_rental_db;
   
   -- Database will be auto-created if using createDatabaseIfNotExist=true in URL
   ```

3. **Update `application.yml`** with your MySQL credentials:
   ```yaml
   spring:
     datasource:
       url: jdbc:mysql://localhost:3306/car_rental_db?createDatabaseIfNotExist=true
       username: root
       password: YOUR_MYSQL_PASSWORD
   ```

### Initial Data (Optional)

Create `src/main/resources/data.sql`:
```sql
-- Sample Indian cars
INSERT INTO cars (name, brand, model, year, type, fuel_type, transmission, seats, price_per_day, image, features, available, created_at, updated_at) VALUES
('Maruti Swift', 'Maruti Suzuki', 'Swift', 2024, 'hatchback', 'petrol', 'manual', 5, 1500.00, '/placeholder.svg', 'AC,Power Steering,Airbags', true, NOW(), NOW()),
('Hyundai Creta', 'Hyundai', 'Creta', 2024, 'suv', 'diesel', 'automatic', 5, 3500.00, '/placeholder.svg', 'AC,Sunroof,Airbags,Bluetooth', true, NOW(), NOW()),
('Tata Nexon', 'Tata', 'Nexon', 2024, 'suv', 'electric', 'automatic', 5, 3000.00, '/placeholder.svg', 'AC,Touchscreen,Airbags', true, NOW(), NOW());
```

---

## ▶️ Running the Backend

### Using Maven:
```bash
cd car-rental-backend
mvn clean install
mvn spring-boot:run
```

### Using IDE (IntelliJ IDEA):
1. Import the project as Maven project
2. Wait for dependencies to download
3. Run `CarRentalApplication.java`

### Verify Server is Running:
```bash
# Test endpoint
curl http://localhost:8080/api/cars

# Expected response:
{
  "success": true,
  "data": [...],
  "count": 0
}
```

---

## 🔌 Frontend Integration

### Update Next.js API Calls

The frontend currently calls `/api/cars` and `/api/bookings`. Update to point to Java backend:

**Create `src/lib/api-config.ts`**:
```typescript
// Use Java backend URL
export const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8080/api';
```

**Update `src/app/page.tsx`**:
```typescript
import { API_BASE_URL } from '@/lib/api-config';

const fetchCars = async () => {
  try {
    setLoading(true);
    const response = await fetch(`${API_BASE_URL}/cars`); // Changed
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
```

**Update all other API calls** in:
- `src/app/booking/page.tsx`
- `src/app/bookings/page.tsx`
- `src/app/admin/page.tsx`

Search and replace:
- `'/api/cars'` → `'${API_BASE_URL}/cars'`
- `'/api/bookings'` → `'${API_BASE_URL}/bookings'`

---

## 📡 API Endpoints

### Cars Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/cars` | Get all cars (with filters) |
| GET | `/api/cars/{id}` | Get car by ID |

**Query Parameters for GET /api/cars**:
- `type` - Filter by type (sedan, suv, hatchback, luxury)
- `transmission` - Filter by transmission (manual, automatic)
- `available` - Filter by availability (true, false)

**Example**:
```bash
curl "http://localhost:8080/api/cars?type=suv&transmission=automatic"
```

### Bookings Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/bookings` | Get all bookings |
| GET | `/api/bookings/{id}` | Get booking by ID |
| POST | `/api/bookings` | Create new booking |
| PATCH | `/api/bookings/{id}?status=cancelled` | Update booking status |

**POST /api/bookings Request Body**:
```json
{
  "carId": "1",
  "customerName": "John Doe",
  "email": "john@example.com",
  "phone": "9876543210",
  "startDate": "2024-12-01T10:00:00",
  "endDate": "2024-12-05T10:00:00"
}
```

---

## 🚀 Deployment

### Production Configuration

**Update `application-prod.yml`**:
```yaml
spring:
  datasource:
    url: ${DATABASE_URL}
    username: ${DATABASE_USERNAME}
    password: ${DATABASE_PASSWORD}
  jpa:
    hibernate:
      ddl-auto: validate
    show-sql: false

server:
  port: ${PORT:8080}
```

### Build JAR:
```bash
mvn clean package
java -jar target/car-rental-api-1.0.0.jar
```

### Deploy to:
- **Heroku**: Add `Procfile` with `web: java -jar target/car-rental-api-1.0.0.jar`
- **AWS Elastic Beanstalk**: Upload JAR file
- **DigitalOcean App Platform**: Connect GitHub repo
- **Docker**: Create Dockerfile (see below)

### Dockerfile (Optional):
```dockerfile
FROM openjdk:17-slim
WORKDIR /app
COPY target/car-rental-api-1.0.0.jar app.jar
EXPOSE 8080
ENTRYPOINT ["java", "-jar", "app.jar"]
```

---

## 🧪 Testing API

### Using cURL:
```bash
# Get all cars
curl http://localhost:8080/api/cars

# Get car by ID
curl http://localhost:8080/api/cars/1

# Create booking
curl -X POST http://localhost:8080/api/bookings \
  -H "Content-Type: application/json" \
  -d '{
    "carId": "1",
    "customerName": "Test User",
    "email": "test@example.com",
    "phone": "9876543210",
    "startDate": "2024-12-10T10:00:00",
    "endDate": "2024-12-15T10:00:00"
  }'

# Get all bookings
curl http://localhost:8080/api/bookings

# Cancel booking
curl -X PATCH "http://localhost:8080/api/bookings/1?status=cancelled"
```

### Using Postman:
1. Import collection from API endpoints above
2. Set base URL: `http://localhost:8080/api`
3. Test each endpoint

---

## 📝 Next Steps

1. **Add Authentication**: Integrate Spring Security with JWT
2. **Add Pagination**: Implement pageable endpoints for large datasets
3. **Add Search**: Full-text search for cars
4. **Add File Upload**: Upload car images to cloud storage
5. **Add Email Notifications**: Send booking confirmations via email
6. **Add Payment Integration**: Integrate Razorpay/Stripe for payments

---

## 🐛 Troubleshooting

### Common Issues:

1. **"Table doesn't exist"**:
   - Ensure `spring.jpa.hibernate.ddl-auto=update` in application.yml
   - Check database connection

2. **CORS errors**:
   - Verify CorsConfig.java has correct frontend URL
   - Check browser console for specific error

3. **"Connection refused"**:
   - Ensure MySQL is running: `sudo service mysql start`
   - Verify port 3306 is not blocked

4. **"Class not found"**:
   - Run `mvn clean install` again
   - Check Lombok is properly configured in IDE

---

## 📚 Resources

- [Spring Boot Documentation](https://docs.spring.io/spring-boot/docs/current/reference/html/)
- [Spring Data JPA Reference](https://docs.spring.io/spring-data/jpa/docs/current/reference/html/)
- [MySQL Java Connector](https://dev.mysql.com/doc/connector-j/en/)
- [Lombok Documentation](https://projectlombok.org/features/)

---

**Questions?** Create an issue or refer to the Spring Boot documentation.

**Your Java backend is ready to use! 🎉**
