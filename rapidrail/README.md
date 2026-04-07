# RapidRail - Railway Ticketing Management System

## 📋 Project Overview

**RapidRail** is a comprehensive railway ticketing and management platform designed for the Mumbai suburban railway network. This full-stack web application enables users to seamlessly book train tickets, manage their digital wallets, and access e-tickets with QR codes. The system also includes an administrative dashboard for staff management and ticket validation, making it an end-to-end solution for modern railway operations.

The platform integrates a robust backend architecture built with Spring Boot and JPA, coupled with a responsive frontend utilizing HTML5, CSS3, Bootstrap 5, and vanilla JavaScript. It features real-time balance management, dynamic price calculation based on distance, QR code generation for e-tickets, and admin access control.

---

## 🔧 Technology Stack

### Backend
- **Framework**: Spring Boot 3.4.1 (Java 21)
- **Build Tool**: Maven 3.x
- **Database**: MySQL Server
- **ORM**: Spring Data JPA with Hibernate
- **Web Framework**: Spring Web (REST API)
- **QR Code Generation**: ZXing (Zebra Crossing) Library 3.5.1
  - `com.google.zxing:core` - QR code encoding
  - `com.google.zxing:javase` - Java SE utilities for QR generation

### Frontend
- **Markup**: HTML5
- **Styling**: CSS3 with custom gradients and animations
- **Framework**: Bootstrap 5.3.0
- **Font**: Google Fonts (Poppins)
- **Scripting**: Vanilla JavaScript (ES6+)
- **Icons/Assets**: Unicode Emoji, Custom Images

### Database
- **DBMS**: MySQL 8.0+
- **Connection Pool**: Managed by Spring Boot
- **Auto Migration**: Hibernate DDL (update mode)
- **SSL Support**: Optional (currently disabled for development)

---

## 🏗️ Architecture Overview

### System Design Pattern: MVC (Model-View-Controller)
RapidRail follows a three-tier architecture with clear separation of concerns:

```
┌─────────────────────────────────────────────────────────┐
│                    Frontend Layer                        │
│  (HTML5 Pages + CSS + JavaScript)                       │
│  - index.html (Login)                                   │
│  - dashboard.html (Booking & Wallet)                    │
│  - ticket.html (E-Ticket Display)                       │
│  - admin.html (Admin Panel)                             │
└────────────────────┬────────────────────────────────────┘
                     │ REST API (JSON)
┌────────────────────▼────────────────────────────────────┐
│                   Backend Layer (Spring Boot)            │
│  ┌──────────────────────────────────────────────────┐   │
│  │  Controllers (REST Endpoints)                    │   │
│  │  - AuthController                               │   │
│  │  - UserController                               │   │
│  │  - TicketController                             │   │
│  │  - StationController                            │   │
│  └──────────────────┬───────────────────────────────┘   │
│  ┌──────────────────▼───────────────────────────────┐   │
│  │  Services (Business Logic)                       │   │
│  │  - AuthService                                  │   │
│  │  - BookingService                               │   │
│  │  - QrService                                    │   │
│  └──────────────────┬───────────────────────────────┘   │
│  ┌──────────────────▼───────────────────────────────┐   │
│  │  Repositories (Data Access - JPA)               │   │
│  │  - UserRepository                               │   │
│  │  - TicketRepository                             │   │
│  │  - StationRepository                            │   │
│  └──────────────────┬───────────────────────────────┘   │
└────────────────────┬────────────────────────────────────┘
                     │ JDBC
┌────────────────────▼────────────────────────────────────┐
│              Database Layer (MySQL)                     │
│  - users table                                          │
│  - stations table                                       │
│  - tickets table                                        │
└─────────────────────────────────────────────────────────┘
```

### Data Flow
1. **User Action**: User interacts with frontend
2. **API Request**: JavaScript makes HTTP request to backend REST API
3. **Processing**: Controller → Service → Repository
4. **Database Query**: JPA/Hibernate generates SQL
5. **Response**: Data returned as JSON to frontend
6. **UI Update**: JavaScript updates DOM with response data

---

## 📁 Project Structure

