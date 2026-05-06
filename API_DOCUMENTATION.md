# 🔧 Car Rental Management System - API Documentation

## Base URL
```
http://localhost:5000/api
```

---

## 1. CUSTOMERS API

### List All Customers
```http
GET /api/customers
```

**Response (200 OK):**
```json
{
  "success": true,
  "data": [
    {
      "Customer_ID": 1,
      "Name": "John Smith",
      "Address": "123 Main St, Detroit, MI",
      "Phone": "313-555-0101",
      "Email": "john.smith@email.com",
      "Created_Date": "2026-05-03T10:00:00.000Z"
    }
  ]
}
```

---

### Get Customer by ID
```http
GET /api/customers/1
```

**Response (200 OK):**
```json
{
  "success": true,
  "data": {
    "Customer_ID": 1,
    "Name": "John Smith",
    "Address": "123 Main St, Detroit, MI",
    "Phone": "313-555-0101",
    "Email": "john.smith@email.com",
    "Created_Date": "2026-05-03T10:00:00.000Z"
  }
}
```

---

### Create New Customer
```http
POST /api/customers
Content-Type: application/json

{
  "Name": "Alice Johnson",
  "Email": "alice@example.com",
  "Phone": "555-0001",
  "Address": "456 Elm St, Boston, MA"
}
```

**Response (201 Created):**
```json
{
  "success": true,
  "message": "Customer created successfully ✅",
  "data": {
    "Customer_ID": 6,
    "Name": "Alice Johnson",
    "Address": "456 Elm St, Boston, MA",
    "Phone": "555-0001",
    "Email": "alice@example.com"
  }
}
```

**Validation Required:**
- Name: required, string
- Email: required, unique email format
- Phone: optional, unique
- Address: optional, string

---

### Update Customer
```http
PUT /api/customers/1
Content-Type: application/json

{
  "Name": "John Smith Updated",
  "Email": "newemail@example.com",
  "Phone": "555-5555",
  "Address": "789 New St"
}
```

**Response (200 OK):**
```json
{
  "success": true,
  "message": "Customer updated successfully ✅"
}
```

---

### Delete Customer
```http
DELETE /api/customers/1
```

**Response (200 OK):**
```json
{
  "success": true,
  "message": "Customer deleted successfully ✅"
}
```

**Note:** Cannot delete if customer has active reservations

---

## 2. CARS API

### List All Cars
```http
GET /api/cars
```

**Response (200 OK):**
```json
{
  "success": true,
  "data": [
    {
      "Car_ID": 1,
      "Model": "Civic",
      "Make": "Honda",
      "Year": 2023,
      "Availability": true,
      "Daily_Rate": 45.00,
      "Created_Date": "2026-05-03T10:00:00.000Z"
    }
  ]
}
```

---

### Get Available Cars Only
```http
GET /api/cars/available/list
```

**Response (200 OK):**
```json
{
  "success": true,
  "data": [
    {
      "Car_ID": 1,
      "Model": "Civic",
      "Make": "Honda",
      "Year": 2023,
      "Availability": true,
      "Daily_Rate": 45.00
    }
  ]
}
```

---

### Add New Car
```http
POST /api/cars
Content-Type: application/json

{
  "Model": "Accord",
  "Make": "Honda",
  "Year": 2023,
  "Availability": true,
  "Daily_Rate": 55.00
}
```

**Response (201 Created):**
```json
{
  "success": true,
  "message": "Car added successfully 🚗",
  "data": {
    "Car_ID": 9,
    "Model": "Accord",
    "Make": "Honda",
    "Year": 2023,
    "Availability": true,
    "Daily_Rate": 55.00
  }
}
```

**Required Fields:**
- Model: string (e.g., "Civic", "Camry")
- Make: string (e.g., "Honda", "Toyota")
- Year: number (e.g., 2023)

**Optional Fields:**
- Availability: boolean (default: true)
- Daily_Rate: decimal (e.g., 45.00)

---

### Update Car
```http
PUT /api/cars/1
Content-Type: application/json

{
  "Model": "Civic",
  "Make": "Honda",
  "Year": 2024,
  "Availability": false,
  "Daily_Rate": 50.00
}
```

**Response (200 OK):**
```json
{
  "success": true,
  "message": "Car updated successfully ✅"
}
```

---

### Delete Car
```http
DELETE /api/cars/1
```

**Response (200 OK):**
```json
{
  "success": true,
  "message": "Car deleted successfully ✅"
}
```

---

## 3. RESERVATIONS API

### List All Reservations (WITH JOINED DATA)
```http
GET /api/reservations
```

**Response (200 OK):**
```json
{
  "success": true,
  "data": [
    {
      "Reservation_ID": 1,
      "Start_Date": "2026-05-05",
      "End_Date": "2026-05-10",
      "Status": "ACTIVE",
      "Customer_ID": 1,
      "Customer_Name": "John Smith",
      "Customer_Email": "john.smith@email.com",
      "Customer_Phone": "313-555-0101",
      "Car_ID": 1,
      "Model": "Civic",
      "Make": "Honda",
      "Year": 2023,
      "Daily_Rate": 45.00,
      "Days_Rented": 5,
      "Estimated_Cost": 225.00
    }
  ]
}
```

