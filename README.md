# 🔧 Car Rental Management System

A complete full-stack web application for managing car rental operations with customers, inventory, reservations, payments, and invoices.

## 📋 Project Structure

```
Car Rental Management/
├── backend/                    # Node.js + Express Server
│   ├── routes/
│   │   ├── customers.js       # Customer API endpoints
│   │   ├── cars.js            # Car inventory API endpoints
│   │   ├── reservations.js    # Reservation API endpoints
│   │   ├── payments.js        # Payment API endpoints
│   │   └── invoices.js        # Invoice API endpoints
│   ├── config.js              # Database configuration
│   ├── server.js              # Express server setup
│   ├── package.json           # Dependencies
│   └── node_modules/          # (Created after npm install)
│
├── frontend/                   # HTML, CSS, JavaScript
│   ├── index.html             # Main application page
│   ├── styles.css             # Styling with car mechanic theme
│   ├── app.js                 # API calls and DOM manipulation
│
└── database/
    └── schema.sql             # MySQL database schema
```

## 🗄️ Database Schema

**5 Main Tables:**
- **customer**: Stores customer information
- **car**: Vehicle inventory
- **reservation**: Booking records
- **payment**: Payment transactions
- **invoice**: Generated invoices

**Relationships:**
- Customer → Reservation (1-to-many)
- Reservation → Payment (1-to-many)
- Payment → Invoice (1-to-1)
- Car ← Reservation (many-to-1)

## 🚀 Quick Start Guide