### Complete Directory Tree
```
rapidrail/
│
├── pom.xml                                    # Maven configuration (Dependencies, Build)
├── mvnw & mvnw.cmd                          # Maven Wrapper (Linux & Windows)
├── README.md                                 # Project documentation
├── HELP.md                                   # Spring Boot reference guide
│
├── src/
│   │
│   ├── main/
│   │   │
│   │   ├── java/com/rapidrail/rapidrail/
│   │   │   │
│   │   │   ├── RapidrailApplication.java     # Spring Boot Application Entry Point
│   │   │   │
│   │   │   ├── controller/
│   │   │   │   ├── AuthController.java       # Authentication Endpoints (Register, Login)
│   │   │   │   ├── UserController.java       # User Management (Balance, Recharge)
│   │   │   │   ├── TicketController.java     # Ticket Operations (Book, Validate, History)
│   │   │   │   └── StationController.java    # Station Management (CRUD)
│   │   │   │
│   │   │   ├── entity/
│   │   │   │   ├── User.java                 # User Entity (JPA)
│   │   │   │   ├── Ticket.java               # Ticket Entity (JPA)
│   │   │   │   └── Station.java              # Station Entity (JPA)
│   │   │   │
│   │   │   ├── repository/
│   │   │   │   ├── UserRepository.java       # User Data Access Layer
│   │   │   │   ├── TicketRepository.java     # Ticket Data Access Layer
│   │   │   │   └── StationRepository.java    # Station Data Access Layer
│   │   │   │
│   │   │   └── service/
│   │   │       ├── AuthService.java          # Authentication Business Logic
│   │   │       ├── BookingService.java       # Ticket Booking & Price Calculation
│   │   │       └── QrService.java            # QR Code Generation
│   │   │
│   │   └── resources/
│   │       ├── application.properties        # Configuration (Database, JPA Settings)
│   │       │
│   │       ├── static/
│   │       │   ├── index.html                # Login & Registration Page
│   │       │   ├── dashboard.html            # Main User Dashboard (Booking & Wallet)
│   │       │   ├── ticket.html               # E-Ticket Display Page
│   │       │   ├── admin.html                # Admin Control Panel
│   │       │   │
│   │       │   ├── css/
│   │       │   │   └── style.css             # Global Styles (Colors, Gradients, Animations)
│   │       │   │
│   │       │   ├── js/
│   │       │   │   ├── auth.js               # Login/Register Logic
│   │       │   │   ├── booking.js            # Ticket Booking & Station Loading
│   │       │   │   └── admin.js              # Admin Panel Functions & PIN Verification
│   │       │   │
│   │       │   └── images/                   # Image Assets (if any)
│   │       │
│   │       └── templates/                    # Thymeleaf Templates (if using)
│   │
│   └── test/
│       └── java/com/rapidrail/rapidrail/
│           └── RapidrailApplicationTests.java # Unit Tests
│
├── target/
│   ├── rapidrail-0.0.1-SNAPSHOT.jar.original # Compiled JAR Package
│   ├── classes/                              # Compiled Java Classes
│   ├── test-classes/                         # Compiled Test Classes
│   └── maven-archiver/                       # Maven Build Metadata
│
└── .mvn/
    └── wrapper/                              # Maven Wrapper Configuration
```

---

## 🗄️ Database Schema

### Entity-Relationship Diagram

```
┌─────────────────────┐
│      USERS          │
├─────────────────────┤
│ ID (PK, AUTO)     │
│ USERNAME (UNIQUE)  │
│ PASSWORD           │
│ BALANCE (₹)        │
└─────────────────────┘
         │
         │ 1:N
         │
         ▼
┌─────────────────────┐
│      TICKETS        │
├─────────────────────┤
│ TICKET_ID (PK)     │
│ USER_ID (FK)       │
│ SOURCE_STATION     │
│ DEST_STATION       │
│ AMOUNT (₹)         │
│ BOOKING_TIME       │
│ IS_ACTIVE          │
└─────────────────────┘
         │
         │ References
         │
         ▼
┌─────────────────────┐
│     STATIONS        │
├─────────────────────┤
│ ID (PK, AUTO)      │
│ NAME (UNIQUE)      │
│ DISTANCE_FROM_KM   │
└─────────────────────┘
```

### Table Specifications

#### **USERS TABLE**
```sql
CREATE TABLE users (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    username VARCHAR(255) NOT NULL UNIQUE,
    password VARCHAR(255) NOT NULL,
    balance DOUBLE NOT NULL
);
```
| Column | Type | Constraints | Purpose |
|--------|------|-------------|---------|
| `id` | BIGINT | PRIMARY KEY, AUTO_INCREMENT | Unique user identifier |
| `username` | VARCHAR(255) | NOT NULL, UNIQUE | Login username |
| `password` | VARCHAR(255) | NOT NULL | Account password (plain text in current version) |
| `balance` | DOUBLE | NOT NULL | Wallet balance in Indian Rupees (₹) |

**Key Features**:
- Each user gets ₹500 sign-up bonus upon registration
- Balance is used for ticket bookings
- Users can recharge their wallet at any time

#### **STATIONS TABLE**
```sql
CREATE TABLE stations (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(255) NOT NULL UNIQUE,
    distance_from_start DOUBLE NOT NULL
);
```
| Column | Type | Constraints | Purpose |
|--------|------|-------------|---------|
| `id` | BIGINT | PRIMARY KEY, AUTO_INCREMENT | Unique station identifier |
| `name` | VARCHAR(255) | NOT NULL, UNIQUE | Station name (e.g., "Churchgate", "VT") |
| `distance_from_start` | DOUBLE | NOT NULL | Distance in KM from starting point (Churchgate) |