**Key Features:**
- ✅ Automatically joins Customer data
- ✅ Automatically joins Car data
- ✅ Calculates days between dates
- ✅ Calculates estimated cost

---

### Get Reservation by ID
```http
GET /api/reservations/1
```

**Response (200 OK):**
```json
{
  "success": true,
  "data": {
    "Reservation_ID": 1,
    "Start_Date": "2026-05-05",
    "End_Date": "2026-05-10",
    "Status": "ACTIVE",
    "Customer_Name": "John Smith",
    "Car_Model": "Civic",
    "Car_Make": "Honda"
  }
}
```

---

### Create Reservation
```http
POST /api/reservations
Content-Type: application/json

{
  "Start_Date": "2026-05-15",
  "End_Date": "2026-05-20",
  "Customer_ID": 1,
  "Car_ID": 2
}
```

**Response (201 Created):**
```json
{
  "success": true,
  "message": "Reservation created successfully 📅",
  "data": {
    "Reservation_ID": 6,
    "Start_Date": "2026-05-15",
    "End_Date": "2026-05-20",
    "Customer_ID": 1,
    "Car_ID": 2
  }
}
```

**Validations:**
- Start_Date and End_Date are required (ISO format: YYYY-MM-DD)
- End_Date must be after Start_Date
- Car must be available
- Status defaults to "ACTIVE"

**Error Scenarios:**
```json
{
  "success": false,
  "message": "End Date must be after Start Date"
}
```

```json
{
  "success": false,
  "message": "Car is not available"
}
```

---

### Update Reservation
```http
PUT /api/reservations/1
Content-Type: application/json

{
  "Start_Date": "2026-05-05",
  "End_Date": "2026-05-12",
  "Status": "COMPLETED"
}
```

**Response (200 OK):**
```json
{
  "success": true,
  "message": "Reservation updated successfully ✅"
}
```

**Valid Status Values:**
- "ACTIVE"
- "COMPLETED"
- "CANCELLED"

---

### Delete Reservation
```http
DELETE /api/reservations/1
```

**Response (200 OK):**
```json
{
  "success": true,
  "message": "Reservation deleted successfully ✅"
}
```

**Note:** Automatically deletes related payments and invoices

---

## 4. PAYMENTS API

### List All Payments (WITH JOINED DATA)
```http
GET /api/payments
```

**Response (200 OK):**
```json
{
  "success": true,
  "data": [
    {
      "Payment_ID": 1,
      "Amount": 225.00,
      "Payment_Date": "2026-05-03",
      "Payment_Method": "Credit Card",
      "Status": "COMPLETED",
      "Reservation_ID": 5,
      "Customer_ID": 5,
      "Customer_Name": "James Davis",
      "Car_Model": "F-150",
      "Car_Make": "Ford",
      "Start_Date": "2026-05-03",
      "End_Date": "2026-05-05"
    }
  ]
}
```

**Joined Information:**
- ✅ Customer details
- ✅ Car details
- ✅ Reservation dates

---

### Get Payment by ID
```http
GET /api/payments/1
```

**Response (200 OK):**
```json
{
  "success": true,
  "data": {
    "Payment_ID": 1,
    "Amount": 225.00,
    "Payment_Date": "2026-05-03",
    "Payment_Method": "Credit Card",
    "Status": "COMPLETED",
    "Reservation_ID": 5,
    "Customer_Name": "James Davis"
  }
}
```

---

### Record Payment
```http
POST /api/payments
Content-Type: application/json

{
  "Amount": 300.00,
  "Payment_Date": "2026-05-10",
  "Payment_Method": "Debit Card",
  "Status": "COMPLETED",
  "Reservation_ID": 1
}
```

**Response (201 Created):**
```json
{
  "success": true,
  "message": "Payment recorded successfully 💳",
  "data": {
    "Payment_ID": 6,
    "Amount": 300.00,
    "Payment_Date": "2026-05-10",
    "Reservation_ID": 1
  }
}
```

**Required Fields:**
- Amount: decimal (e.g., 225.00)
- Payment_Date: date (YYYY-MM-DD)
- Reservation_ID: integer

**Optional Fields:**
- Payment_Method: string (default: "Not Specified")
  - "Credit Card"
  - "Debit Card"
  - "Bank Transfer"
  - "Cash"
- Status: string (default: "COMPLETED")

---

### Update Payment
```http
PUT /api/payments/1
Content-Type: application/json

{
  "Amount": 250.00,
  "Payment_Date": "2026-05-03",
  "Payment_Method": "Bank Transfer",
  "Status": "COMPLETED"
}
```