### Prerequisites
- **Node.js** (v14+) - [Download](https://nodejs.org/)
- **MySQL** (v5.7+) - [Download](https://www.mysql.com/)
- **Git** (optional)

### Step 1: Setup Database

1. **Connect to MySQL:**
   ```bash
   mysql -u root -p
   ```
   (Enter your MySQL password if you have one)

2. **Create Database & Import Schema:**
   ```sql
   SOURCE C:\Users\mento\OneDrive\Desktop\Car Rental Management\database\schema.sql;
   ```

3. **Verify Tables:**
   ```sql
   USE car_rental_db;
   SHOW TABLES;
   ```

### Step 2: Setup Backend

1. **Navigate to backend folder:**
   ```bash
   cd C:\Users\mento\OneDrive\Desktop\Car Rental Management\backend
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Update database credentials (if needed):**
   - Open `backend/config.js`
   - Update: `user`, `password`, `database` (match your MySQL setup)
   ```javascript
   const pool = mysql.createPool({
       host: 'localhost',
       user: 'root',           // Your MySQL username
       password: '',           // Your MySQL password
       database: 'car_rental_db',
   });
   ```

4. **Start the server:**
   ```bash
   npm start
   ```
   You should see: `🔧 Car Rental Server is running on http://localhost:5000`

### Step 3: Open Frontend

1. **Open in browser:**
   - Navigate to: `http://localhost:5000`
   - Or open: `C:\Users\mento\OneDrive\Desktop\Car Rental Management\frontend\index.html`

## 📱 Features

### 👥 Customers
- ✅ Add new customers with name, email, phone, address
- ✅ View all customers in a table
- ✅ Delete customer records
- ✅ Real-time validation

### 🚗 Fleet Management
- ✅ Add vehicles (Model, Make, Year, Daily Rate)
- ✅ Track availability status
- ✅ View complete inventory
- ✅ Delete vehicles

### 📅 Reservations
- ✅ Create reservations for customers
- ✅ Select available cars
- ✅ Automatic cost calculation
- ✅ View all reservations with joined data (customer + car info)
- ✅ Track reservation status

### 💳 Payments
- ✅ Record payments for reservations
- ✅ Multiple payment methods (Credit Card, Debit, Bank Transfer, Cash)
- ✅ View payment history with customer and car details
- ✅ Track payment status

### 📄 Invoices
- ✅ Generate invoices from payments
- ✅ Complete invoice details with customer info
- ✅ View all invoices
- ✅ Delete invoices

## 🔌 API Endpoints

### Customers
- `GET /api/customers` - Get all customers
- `GET /api/customers/:id` - Get customer by ID
- `POST /api/customers` - Create customer
- `PUT /api/customers/:id` - Update customer
- `DELETE /api/customers/:id` - Delete customer

### Cars
- `GET /api/cars` - Get all cars
- `GET /api/cars/:id` - Get car by ID
- `GET /api/cars/available/list` - Get available cars only
- `POST /api/cars` - Add car
- `PUT /api/cars/:id` - Update car
- `DELETE /api/cars/:id` - Delete car

### Reservations
- `GET /api/reservations` - Get all reservations (with JOIN data)
- `GET /api/reservations/:id` - Get reservation by ID
- `POST /api/reservations` - Create reservation
- `PUT /api/reservations/:id` - Update reservation
- `DELETE /api/reservations/:id` - Delete reservation

### Payments
- `GET /api/payments` - Get all payments (with JOIN data)
- `GET /api/payments/:id` - Get payment by ID
- `POST /api/payments` - Record payment
- `PUT /api/payments/:id` - Update payment
- `DELETE /api/payments/:id` - Delete payment

### Invoices
- `GET /api/invoices` - Get all invoices (with JOIN data)
- `GET /api/invoices/:id` - Get invoice by ID
- `POST /api/invoices` - Generate invoice
- `PUT /api/invoices/:id` - Update invoice
- `DELETE /api/invoices/:id` - Delete invoice

## 🎨 User Interface Features

- **🔧 Car Mechanic Theme**: Professional blue/red color scheme
- **📊 Real-time Tables**: Data loads automatically
- **📱 Responsive Design**: Works on desktop, tablet, mobile
- **✅ Form Validation**: Client and server-side
- **⚙️ Server Status**: Live connection indicator
- **📝 Easy Navigation**: Sidebar with tab switching
- **💬 Toast Alerts**: Success/error notifications

## 📊 Sample Data

The database includes sample data:
- 5 customers
- 8 cars
- 5 reservations
- 5 payments
- 5 invoices

Query sample data:
```sql
SELECT * FROM customer;
SELECT * FROM car;
SELECT * FROM reservation;
SELECT * FROM payment;
SELECT * FROM invoice;
```

## 🔧 Troubleshooting

### Server won't start
```bash
# Check if port 5000 is in use
netstat -ano | findstr :5000

# Kill process on port 5000
taskkill /PID <PID> /F
```

### Database connection failed
1. Verify MySQL is running
2. Check username/password in `config.js`
3. Ensure `car_rental_db` database exists

### Frontend not loading
1. Ensure backend server is running
2. Check browser console for errors (F12)
3. Verify `http://localhost:5000` is accessible

### Queries returning empty
1. Run schema.sql to populate sample data
2. Check query syntax in route files
3. Verify table names match database

## 📚 Technologies Used

### Backend
- **Node.js** - Runtime environment
- **Express.js** - Web framework
- **MySQL2** - Database driver
- **CORS** - Cross-origin requests

### Frontend
- **HTML5** - Markup
- **CSS3** - Styling with animations
- **Vanilla JavaScript** - DOM manipulation & API calls

### Database
- **MySQL** - Relational database
- **Constraints** - FK, PK, CHECK, UNIQUE
- **Indexes** - Performance optimization

## 📈 Future Enhancements

- User authentication (login/signup)
- Advanced filtering and search
- Report generation (PDF)
- Email notifications
- Dashboard analytics
- Receipt printing
- Multi-branch support
- Booking calendar

## 📄 License

This project is open-source and available for educational purposes.

## 👨‍💻 Author

Built as a comprehensive example of full-stack CRUD operations with proper database relationships.

---

**🎉 All features are fully functional and ready for use!**
