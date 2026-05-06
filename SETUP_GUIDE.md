# Car Rental Management System - SETUP GUIDE

## Complete Step-by-Step Setup Instructions

### System Requirements
- Windows 10/11
- Node.js v14 or higher
- MySQL 5.7 or higher
- Internet Browser (Chrome, Firefox, Edge)

---

## STEP 1: Install MySQL and Node.js

### Install Node.js
1. Download from https://nodejs.org/ (LTS version recommended)
2. Run installer and follow prompts
3. Accept defaults
4. Verify installation:
   ```bash
   node --version
   npm --version
   ```

### Install MySQL
1. Download from https://www.mysql.com/downloads/mysql/
2. Run installer
3. Choose Setup Type: "Developer Default"
4. Choose Config Type: "Development Machine"
5. Remember the ROOT password you set

---

## STEP 2: Create Database

### Option A: Using MySQL Command Line

1. Open Command Prompt (Win + R → cmd)
2. Connect to MySQL:
   ```bash
   mysql -u root -p
   (Enter your MySQL password)
   ```

3. Run the schema file:
   ```bash
   SOURCE "C:\Users\mento\OneDrive\Desktop\Car Rental Management\database\schema.sql";
   ```

4. Verify:
   ```bash
   USE car_rental_db;
   SHOW TABLES;
   SELECT COUNT(*) FROM customer;
   ```

### Option B: Using MySQL Workbench
1. Open MySQL Workbench
2. Create new connection or use existing
3. File → Open SQL Script → Select schema.sql
4. Execute (Ctrl + Shift + Enter)

---

## STEP 3: Configure Backend

1. Open Command Prompt (Win + R → cmd)

2. Navigate to backend folder:
   ```bash
   cd "C:\Users\mento\OneDrive\Desktop\Car Rental Management\backend"
   ```

3. Install dependencies:
   ```bash
   npm install
   ```
   (Wait for all packages to install - this may take 1-2 minutes)

4. **Configure Database Connection** (if your MySQL password is different):
   - Open `backend/config.js` in a text editor
   - Find this section:
   ```javascript
   const pool = mysql.createPool({
       host: 'localhost',
       user: 'root',
       password: '', // <-- CHANGE THIS TO YOUR MYSQL PASSWORD
       database: 'car_rental_db',
   ```
   - Save the file

---

## STEP 4: Start Backend Server

1. In Command Prompt, run:
   ```bash
   npm start
   ```

2. You should see:
   ```
   🔧 Car Rental Server is running on http://localhost:5000
   ```

