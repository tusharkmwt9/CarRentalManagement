# 🚀 React Setup Guide - Car Rental Management System

## ⚠️ Node.js NOT Detected

Your system doesn't have Node.js installed. You need to install it first to run the React frontend.

---

## Step 1: Install Node.js (Required)

### Windows Installation

1. **Download Node.js**
   - Go to: https://nodejs.org/
   - Click on **LTS (Long Term Support)** version
   - Download the Windows installer

2. **Install Node.js**
   - Run the downloaded installer
   - Click "Next" through all steps
   - Accept the default settings
   - Click "Install"
   - Wait for installation to complete (~2 minutes)

3. **Verify Installation**
   - Open Command Prompt (Win + R → type `cmd` → Enter)
   - Run: `node --version`
   - Should show: `v18.x.x` or higher
   - Run: `npm --version`
   - Should show: `9.x.x` or higher

4. **Restart Your Computer** (recommended)
   - This ensures all environment variables are loaded

---

## Step 2: Install Backend Dependencies

After Node.js is installed:

```bash
# Open Command Prompt

# Navigate to backend folder
cd "C:\Users\mento\OneDrive\Desktop\Car Rental Management\backend"

# Install backend dependencies
npm install

# Start backend server
npm start
```

You should see: `🔧 Car Rental Server is running on http://localhost:5000`

**Keep this terminal open!**

---

## Step 3: Install Frontend Dependencies (React)

Open a **NEW** Command Prompt window:

```bash
# Navigate to frontend folder
cd "C:\Users\mento\OneDrive\Desktop\Car Rental Management\frontend"

# Install frontend React dependencies
npm install

# Start React development server
npm start
```

This will:
- Install React and all dependencies (~200+ packages)
- Open browser automatically to: `http://localhost:3000`
- Show React app in browser

---

## Expected Output

### Backend Terminal
```
🔧 Car Rental Server is running on http://localhost:5000
```

### Frontend Terminal
After `npm start`, you should see:
```
Compiling...
Compiled successfully!

You can now view car-rental-frontend in the browser.

  Local:            http://localhost:3000
  On Your Network:  http://192.168.x.x:3000

Note that the development build is not optimized.
```

And your browser should open with the React app.

---

## 📋 Complete Setup Checklist

After Node.js installation:

```bash
# Terminal 1: Backend
cd "C:\Users\mento\OneDrive\Desktop\Car Rental Management\backend"
npm install
npm start

# Terminal 2: Frontend (new terminal window)
cd "C:\Users\mento\OneDrive\Desktop\Car Rental Management\frontend"
npm install
npm start

# Terminal 3: Database (optional verification)
mysql -u root -p
USE car_rental_db;
SHOW TABLES;
```

---

## 🌐 Access the Application

Once everything is running:

- **Frontend**: http://localhost:3000 (React App - AUTO OPENS)
- **Backend API**: http://localhost:5000/api
- **Database**: localhost:3306 (MySQL)

---

## ✅ Features Available in React

- ✅ 5 tabbed sections (Customers, Cars, Reservations, Payments, Invoices)
- ✅ Real-time forms and tables
- ✅ Server connection status
- ✅ Error alerts
- ✅ Professional UI with car mechanic theme
- ✅ Responsive design
- ✅ Complete CRUD operations
- ✅ JOIN queries displaying related data
- ✅ Automatic calculations
- ✅ Live data updates

---

## 🔧 Troubleshooting

### "npm: The term 'npm' is not recognized"
**Solution:** Node.js is not installed or not in PATH
1. Download and install Node.js from https://nodejs.org/
2. Restart Command Prompt
3. Try again

### "Port 3000 already in use"
**Solution:** Another app is using port 3000
```bash
# Find what's using port 3000
netstat -ano | findstr :3000

# Kill the process (replace PID with the number)
taskkill /PID <PID> /F
```

### "Port 5000 already in use"
**Solution:** Another backend is running
```bash
# Find what's using port 5000
netstat -ano | findstr :5000

# Kill the process
taskkill /PID <PID> /F
```

### Frontend shows "Cannot connect to API"
**Solution:**
1. Make sure backend is running (`npm start` in backend folder)
2. Check backend terminal shows: `🔧 Car Rental Server is running...`
3. Verify server at: http://localhost:5000/api/health

### Blank page in React
**Solution:**
1. Press F12 to open Developer Tools
2. Check Console tab for errors
3. Check if backend is running
4. Try refreshing page (F5)

### "Database connection failed"
**Solution:**
1. Make sure MySQL is running
2. Check password in `backend/config.js`
3. Verify database: `SHOW DATABASES;`

---

## 📦 What Gets Installed

### Backend Packages (7)
- express: Web framework
- mysql2: Database driver
- cors: Cross-origin support
- dotenv: Environment variables
- nodemon: Auto-reload (dev)

### Frontend Packages (200+)
- react: UI library
- react-dom: React browser rendering
- axios: HTTP client
- react-scripts: Build tools
- All dependencies (~200 more)

Total install size: ~300-400 MB

---

## 🎯 First Time Setup (Complete Steps)

1. **Install Node.js** → Restart computer
2. **Open Command Prompt** in Administrator mode
3. **Create Database**
   ```bash
   mysql -u root -p < "C:\Users\mento\OneDrive\Desktop\Car Rental Management\database\schema.sql"
   ```
4. **Start Backend**
   ```bash
   cd "C:\Users\mento\OneDrive\Desktop\Car Rental Management\backend"
   npm install
   npm start
   ```
5. **Open New Command Prompt**
6. **Start Frontend**
   ```bash
   cd "C:\Users\mento\OneDrive\Desktop\Car Rental Management\frontend"
   npm install
   npm start
   ```
7. **Browser Opens Automatically** at http://localhost:3000

---

## 📚 Project Structure (React)

```
frontend/
├── public/
│   └── index.html          (HTML entry point)
├── src/
│   ├── App.js              (Main React component)
│   ├── App.css             (Main styling)
│   ├── index.js            (React entry point)
│   ├── index.css           (Global styles)
│   ├── pages/
│   │   ├── Customers.js    (Customer component)
│   │   ├── Cars.js         (Cars component)
│   │   ├── Reservations.js (Reservations component)
│   │   ├── Payments.js     (Payments component)
│   │   └── Invoices.js     (Invoices component)
│   └── components/         (Reusable components - optional)
├── package.json            (Dependencies)
├── .gitignore              (Git rules)
└── node_modules/           (Created after npm install)
```

---

## 🚀 Development Commands

```bash
# Start development server
npm start

# Build for production
npm run build

# Run tests
npm test

# Eject (not recommended - permanent change)
npm run eject
```

---

## 💡 Tips

1. **Two Terminals**: Keep both backend and frontend terminals open
2. **Hot Reload**: React auto-reloads when you change code
3. **Developer Tools**: Press F12 to debug
4. **Stop Servers**: Ctrl + C in terminal to stop

---

## 🎉 You're Ready!

Once Node.js is installed and you've followed these steps, your complete React-based Car Rental Management System will be running with:

✅ Modern React frontend
✅ REST API backend
✅ MySQL database
✅ Professional UI
✅ Complete functionality

**Let's go! 🚀**