**Key Features**:
- Supports Mumbai suburban railway network
- Distance data is used for dynamic fare calculation
- Stations are shared across all users

#### **TICKETS TABLE**
```sql
CREATE TABLE tickets (
    ticket_id VARCHAR(255) PRIMARY KEY,
    user_id BIGINT NOT NULL,
    source_station VARCHAR(255) NOT NULL,
    destination_station VARCHAR(255) NOT NULL,
    amount DOUBLE NOT NULL,
    booking_time DATETIME NOT NULL,
    is_active BOOLEAN NOT NULL
);
```
| Column | Type | Constraints | Purpose |
|--------|------|-------------|---------|
| `ticket_id` | VARCHAR(255) | PRIMARY KEY | UUID generated by backend (manually set) |
| `user_id` | BIGINT | NOT NULL | Foreign key referencing users.id |
| `source_station` | VARCHAR(255) | NOT NULL | Starting station name |
| `destination_station` | VARCHAR(255) | NOT NULL | Ending station name |
| `amount` | DOUBLE | NOT NULL | Ticket fare (₹) charged to user |
| `booking_time` | DATETIME | NOT NULL | Timestamp of booking |
| `is_active` | BOOLEAN | NOT NULL | Active status (used for ticket validation) |

**Key Features**:
- Each ticket has a unique UUID as primary key
- Stores both sender and destination information
- Transaction timestamp for audit trail
- Active flag for TTE validation

---

## 🔌 REST API Endpoints

### Base URL
```
http://localhost:8080
```

### 1. Authentication Endpoints (`/api/auth`)

#### **Register User**
```http
POST /api/auth/register
Content-Type: application/json

{
    "username": "john_doe",
    "password": "securepass123"
}
```
**Response** (201 Created):
```json
{
    "id": 1,
    "username": "john_doe",
    "password": "securepass123",
    "balance": 500.0
}
```
**Features**:
- Creates new user with ₹500 initial balance
- Username must be unique
- Returns error if user already exists

#### **Login User**
```http
POST /api/auth/login
Content-Type: application/json

{
    "username": "john_doe",
    "password": "securepass123"
}
```
**Response** (200 OK):
```json
{
    "id": 1,
    "username": "john_doe",
    "password": "securepass123",
    "balance": 450.0
}
```
**Response** (401 Unauthorized):
```
Invalid Username or Password
```
**Features**:
- Validates credentials against database
- Returns complete user info including current balance
- Used by frontend to populate localStorage

---

### 2. User Management Endpoints (`/api/users`)

#### **Get User Details**
```http
GET /api/users/{id}
```
**Response** (200 OK):
```json
{
    "id": 1,
    "username": "john_doe",
    "password": "securepass123",
    "balance": 450.0
}
```
**Response** (404 Not Found):
```
(Empty)
```
**Use Case**: Fetch real-time balance for wallet display

#### **Recharge Wallet**
```http
POST /api/users/{id}/recharge
Content-Type: application/json

{
    "amount": 500.0
}
```
**Response** (200 OK):
```json
{
    "id": 1,
    "username": "john_doe",
    "password": "securepass123",
    "balance": 950.0
}
```
**Error Response** (400 Bad Request):
```
Invalid amount
```
**Validation**:
- Amount must be > 0
- User must exist (404 if not)
- Returns updated user object

---

### 3. Station Endpoints (`/api/stations`)

#### **Get All Stations**
```http
GET /api/stations
```
**Response** (200 OK):
```json
[
    {
        "id": 1,
        "name": "Churchgate",
        "distanceFromStart": 0.0
    },
    {
        "id": 2,
        "name": "Hubballi Junction",
        "distanceFromStart": 25.5
    },
    {
        "id": 3,
        "name": "VT (Chhatrapati Shivaji)",
        "distanceFromStart": 3.0
    }
]
```
**Use Case**: 
- Frontend loads all stations to populate dropdown menus
- Called on dashboard load to update booking form
- Used to calculate ticket prices

#### **Add New Station (Admin)**
```http
POST /api/stations
Content-Type: application/json

{
    "name": "Dadar",
    "distanceFromStart": 4.5
}
```
**Response** (200 OK):
```json
{
    "id": 4,
    "name": "Dadar",
    "distanceFromStart": 4.5
}
```
**Access**: Admin only via admin.html

---

### 4. Ticket Endpoints (`/api/tickets`)