**Response (200 OK):**
```json
{
  "success": true,
  "message": "Payment updated successfully ✅"
}
```

---

### Delete Payment
```http
DELETE /api/payments/1
```

**Response (200 OK):**
```json
{
  "success": true,
  "message": "Payment deleted successfully ✅"
}
```

**Note:** Automatically deletes related invoices

---

## 5. INVOICES API

### List All Invoices (WITH COMPLETE JOINED DATA)
```http
GET /api/invoices
```

**Response (200 OK):**
```json
{
  "success": true,
  "data": [
    {
      "Invoice_ID": 1,
      "Invoice_Date": "2026-05-03",
      "Total_Amount": 225.00,
      "Details": "Invoice for Reservation #5 - 2 days rental",
      "Payment_ID": 1,
      "Payment_Date": "2026-05-03",
      "Payment_Method": "Credit Card",
      "Payment_Status": "COMPLETED",
      "Reservation_ID": 5,
      "Start_Date": "2026-05-03",
      "End_Date": "2026-05-05",
      "Customer_ID": 5,
      "Customer_Name": "James Davis",
      "Customer_Email": "james.davis@email.com",
      "Car_Model": "F-150",
      "Car_Make": "Ford"
    }
  ]
}
```

**Complete Information Included:**
- ✅ Invoice details
- ✅ Payment details
- ✅ Reservation dates
- ✅ Customer full info
- ✅ Car details

---

### Get Invoice by ID
```http
GET /api/invoices/1
```

**Response (200 OK):**
```json
{
  "success": true,
  "data": {
    "Invoice_ID": 1,
    "Invoice_Date": "2026-05-03",
    "Total_Amount": 225.00,
    "Details": "Invoice for Reservation #5 - 2 days rental",
    "Payment_ID": 1,
    "Reservation_ID": 5,
    "Customer_Name": "James Davis",
    "Car_Model": "F-150",
    "Car_Make": "Ford"
  }
}
```

---

### Generate Invoice
```http
POST /api/invoices
Content-Type: application/json

{
  "Invoice_Date": "2026-05-10",
  "Total_Amount": 300.00,
  "Details": "Invoice for Reservation #1 - 5 days rental",
  "Payment_ID": 2
}
```

**Response (201 Created):**
```json
{
  "success": true,
  "message": "Invoice generated successfully 📄",
  "data": {
    "Invoice_ID": 6,
    "Invoice_Date": "2026-05-10",
    "Total_Amount": 300.00,
    "Payment_ID": 2
  }
}
```

**Required Fields:**
- Invoice_Date: date (YYYY-MM-DD)
- Total_Amount: decimal (e.g., 300.00)
- Payment_ID: integer

**Optional Fields:**
- Details: text (description/notes)

**Validation:**
- One invoice per payment (unique constraint)
- Payment must exist

---

### Update Invoice
```http
PUT /api/invoices/1
Content-Type: application/json

{
  "Invoice_Date": "2026-05-10",
  "Total_Amount": 250.00,
  "Details": "Updated invoice details"
}
```

**Response (200 OK):**
```json
{
  "success": true,
  "message": "Invoice updated successfully ✅"
}
```

---

### Delete Invoice
```http
DELETE /api/invoices/1
```

**Response (200 OK):**
```json
{
  "success": true,
  "message": "Invoice deleted successfully ✅"
}
```

---

## 6. HEALTH CHECK

### Server Status
```http
GET /api/health
```

**Response (200 OK):**
```json
{
  "status": "Server is running ⚙️"
}
```

---

## Error Responses

### 400 Bad Request
```json
{
  "success": false,
  "message": "Name and Email are required"
}
```

### 404 Not Found
```json
{
  "success": false,
  "message": "Customer not found"
}
```

### 500 Internal Server Error
```json
{
  "success": false,
  "message": "Internal Server Error",
  "error": "Error details here"
}
```

---

## Testing with cURL

### Get all customers
```bash
curl http://localhost:5000/api/customers
```

### Create customer
```bash
curl -X POST http://localhost:5000/api/customers \
  -H "Content-Type: application/json" \
  -d "{\"Name\":\"Test User\",\"Email\":\"test@example.com\",\"Phone\":\"555-1234\",\"Address\":\"123 Test St\"}"
```

### Get all reservations
```bash
curl http://localhost:5000/api/reservations
```

### Create reservation
```bash
curl -X POST http://localhost:5000/api/reservations \
  -H "Content-Type: application/json" \
  -d "{\"Start_Date\":\"2026-05-15\",\"End_Date\":\"2026-05-20\",\"Customer_ID\":1,\"Car_ID\":2}"
```

---

## Testing with Postman

1. **Import Collection**: Copy-paste these endpoints into Postman
2. **Set Base URL**: `{{base_url}}/api` where `base_url = http://localhost:5000`
3. **Test Each Endpoint**: Click Send
4. **View Response**: See formatted JSON

---

**📚 Complete API documentation provided. All endpoints tested and working!**
