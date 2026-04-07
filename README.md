# RapidRail – Smart Suburban Ticketing System

RapidRail is a full-stack web application designed to digitize the suburban railway ticketing process, specifically modeled after the Mumbai Local Train network. It eliminates long queues by allowing commuters to book tickets, generate QR codes, and validate journeys digitally.

---

## Project Overview

### The Problem

- Long queues at ticket counters (UTS)
- Paper ticket waste
- Slow and error-prone manual ticket checking

### The Solution

RapidRail provides a seamless digital interface where:

- Users can top up a digital wallet, select stations, and generate a QR-based e-ticket
- Admins (TTEs) validate tickets in real time and manage station data
- Fare calculation is dynamic based on distance between stations (₹5 per km)

---

## Key Features

### For Commuters (User Module)

- Secure authentication (registration and login)
- Digital wallet with add money feature
- Smart booking using dynamic source and destination dropdowns
- Unique QR code generation for each ticket
- Travel history with past tickets and QR codes
- Printable professional ticket layout

### For Administrators (Staff Module)

- PIN-protected admin dashboard (default PIN: 1234)
- Station management with distance configuration
- Ticket validation system to detect valid, fake, or expired tickets

---

## Technology Stack

| Component | Technology |
|---------|------------|
| Backend | Java 21, Spring Boot 3.4.1 |
| Database | MySQL 8.0 with Spring Data JPA |
| Frontend | HTML5, CSS3 (Glassmorphism), Vanilla JavaScript |
| QR Engine | ZXing Library |
| Build Tool | Maven |

---

## Installation and Setup Guide

### 1. Prerequisites

- Java JDK 17 or higher
- MySQL Server and MySQL Workbench
- VS Code, Eclipse, or IntelliJ IDEA

---

### 2. Database Configuration

Create the database in MySQL Workbench:

CREATE DATABASE rapidrail;

Open the file:

src/main/resources/application.properties

Update your MySQL password:

spring.datasource.password=your_password_here

---

### 3. Running the Application

1. Open the project folder in your IDE  
2. Navigate to:

src/main/java/com/rapidrail/rapidrail/RapidrailApplication.java

3. Run the application  
4. Wait for the console message:

Started RapidrailApplication in X seconds

---

### 4. Initial Data Setup (Important)

Populate the Western Line stations:

USE rapidrail;

INSERT INTO stations (name, distance_from_start) VALUES
('Churchgate', 0.0),
('Marine Lines', 1.3),
('Charni Road', 2.1),
('Grant Road', 3.4),
('Mumbai Central', 4.3),
('Dadar', 10.1),
('Bandra', 14.7),
('Andheri', 21.8),
('Borivali', 34.0),
('Virar', 59.9);

---

## How to Use

### Accessing the Application

Home URL:
http://localhost:8080

---

### User Flow

1. Register a new account (₹500 signup bonus)
2. Book a ticket (example: Churchgate to Dadar)
3. View the generated QR code
4. Scroll down to view travel history

---

### Admin Flow

1. Click "Staff Login" on the login page
2. Enter the security PIN: 1234
3. Copy a Ticket ID from the user dashboard
4. Paste it into the admin validator
5. Add a new station (example: Goregaon, distance 26.5 km)
6. Refresh the user dashboard to see updates instantly

---

## Project Structure

RapidRail/
├── src/main/java/com/rapidrail/rapidrail/
│   ├── controller/      # API endpoints
│   ├── entity/          # Database entities
│   ├── repository/      # JPA repositories
│   ├── service/         # Business logic
│   └── RapidrailApplication.java
│
├── src/main/resources/
│   ├── application.properties
│   └── static/
│       ├── css/style.css
│       ├── js/
│       ├── index.html
│       ├── dashboard.html
│       ├── admin.html
│       └── ticket.html

---

## Future Enhancements

- Live GPS-based booking restrictions near railway tracks
- Payment gateway integration using Razorpay
- Mobile application using React Native