#### **Book a Ticket**
```http
POST /api/tickets/book
Content-Type: application/json

{
    "userId": 1,
    "sourceId": 1,
    "destId": 3
}
```
**Response** (200 OK):
```json
{
    "ticket": {
        "ticketId": "a1b2c3d4-e5f6-4g7h-8i9j-0k1l2m3n4o5p",
        "userId": 1,
        "sourceStation": "Churchgate",
        "destinationStation": "VT",
        "amount": 15.0,
        "bookingTime": "2026-04-07T14:30:45.123",
        "active": true
    },
    "qrCode": "iVBORw0KGgoAAAANSUhEUgAAADIAAAAyCAIAAACRXR..."
}
```
**Error Response** (400 Bad Request):
```
- "Missing userId, sourceId, or destId"
- "User not found"
- "Source invalid"
- "Destination invalid"
- "Insufficient Balance! Recharge your wallet."
```

**Calculation Logic**:
```
Distance (km) = |sourceDistance - destDistance|
Fare (₹) = max(5.0, Distance × ₹5/km)
```

**Process**:
1. Validates all inputs exist
2. Fetches user, source station, destination station
3. Calculates distance between stations
4. Calculates fare (minimum ₹5)
5. Checks user balance
6. Deducts amount from wallet
7. Generates unique ticket ID (UUID)
8. Creates QR code (base64 encoded PNG)
9. Saves ticket to database
10. Returns ticket + QR code

#### **Validate Ticket (TTE)**
```http
GET /api/tickets/validate/{ticketId}
```
**Response** (200 OK):
```json
{
    "ticketId": "a1b2c3d4-e5f6-4g7h-8i9j-0k1l2m3n4o5p",
    "userId": 1,
    "sourceStation": "Churchgate",
    "destinationStation": "VT",
    "amount": 15.0,
    "bookingTime": "2026-04-07T14:30:45.123",
    "active": true
}
```
**Response** (404 Not Found):
```
Invalid Ticket ID
```
**Use Case**: Train staff can scan QR codes and validate tickets in real-time

#### **Get User Booking History**
```http
GET /api/tickets/user/{userId}
```
**Response** (200 OK):
```json
[
    {
        "ticketId": "a1b2c3d4-e5f6-4g7h-8i9j-0k1l2m3n4o5p",
        "userId": 1,
        "sourceStation": "Churchgate",
        "destinationStation": "VT",
        "amount": 15.0,
        "bookingTime": "2026-04-07T14:30:45",
        "active": true
    },
    {
        "ticketId": "b2c3d4e5-f6g7-4h8i-9j0k-1l2m3n4o5p6q",
        "userId": 1,
        "sourceStation": "Churchgate",
        "destinationStation": "Dadar",
        "amount": 22.50,
        "bookingTime": "2026-04-07T15:45:30",
        "active": true
    }
]
```
**Use Case**: Users view their complete booking history on dashboard

#### **Get QR Code for Ticket**
```http
GET /api/tickets/qr/{ticketId}
```
**Response** (200 OK):
```json
{
    "qrCode": "iVBORw0KGgoAAAANSUhEUgAAADIAAAAyCAIAAACRXR..."
}
```
**Response** (400 Bad Request):
```
Error generating QR
```
**Use Case**: Regenerate QR code if needed (e.g., if image fails to load)

---

## 🚀 Key Features

### 1. **User Authentication & Authorization**
- User registration with email/username validation
- Secure login with username/password credentials
- Session management via localStorage
- Role-based access (User vs Admin)

### 2. **Digital Wallet System**
- Initial ₹500 sign-up bonus for new users
- Real-time balance display
- Wallet recharge functionality
- Transaction logging (via booking records)
- Balance validation before ticket purchase

### 3. **Intelligent Ticket Booking**
- **Dynamic Fare Calculation**: Based on actual distance between stations
  - Formula: `₹5/km` with minimum fare of `₹5`
  - Example: 10 km journey = ₹50
- **Real-time Validation**: Checks availability, user balance, station existence
- **Atomic Transactions**: Balance deduction synchronized with ticket creation
- Same-station booking prevention

### 4. **QR Code E-Tickets**
- **Automatic Generation**: QR code created for every ticket
- **Data Encoding**: Encodes ticket ID in QR format
- **Base64 Encoding**: Embedded directly in HTML img tags
- **Regeneration**: Can request QR code for existing tickets
- **Scanning**: Compatible with standard QR code readers/mobile apps

### 5. **Admin Dashboard**
- **PIN-Protected Access**: Security overlay with PIN authentication
- **Station Management**: Add/edit stations (distance and name)
- **Ticket Validation**: Scan and verify tickets (TTE functionality)
- **User Management**: View user details and booking history
- **Real-time Updates**: Live data display

### 6. **Responsive Design**
- **Bootstrap 5**: Mobile-first CSS framework
- **Adaptive Layout**: Works on desktop, tablet, mobile
- **Touch-Friendly**: Large buttons and inputs
- **Glass Morphism Effects**: Modern UI with gradients and shadows

### 7. **Booking History**
- Complete record of all user transactions
- Sortable by date
- Includes fare, stations, timestamp
- Accessible from user dashboard

