# 🔧 Car Rental Management System - QUICK REFERENCE

## File Structure Created

```
Car Rental Management/
│
├── 📄 README.md                          (Main documentation)
├── 📄 SETUP_GUIDE.md                     (Detailed setup instructions)
├── 📄 QUICK_REFERENCE.md                 (This file)
│
├── database/
│   └── schema.sql                        (MySQL database schema with sample data)
│
├── backend/
│   ├── server.js                         (Express server - Main entry point)
│   ├── config.js                         (MySQL database configuration)
│   ├── package.json                      (Node.js dependencies)
│   ├── .gitignore                        (Git ignore rules)
│   │
│   └── routes/
│       ├── customers.js                  (Customer CRUD operations)
│       ├── cars.js                       (Car CRUD operations)
│       ├── reservations.js               (Reservation CRUD + JOINs)
│       ├── payments.js                   (Payment CRUD + JOINs)
│       └── invoices.js                   (Invoice CRUD + JOINs)
│
└── frontend/
    ├── index.html                        (Main HTML page)
    ├── styles.css                        (Styling - Car mechanic theme)
    └── app.js                            (JavaScript - API calls & DOM)
```

---

## Quick Commands

### Setup (First Time Only)
```bash
# 1. Create database
mysql -u root -p < C:\Users\mento\OneDrive\Desktop\Car Rental Management\database\schema.sql

# 2. Install backend dependencies
cd C:\Users\mento\OneDrive\Desktop\Car Rental Management\backend
npm install

# 3. Start backend server
npm start
```

### Daily Usage
```bash
# Terminal 1: Start backend server
cd C:\Users\mento\OneDrive\Desktop\Car Rental Management\backend
npm start

# Terminal 2: Open in browser
# http://localhost:5000
```

### Development Mode with Auto-Reload
```bash
# Install nodemon globally (one time)
npm install -g nodemon

# Run with auto-reload
npm run dev
```

---

## Database Operations

### Connect to Database
```bash
mysql -u root -p car_rental_db
```

### View All Data
```sql
-- Customers
SELECT * FROM customer;

-- Cars
SELECT * FROM car;

-- Reservations with details
SELECT r.Reservation_ID, c.Name, car.Model, r.Start_Date, r.End_Date 
FROM reservation r 
JOIN customer c ON r.Customer_ID = c.Customer_ID 
JOIN car ON r.Car_ID = car.Car_ID;

-- Payments with customer info
SELECT p.Payment_ID, c.Name, p.Amount, p.Payment_Date 
FROM payment p 
JOIN reservation r ON p.Reservation_ID = r.Reservation_ID 
JOIN customer c ON r.Customer_ID = c.Customer_ID;

-- Invoices
SELECT * FROM invoice;
```

### Reset Database
```bash
# Drop and recreate all tables
mysql -u root -p < C:\Users\mento\OneDrive\Desktop\Car Rental Management\database\schema.sql
```

---

## API Endpoints Reference

| Method | Endpoint | Purpose |
|--------|----------|---------|
| GET | `/api/customers` | List all customers |
| POST | `/api/customers` | Add new customer |
| DELETE | `/api/customers/:id` | Delete customer |
| GET | `/api/cars` | List all cars |
| POST | `/api/cars` | Add new car |
| DELETE | `/api/cars/:id` | Delete car |
| GET | `/api/reservations` | List reservations (with JOIN) |
| POST | `/api/reservations` | Create reservation |
| DELETE | `/api/reservations/:id` | Delete reservation |
| GET | `/api/payments` | List payments (with JOIN) |
| POST | `/api/payments` | Record payment |
| DELETE | `/api/payments/:id` | Delete payment |
| GET | `/api/invoices` | List invoices (with JOIN) |
| POST | `/api/invoices` | Generate invoice |
| DELETE | `/api/invoices/:id` | Delete invoice |

---

## Frontend Components

### Tab Navigation
- **Customers** - Manage customer profiles
- **Fleet** - Manage car inventory
- **Reservations** - Create and view bookings
- **Payments** - Record payment transactions
- **Invoices** - Generate and view invoices

### Forms Available
1. **Customer Form** - Add new customers
2. **Car Form** - Add vehicles to fleet
3. **Reservation Form** - Book cars for customers
4. **Payment Form** - Record payments
5. **Invoice Form** - Generate invoices

### Features
- Real-time server status indicator
- Automatic data refresh in tables
- Form validation (client & server)
- Success/error notifications
- Responsive design (mobile-friendly)
- Currency formatting
- Date formatting
- Automatic cost calculations

---

## Configuration Files