3. **Keep this terminal open!** (Don't close it while using the application)

---

## STEP 5: Open Frontend

### Option A: Using Browser
1. Open any web browser (Chrome, Firefox, Edge)
2. Go to: `http://localhost:5000`
3. You should see the Car Rental Management System interface

### Option B: Open HTML File Directly
1. Navigate to: `frontend/index.html`
2. Double-click the file
3. It will open in your default browser

---

## STEP 6: Test the Application

### ✅ Check Server Connection
- Look at the top right corner
- Should show: "● Server Connected" (green indicator)

### ✅ Test Customers Module
1. Click "👥 Customers" in the sidebar
2. Fill in the form:
   - Name: John Doe
   - Email: john@example.com
   - Phone: 555-1234
   - Address: 123 Main St
3. Click "Add Customer"
4. You should see a success message
5. The customer appears in the table below

### ✅ Test Cars Module
1. Click "🚗 Fleet" in the sidebar
2. Fill in the form:
   - Model: Camry
   - Make: Toyota
   - Year: 2023
   - Daily Rate: 60
   - Check "Available" checkbox
3. Click "Add Vehicle"
4. Car appears in the table

### ✅ Test Reservations Module
1. Click "📅 Reservations" in the sidebar
2. Fill in the form:
   - Customer: Select one from dropdown
   - Car: Select one from dropdown
   - Start Date: Pick a date
   - End Date: Pick a future date
3. Click "Create Reservation"
4. The system automatically calculates the cost

### ✅ Test Payments Module
1. Click "💳 Payments" in the sidebar
2. Fill in the form:
   - Reservation: Select one
   - Amount: Enter an amount
   - Payment Date: Pick date
   - Method: Select payment method
3. Click "Record Payment"

### ✅ Test Invoices Module
1. Click "📄 Invoices" in the sidebar
2. Fill in the form:
   - Payment: Select one
   - Invoice Date: Pick date
   - Amount: Auto-filled
   - Details: Add description
3. Click "Generate Invoice"

---

## File Locations

- **Database Schema**: `C:\Users\mento\OneDrive\Desktop\Car Rental Management\database\schema.sql`
- **Backend Server**: `C:\Users\mento\OneDrive\Desktop\Car Rental Management\backend\server.js`
- **Frontend**: `C:\Users\mento\OneDrive\Desktop\Car Rental Management\frontend\index.html`
- **Config File**: `C:\Users\mento\OneDrive\Desktop\Car Rental Management\backend\config.js`

---

## Common Issues & Solutions

### Issue: "Cannot find module 'express'"
**Solution**: You haven't run `npm install` in the backend folder
```bash
cd "C:\Users\mento\OneDrive\Desktop\Car Rental Management\backend"
npm install
```

### Issue: "Access denied for user 'root'@'localhost'"
**Solution**: Your MySQL password is wrong
- Open `backend/config.js`
- Update the `password` field with your actual MySQL password
- Restart the server

### Issue: "ENOENT: no such file or directory 'schema.sql'"
**Solution**: Make sure you're using the correct file path (copy-paste the path from this guide)

### Issue: "Cannot GET /" when opening http://localhost:5000
**Solution**: The backend server is not running
- Go back to Step 4 and start the server with `npm start`
- Make sure you see "🔧 Car Rental Server is running..."

### Issue: "Server Disconnected" indicator
**Solution**: 
1. Check if backend is running in terminal
2. If not, start it with `npm start`
3. Check the command prompt for error messages

### Issue: Tables are empty
**Solution**: Make sure you ran the schema.sql file to populate sample data
- Run the schema.sql file again through MySQL

---

## Database Configuration Examples

### If you used password "root123" during MySQL install:
```javascript
// In backend/config.js
const pool = mysql.createPool({
    host: 'localhost',
    user: 'root',
    password: 'root123',  // <-- Your password here
    database: 'car_rental_db',
});
```

### If you used a different MySQL username (e.g., "admin"):
```javascript
const pool = mysql.createPool({
    host: 'localhost',
    user: 'admin',  // <-- Your username
    password: 'your_password',
    database: 'car_rental_db',
});
```

---

## Development Workflow

### To work on the project:
1. **Start the backend** (if not already running):
   ```bash
   cd "C:\Users\mento\OneDrive\Desktop\Car Rental Management\backend"
   npm start
   ```
   Keep this terminal open

2. **Open frontend** in browser:
   - `http://localhost:5000`

3. **Make changes**:
   - Edit JavaScript files in `frontend/app.js` or `frontend/styles.css`
   - Changes appear immediately when you refresh browser (F5)
   - Backend changes require restarting the server

4. **Stop the server**:
   - Press `Ctrl + C` in the backend terminal

---

## Port Information

- **Frontend**: http://localhost:5000 (served by Express)
- **Backend API**: http://localhost:5000/api (REST endpoints)
- **MySQL Database**: localhost:3306 (default MySQL port)

---

## API Testing (Advanced)

Test API endpoints using curl or Postman:

```bash
# Get all customers
curl http://localhost:5000/api/customers

# Get all cars
curl http://localhost:5000/api/cars

# Get all reservations (with JOIN data)
curl http://localhost:5000/api/reservations

# Check server health
curl http://localhost:5000/api/health
```

---

## Support

If you encounter issues:
1. Check the browser console (F12 → Console tab)
2. Check the terminal where Node.js is running
3. Verify MySQL is running
4. Try restarting both MySQL and Node.js

---

**✅ You're all set! Enjoy using the Car Rental Management System! 🚗🔧**