---

## 🎨 Frontend Pages

### Page 1: **index.html** - Login & Registration
**Location**: `src/main/resources/static/index.html`

**Purpose**: Entry point for all users

**Sections**:
- Login Form
  - Username input
  - Password input
  - Login button
  - Error messages
- Registration Form
  - Username input
  - Password input
  - Confirm password
  - Register button
  - Success/error alerts
- Switch between forms (tabs or toggle)

**Styling**:
- Full-viewport background with gradient
- Centered card layout
- Bootstrap form controls
- Custom CSS animations

**JavaScript** (`js/auth.js`):
- Form validation
- API calls to `/api/auth/register` and `/api/auth/login`
- localStorage persistence (userId, username)
- Redirect to dashboard on success

**Staff Access**:
- Admin badge in bottom-right corner
- Links to admin.html

---

### Page 2: **dashboard.html** - User Dashboard & Booking
**Location**: `src/main/resources/static/dashboard.html`

**Purpose**: Main user interface for booking and wallet management

**Components**:

1. **Navigation Bar**
   - RapidRail branding (logo + text)
   - Welcome message (dynamic username)
   - Logout button

2. **Wallet Card**
   - Gradient background (blue theme)
   - Real balance display (fetched from DB)
   - Add Money button (triggers recharge modal/prompt)
   - Last updated information

3. **Booking Panel**
   - Source Station dropdown (populated from API)
   - Destination Station dropdown (populated from API)
   - Book Ticket button
   - Form validation

4. **Ticket Result Section**
   - Displays after successful booking
   - Shows ticket details:
     - Ticket ID
     - Source/Destination
     - Amount charged
     - Booking timestamp
   - Large QR code image (150x150px)
   - Download/Print ticket button

5. **Booking History Section**
   - Table of all past tickets
   - Columns: Date, From, To, Amount, Status
   - Viewable QR codes
   - Sorting options

**Features**:
- Auto-load user balance on page load
- Fetch all stations
- Real-time balance update after booking/recharge
- Form validation (same station check)
- Error handling with user-friendly messages

**JavaScript** (`js/booking.js`):
- Session validation (redirect if not logged in)
- `updateBalance()` - Fetch and display wallet
- `rechargeWallet()` - Prompt for amount, call API
- `loadStations()` - Populate dropdowns
- Booking form submission handler
- QR code display handling

---

### Page 3: **ticket.html** - E-Ticket Display
**Location**: `src/main/resources/static/ticket.html`

**Purpose**: Printable/shareable e-ticket view

**Design**: Mimics physical train ticket
- Perforated edges (CSS background pattern)
- Header with railway branding
- Main sections:
  - Route information (From → To)
  - Passenger details (Name, ID)
  - Fare information
  - Booking timestamp
  - Large QR code
- Print-friendly styling

**Features**:
- Print to PDF functionality (browser native)
- Share on social media (metadata)
- QR code scannable by TTEs

---

### Page 4: **admin.html** - Admin Control Panel
**Location**: `src/main/resources/static/admin.html`

**Purpose**: Administrative management interface

**Access Control**:
- PIN-protected security overlay
- Input field for admin PIN
- Error message on wrong PIN
- Return to home link

**Admin Dashboard (post-login)**:

1. **Sidebar Navigation**
   - Dashboard
   - Manage Stations
   - Validate Tickets
   - User Management
   - System Settings
   - Logout

2. **Manage Stations Section**
   - Form to add new station
   - Station name input
   - Distance from Churchgate
   - Add button
   - List all existing stations
   - Edit/Delete options

3. **Ticket Validation Section**
   - Search bar for ticket ID
   - Input for ticket ID (or QR scan)
   - Display validated ticket details:
     - User info
     - Route
     - Amount
     - Status
   - Approve/Reject functionality

4. **User Management Section**
   - View all users
   - Search by username/ID
   - Display user details:
     - Username
     - Account balance
     - Total tickets booked
     - Last booking date
   - Quick actions (reset balance, deactivate)

5. **System Statistics**
   - Total users
   - Total tickets issued
   - Total revenue (₹)
   - Active sessions
   - Daily/weekly/monthly charts

**Security**:
- PIN verification on load
- Blurred content until PIN entered
- Session timeout

**JavaScript** (`js/admin.js`):
- `checkPin()` - Validates PIN against hardcoded/backend value
- `addStation()` - POST request to `/api/stations`
- `validateTicket()` - GET request to `/api/tickets/validate/{id}`
- `searchUser()` - Query user endpoint
- Chart rendering (if charting library included)

---

### Styling: **css/style.css**
**Location**: `src/main/resources/static/css/style.css`