### backend/config.js
```javascript
// Customize your MySQL connection:
const pool = mysql.createPool({
    host: 'localhost',        // MySQL host
    user: 'root',             // MySQL username
    password: '',             // MySQL password
    database: 'car_rental_db',// Database name
    waitForConnections: true,
    connectionLimit: 10,
    queueLimit: 0
});
```

### backend/package.json
Dependencies:
- **express**: Web framework
- **mysql2**: Database driver
- **cors**: Cross-origin support
- **dotenv**: Environment variables
- **nodemon**: Auto-reload (dev)

---

## Frontend API Integration

### Example API Call
```javascript
// GET request
const response = await fetch('http://localhost:5000/api/customers');
const data = await response.json();

// POST request
const response = await fetch('http://localhost:5000/api/customers', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ Name, Email, Phone, Address })
});
```

### Data Flow
1. User fills form (index.html)
2. JavaScript captures input (app.js)
3. API call to backend (node.js)
4. Database query (MySQL)
5. Response returned to frontend
6. Table updates automatically

---

## Testing Checklist

- [ ] Backend server starts successfully
- [ ] Frontend loads at http://localhost:5000
- [ ] "Server Connected" shows in header
- [ ] Can add a customer
- [ ] Can add a car
- [ ] Can create a reservation
- [ ] Can record a payment
- [ ] Can generate an invoice
- [ ] Tables show data with joined information
- [ ] Delete operations work
- [ ] Form validation works

---

## Common Tasks

### Add Sample Data Without Running Schema
```sql
INSERT INTO customer (Name, Email, Phone, Address) VALUES 
('Jane Smith', 'jane@example.com', '555-9999', '789 Oak St');

INSERT INTO car (Model, Make, Year, Daily_Rate, Availability) VALUES 
('3 Series', 'BMW', 2023, 85.00, TRUE);
```

### Check Database Size
```sql
SELECT table_name, 
ROUND(((data_length + index_length) / 1024 / 1024), 2) MB 
FROM information_schema.tables 
WHERE table_schema = 'car_rental_db';
```

### Export Database
```bash
mysqldump -u root -p car_rental_db > C:\Users\mento\backup.sql
```

### Import Database
```bash
mysql -u root -p car_rental_db < C:\Users\mento\backup.sql
```

---

## Performance Tips

1. **Database Indexes**: Already included in schema
2. **Connection Pooling**: Configured in config.js
3. **Caching**: Consider adding Redis in future
4. **Pagination**: Could be added to large tables
5. **Query Optimization**: Use JOINs (already implemented)

---

## Security Notes

### Current Implementation (Production-Ready)
- ✅ Prepared statements (parameterized queries)
- ✅ Foreign key constraints
- ✅ Input validation
- ✅ Error handling

### Future Enhancements
- [ ] User authentication (login/password)
- [ ] Role-based access control
- [ ] SSL/HTTPS
- [ ] Rate limiting
- [ ] Input sanitization (additional)
- [ ] Audit logging

---

## Debugging Tips

### Check Server Logs
- Terminal output shows all requests/errors
- Look for SQL errors
- Check for connection issues

### Browser Console
- Press F12 → Console tab
- Shows JavaScript errors
- View API responses

### Network Tab
- Press F12 → Network tab
- See all API calls
- Check request/response headers and bodies

### MySQL Logs
```bash
# On Windows, logs are in MySQL installation directory
# Usually: C:\ProgramData\MySQL\MySQL Server 8.0\Data\
```

---

## Useful MySQL Queries

```sql
-- Count total records
SELECT 'customers' as table_name, COUNT(*) as count FROM customer
UNION
SELECT 'cars', COUNT(*) FROM car
UNION
SELECT 'reservations', COUNT(*) FROM reservation
UNION
SELECT 'payments', COUNT(*) FROM payment
UNION
SELECT 'invoices', COUNT(*) FROM invoice;

-- Find reservations by customer
SELECT * FROM reservation WHERE Customer_ID = 1;

-- Get revenue by month
SELECT MONTH(Payment_Date) as month, SUM(Amount) as revenue 
FROM payment GROUP BY MONTH(Payment_Date);

-- Check car utilization
SELECT car.Model, COUNT(r.Reservation_ID) as reservations_count
FROM car 
LEFT JOIN reservation r ON car.Car_ID = r.Car_ID 
GROUP BY car.Car_ID;
```

---

## Keyboard Shortcuts

- **F5** - Refresh page
- **F12** - Open developer tools
- **Ctrl + Shift + I** - Inspector
- **Ctrl + Shift + C** - Element picker
- **Ctrl + Shift + J** - Console
- **Ctrl + Shift + K** - Network tab

---

**🎯 Happy coding! Use this reference whenever you need quick info about the system.**