**Global Styles**:
```css
/* Color Scheme */
--primary-color: #0d6efd (Blue)
--secondary-color: #6c757d (Gray)
--success-color: #198754 (Green)
--danger-color: #dc3545 (Red)
--primary-gradient: linear-gradient(135deg, #0d6efd, #0a58ca)

/* Fonts */
--font-primary: 'Poppins', sans-serif
--font-size-base: 16px

/* Spacing */
--spacing-unit: 8px
```

**Component Styles**:
- Custom button styles (rounded, gradient backgrounds)
- Card layouts (shadow, border-radius)
- Form inputs (focus states, validation)
- Navigation bar (sticky positioning)
- Modals/overlays
- Responsive grid
- Animations (fade-in, slide-in, hover effects)

---

## 🔧 Setup & Installation

### Prerequisites
- **Java 21** or higher
- **Maven 3.x**
- **MySQL Server 8.0+**
- **Git** (optional, for version control)
- **Web Browser** (Chrome, Firefox, Safari, Edge)

### Step 1: Clone/Download Project
```bash
# Clone from repository (if available)
git clone https://github.com/your-repo/rapidrail.git
cd rapidrail

# OR extract from ZIP file
```

### Step 2: Configure Database

**Create MySQL Database**:
```bash
# Open MySQL command line
mysql -u root -p

# Create database
CREATE DATABASE rapidrail;

# Create user (optional, for security)
CREATE USER 'rapidrail_user'@'localhost' IDENTIFIED BY 'strong_password_123';
GRANT ALL PRIVILEGES ON rapidrail.* TO 'rapidrail_user'@'localhost';
FLUSH PRIVILEGES;
```

### Step 3: Update Database Configuration

Edit `src/main/resources/application.properties`:

```properties
# Database Connection
spring.datasource.url=jdbc:mysql://localhost:3306/rapidrail?useSSL=false&allowPublicKeyRetrieval=true
spring.datasource.username=root              # Change if using local DB user
spring.datasource.password=_deep0618         # Your MySQL password

# JPA/Hibernate
spring.jpa.hibernate.ddl-auto=update
spring.jpa.show-sql=true
spring.jpa.properties.hibernate.dialect=org.hibernate.dialect.MySQLDialect
```

**Important**: Keep credentials secure. Consider using environment variables for production.

### Step 4: Build Project

```bash
# Using Maven Wrapper (no Maven installation needed)
./mvnw clean compile        # Linux/Mac
mvnw.cmd clean compile      # Windows

# OR using installed Maven
mvn clean compile
```

### Step 5: Run Application

```bash
# Using Maven
./mvnw spring-boot:run      # Linux/Mac
mvnw.cmd spring-boot:run    # Windows

# OR build JAR and run
./mvnw clean package
java -jar target/rapidrail-0.0.1-SNAPSHOT.jar
```

**Expected Output**:
```
  .   ____          _            __ _ _
 /\\ / ___'_ __ _ _(_)_ __  __ _ \ \ \ \
( ( )\___ | '_ | '_| | '_ \/ _` | \ \ \ \
 \\/  ___)| |_)| | | | | || (_| |  ) ) ) )
  '  |____| .__|_| |_|_| |_|\__, | / / / /
 =========|_|==============|___/=/_/_/_/
 :: Spring Boot ::               (v3.4.1)

2026-04-07T14:00:00.000+05:30 INFO ... RapidrailApplication : Starting RapidrailApplication
2026-04-07T14:00:02.000+05:30 INFO ... RapidrailApplication : Started RapidrailApplication in 2.345 seconds
```

### Step 6: Access Application

Open browser and navigate to:
```
http://localhost:8080
```

**Pages**:
- Login: `http://localhost:8080/index.html`
- Dashboard: `http://localhost:8080/dashboard.html`
- Ticket: `http://localhost:8080/ticket.html`
- Admin: `http://localhost:8080/admin.html`

---

## 📖 Usage Guide

### For Regular Users

#### 1. Create Account
1. Navigate to `http://localhost:8080`
2. Click "Register" tab
3. Enter username and password
4. Click "Register"
5. Redirected to dashboard with ₹500 credit

#### 2. Book a Ticket
1. Select Source Station from dropdown
2. Select Destination Station
3. Confirm same station not selected
4. Click "Book Ticket"
5. System calculates fare and deducts from wallet
6. Receive ticket with QR code

#### 3. Add Money to Wallet
1. Click "+ Add Money" button on wallet card
2. Enter amount (₹)
3. Confirm
4. Balance updates automatically

#### 4. View Booking History
1. Scroll to "My Bookings" section
2. View all past tickets with details
3. Click ticket to view/download QR code

#### 5. Print E-Ticket
1. Complete booking or select from history
2. Click "Print Ticket" button
3. Browser print dialog opens
4. Select printer or "Print to PDF"
5. QR code included in printout

### For Administrators

#### 1. Access Admin Panel
1. Navigate to `http://localhost:8080/admin.html`
2. Security overlay appears
3. Enter PIN (default: check admin.js or backend)
4. Click "Unlock System"

#### 2. Add New Station
1. Go to "Manage Stations" section
2. Enter station name (e.g., "Dadar")
3. Enter distance from Churchgate (km)
4. Click "Add Station"
5. Station appears in all user dropdowns

#### 3. Validate Tickets
1. Go to "Validate Tickets" section
2. Scan QR code or manually enter Ticket ID
3. System displays ticket details
4. Verify passenger and route
5. Approve or flag invalid tickets

#### 4. View User Statistics
1. Go to "User Management"
2. View list of all registered users
3. Check username, balance, booking count
4. Search specific users
5. View user booking history

#### 5. Monitor System
1. Dashboard shows real-time stats
2. Total users, tickets issued, revenue
3. Recent bookings and activities
4. System health indicators

---

## 📊 Sample Data Initialization

To populate the database with initial stations, execute this SQL:

```sql
INSERT INTO stations (name, distance_from_start) VALUES
('Churchgate', 0.0),
('VT (Chhatrapati Shivaji)', 3.0),
('Dadar', 4.5),
('Grant Road', 5.2),
('Bombay Central', 2.1),
('Marine Lines', 1.5),
('Charni Road', 6.0),
('Lower Parel', 7.5),
('Prabhadevi', 8.0),
('Mahim Junction', 10.0),
('Bandra', 12.5),
('Worli', 11.0);
```

**Sample User (for testing)**:
```sql
INSERT INTO users (username, password, balance) VALUES
('testuser', 'password123', 1000.0),
('admin', 'admin123', 5000.0);
```

---

## 🔐 Security Considerations

### Current Implementation
- **Authentication**: Username/Password (plain text)
- **Session**: Browser localStorage (client-side)
- **Admin Access**: PIN-based (hardcoded)

### Security Best Practices (for production)
1. **Password Encryption**
   - Use BCrypt or Argon2
   - Hash passwords before storing
   - Never store plain text passwords

2. **HTTPS/SSL**
   - Enable `useSSL=true` in database connection
   - Use HTTPS for all frontend connections
   - Implement HSTS headers

3. **Authentication & Authorization**
   - Implement JWT (JSON Web Tokens)
   - Add Spring Security for role-based access
   - Session timeout after inactivity

4. **API Security**
   - CORS configuration
   - Rate limiting
   - Input validation and sanitization
   - SQL injection prevention (already handled by JPA)

5. **Admin Access**
   - Move PIN to environment variables
   - Implement 2FA (Two-Factor Authentication)
   - Audit logging for admin actions

6. **Data Protection**
   - Encrypt sensitive data at rest
   - Use connection pooling
   - Implement data backup strategy

---

## 🧪 Testing

### Unit Tests Location
```
src/test/java/com/rapidrail/rapidrail/RapidrailApplicationTests.java
```

### Running Tests
```bash
# Run all tests
./mvnw test

# Run specific test class
./mvnw test -Dtest=RapidrailApplicationTests

# Generate coverage report
./mvnw clean test jacoco:report
```

### Test Scenarios
- User registration with duplicate username
- Login with invalid credentials
- Ticket booking with insufficient balance
- Ticket booking with same source/destination
- QR code generation
- Station distance calculation
- Admin PIN validation

---

## 🚨 Common Issues & Troubleshooting

### Issue 1: "MySQL Connection Refused"
**Cause**: MySQL server not running or wrong credentials

**Solution**:
```bash
# Start MySQL (Windows)
net start MySQL80

# OR Linux/Mac
sudo service mysql start

# Verify credentials in application.properties
```

### Issue 2: "No such table: users"
**Cause**: Database auto-migration failed

**Solution**:
```bash
# Ensure Hibernate DDL is set to 'update'
spring.jpa.hibernate.ddl-auto=update

# Restart application
# Tables will be created automatically
```

### Issue 3: "Access denied for user 'root'@'localhost'"
**Cause**: Wrong MySQL password

**Solution**:
```bash
# Test MySQL connection
mysql -u root -p

# Update application.properties with correct password
```

### Issue 4: "Port 8080 already in use"
**Cause**: Another application using port 8080

**Solution**:
```bash
# Change port in application.properties
server.port=8081

# OR kill process using port 8080
# Windows
netstat -ano | findstr :8080
taskkill /PID <PID> /F

# Linux/Mac
lsof -ti:8080 | xargs kill -9
```

### Issue 5: "QR code not displaying"
**Cause**: ZXing library not properly loaded

**Solution**:
```bash
# Ensure dependencies are downloaded
./mvnw dependency:resolve

# Clear Maven cache
rm -rf ~/.m2/repository/com/google/zxing

# Re-run application
```

### Issue 6: "CORS error when booking"
**Cause**: Frontend and backend on different ports/domains

**Solution**:
- Ensure both are on localhost:8080
- Add CORS configuration to backend if needed

---

## 📈 Performance Optimization

### Database Optimization
- Add indexes on frequently queried columns (username, userId)
- Implement pagination for large result sets
- Use database connection pooling (HikariCP - default in Spring Boot)

### Backend Optimization
- Implement caching for station list
- Use DTOs to minimize data transfer
- Optimize JPA queries with proper joins

### Frontend Optimization
- Cache API responses locally
- Lazy load images
- Minify CSS/JavaScript for production
- Use CDN for libraries (Bootstrap, Poppins font)

---

## 🔄 Deployment

### Local Development
```bash
./mvnw spring-boot:run
```

### Production Deployment

#### Option 1: JAR File
```bash
# Build JAR
./mvnw clean package

# Deploy
java -Dspring.profiles.active=prod \
     -Dspring.datasource.url=mysql://prod-db-host:3306/rapidrail \
     -Dspring.datasource.username=db_user \
     -Dspring.datasource.password=secure_password \
     -jar target/rapidrail-0.0.1-SNAPSHOT.jar
```

#### Option 2: Docker
```dockerfile
FROM openjdk:21
COPY target/rapidrail-0.0.1-SNAPSHOT.jar app.jar
ENTRYPOINT ["java","-jar","/app.jar"]
```

```bash
docker build -t rapidrail:latest .
docker run -p 8080:8080 \
           -e SPRING_DATASOURCE_URL=jdbc:mysql://db-host:3306/rapidrail \
           -e SPRING_DATASOURCE_USERNAME=db_user \
           -e SPRING_DATASOURCE_PASSWORD=db_password \
           rapidrail:latest
```

#### Option 3: Cloud Deployment (AWS, GCP, Azure)
- Use managed database services (AWS RDS, Cloud SQL)
- Deploy JAR on compute instances (EC2, Compute Engine)
- Enable auto-scaling for high traffic
- Use CDN for static assets

---

## 📋 Project Timeline & Future Enhancements

### Current Version (v0.0.1)
- ✅ User authentication (register/login)
- ✅ Ticket booking with distance-based pricing
- ✅ Digital wallet system
- ✅ QR code generation
- ✅ Admin dashboard
- ✅ Ticket validation

### Planned Features (Future Versions)

**v1.0** (MVP Release)
- [ ] Password encryption (BCrypt)
- [ ] JWT authentication
- [ ] Email verification
- [ ] Email notifications
- [ ] Ticket cancellation with refunds
- [ ] Trip history export (PDF)

**v2.0** (Enhanced Features)
- [ ] Real payment gateway integration (Razorpay, PayPal)
- [ ] Round-trip bookings
- [ ] Group/bulk bookings
- [ ] Monthly passes
- [ ] Seat selection
- [ ] Real-time train tracking

**v3.0** (Advanced Features)
- [ ] Mobile app (iOS/Android)
- [ ] Multi-language support
- [ ] Loyalty points system
- [ ] Integration with Mumbai Railway official API
- [ ] Push notifications
- [ ] AR QR code scanning

**v4.0** (Business Intelligence)
- [ ] Analytics dashboard
- [ ] Revenue reports
- [ ] User behavior analysis
- [ ] Predictive demand modeling
- [ ] Dynamic pricing

---

## 📞 Support & Documentation

### API Documentation
- Swagger/OpenAPI (future version)
- PostMan Collection: [Link to be added]

### Developer Resources
- Spring Boot Documentation: https://spring.io/projects/spring-boot
- Spring Data JPA: https://spring.io/projects/spring-data-jpa
- MySQL Documentation: https://dev.mysql.com/doc/
- ZXing Library: https://github.com/zxing/zxing
- Bootstrap 5: https://getbootstrap.com/

### Contact
- Email: support@rapidrail.com
- GitHub Issues: [Link to repository]
- Discord: [Link to community]

---

## 📄 License

This project is licensed under the MIT License. See LICENSE file for details.

---

## 👥 Contributors

- **Project Lead**: [Developer Name]
- **Backend**: Java/Spring Boot development
- **Frontend**: HTML/CSS/JavaScript
- **Database**: MySQL architecture
- **Testing**: QA and bug reporting

---

## 🎯 Project Status

**Current Status**: Active Development

**Version**: 0.0.1-SNAPSHOT

**Last Updated**: April 7, 2026

**Maintenance**: Actively maintained

---

## 📝 Notes

### Development Tips
- Use Postman to test API endpoints
- Enable SQL logging to debug queries: `spring.jpa.show-sql=true`
- Check browser console for JavaScript errors (F12)
- Monitor network tab for API calls

### Performance Tips
- Station list rarely changes - cache it
- User balance changes often - fetch fresh from DB
- QR codes are stateless - can be regenerated anytime

---

**Made with ❤️ for Indian Railways**

RapidRail - The future of railway ticketing is here! 🚆
