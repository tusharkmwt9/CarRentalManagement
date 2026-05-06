// ============================================================================
// CAR RENTAL MANAGEMENT SYSTEM - Frontend JavaScript
// ============================================================================

const API_BASE_URL = 'http://localhost:5000/api';

// ============================================================================
// UTILITIES & HELPERS
// ============================================================================

// Check server connection
async function checkServerConnection() {
    try {
        const response = await fetch(`http://localhost:5000/api/health`);
        if (response.ok) {
            updateServerStatus(true);
            return true;
        }
    } catch (error) {
        console.error('Server connection failed:', error);
        updateServerStatus(false);
        return false;
    }
}

function updateServerStatus(isConnected) {
    const statusElement = document.getElementById('server-status');
    if (isConnected) {
        statusElement.textContent = '● Server Connected';
        statusElement.classList.add('connected');
    } else {
        statusElement.textContent = '● Server Disconnected';
        statusElement.classList.remove('connected');
    }
}

// Show alert modal
function showAlert(message) {
    const modal = document.getElementById('alertModal');
    const msgElement = document.getElementById('alertMessage');
    msgElement.textContent = message;
    modal.style.display = 'block';

    const closeBtn = document.querySelector('.close');
    closeBtn.onclick = () => {
        modal.style.display = 'none';
    };

    window.onclick = (event) => {
        if (event.target === modal) {
            modal.style.display = 'none';
        }
    };
}

// Format currency
function formatCurrency(amount) {
    return new Intl.NumberFormat('en-US', {
        style: 'currency',
        currency: 'USD'
    }).format(amount);
}

// Format date
function formatDate(dateString) {
    const options = { year: 'numeric', month: 'short', day: 'numeric' };
    return new Date(dateString).toLocaleDateString('en-US', options);
}

// ============================================================================
// CUSTOMERS MODULE
// ============================================================================

async function fetchCustomers() {
    try {
        const response = await fetch(`${API_BASE_URL}/customers`);
        const data = await response.json();
        
        if (data.success) {
            displayCustomers(data.data);
            populateCustomerDropdowns(data.data);
        }
    } catch (error) {
        console.error('Error fetching customers:', error);
        showAlert('❌ Failed to load customers');
    }
}

function displayCustomers(customers) {
    const tbody = document.getElementById('customersList');
    tbody.innerHTML = '';

    if (customers.length === 0) {
        tbody.innerHTML = '<tr><td colspan="6" style="text-align:center;padding:20px;">No customers found</td></tr>';
        return;
    }

    customers.forEach(customer => {
        const row = document.createElement('tr');
        row.innerHTML = `
            <td>${customer.Customer_ID}</td>
            <td><strong>${customer.Name}</strong></td>
            <td>${customer.Email}</td>
            <td>${customer.Phone || 'N/A'}</td>
            <td>${customer.Address || 'N/A'}</td>
            <td>
                <div class="action-buttons">
                    <button class="action-btn delete-btn" onclick="deleteCustomer(${customer.Customer_ID})">Delete</button>
                </div>
            </td>
        `;
        tbody.appendChild(row);
    });
}

function populateCustomerDropdowns(customers) {
    const select = document.getElementById('resCustomer');
    select.innerHTML = '<option value="">Select Customer</option>';
    
    customers.forEach(customer => {
        const option = document.createElement('option');
        option.value = customer.Customer_ID;
        option.textContent = customer.Name;
        select.appendChild(option);
    });
}

async function addCustomer(event) {
    event.preventDefault();

    const Name = document.getElementById('custName').value;
    const Email = document.getElementById('custEmail').value;
    const Phone = document.getElementById('custPhone').value;
    const Address = document.getElementById('custAddress').value;

    try {
        const response = await fetch(`${API_BASE_URL}/customers`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ Name, Email, Phone, Address })
        });

        const data = await response.json();

        if (data.success) {
            showAlert(`✅ ${data.message}`);
            document.getElementById('customerForm').reset();
            fetchCustomers();
        } else {
            showAlert(`❌ ${data.message}`);
        }
    } catch (error) {
        console.error('Error adding customer:', error);
        showAlert('❌ Failed to add customer');
    }
}

async function deleteCustomer(id) {
    if (!confirm('Are you sure you want to delete this customer? ⚠️')) return;

    try {
        const response = await fetch(`${API_BASE_URL}/customers/${id}`, {
            method: 'DELETE'
        });

        const data = await response.json();

        if (data.success) {
            showAlert(`✅ ${data.message}`);
            fetchCustomers();
        } else {
            showAlert(`❌ ${data.message}`);
        }
    } catch (error) {
        console.error('Error deleting customer:', error);
        showAlert('❌ Failed to delete customer');
    }
}

// ============================================================================
// CARS MODULE
// ============================================================================

async function fetchCars() {
    try {
        const response = await fetch(`${API_BASE_URL}/cars`);
        const data = await response.json();
        
        if (data.success) {
            displayCars(data.data);
            populateCarDropdowns(data.data);
        }
    } catch (error) {
        console.error('Error fetching cars:', error);
        showAlert('❌ Failed to load cars');
    }
}

function displayCars(cars) {
    const tbody = document.getElementById('carsList');
    tbody.innerHTML = '';

    if (cars.length === 0) {
        tbody.innerHTML = '<tr><td colspan="7" style="text-align:center;padding:20px;">No cars found</td></tr>';
        return;
    }

    cars.forEach(car => {
        const statusBadge = car.Availability 
            ? '<span class="status-badge available">✅ Available</span>'
            : '<span class="status-badge unavailable">❌ Unavailable</span>';

        const row = document.createElement('tr');
        row.innerHTML = `
            <td>${car.Car_ID}</td>
            <td><strong>${car.Model}</strong></td>
            <td>${car.Make}</td>
            <td>${car.Year}</td>
            <td>${formatCurrency(car.Daily_Rate)}</td>
            <td>${statusBadge}</td>
            <td>
                <div class="action-buttons">
                    <button class="action-btn delete-btn" onclick="deleteCar(${car.Car_ID})">Delete</button>
                </div>
            </td>
        `;
        tbody.appendChild(row);
    });
}

function populateCarDropdowns(cars) {
    const select = document.getElementById('resCar');
    const availableCars = cars.filter(car => car.Availability);
    
    select.innerHTML = '<option value="">Select Car</option>';
    
    availableCars.forEach(car => {
        const option = document.createElement('option');
        option.value = car.Car_ID;
        option.textContent = `${car.Make} ${car.Model} (${car.Year}) - ${formatCurrency(car.Daily_Rate)}/day`;
        select.appendChild(option);
    });
}

async function addCar(event) {
    event.preventDefault();

    const Model = document.getElementById('carModel').value;
    const Make = document.getElementById('carMake').value;
    const Year = parseInt(document.getElementById('carYear').value);
    const Daily_Rate = parseFloat(document.getElementById('carRate').value);
    const Availability = document.getElementById('carAvailable').checked;

    try {
        const response = await fetch(`${API_BASE_URL}/cars`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ Model, Make, Year, Availability, Daily_Rate })
        });

        const data = await response.json();

        if (data.success) {
            showAlert(`✅ ${data.message}`);
            document.getElementById('carForm').reset();
            fetchCars();
        } else {
            showAlert(`❌ ${data.message}`);
        }
    } catch (error) {
        console.error('Error adding car:', error);
        showAlert('❌ Failed to add car');
    }
}

async function deleteCar(id) {
    if (!confirm('Are you sure you want to delete this car? ⚠️')) return;

    try {
        const response = await fetch(`${API_BASE_URL}/cars/${id}`, {
            method: 'DELETE'
        });

        const data = await response.json();

        if (data.success) {
            showAlert(`✅ ${data.message}`);
            fetchCars();
        } else {
            showAlert(`❌ ${data.message}`);
        }
    } catch (error) {
        console.error('Error deleting car:', error);
        showAlert('❌ Failed to delete car');
    }
}

// ============================================================================
// RESERVATIONS MODULE
// ============================================================================

async function fetchReservations() {
    try {
        const response = await fetch(`${API_BASE_URL}/reservations`);
        const data = await response.json();
        
        if (data.success) {
            displayReservations(data.data);
        }
    } catch (error) {
        console.error('Error fetching reservations:', error);
        showAlert('❌ Failed to load reservations');
    }
}

function displayReservations(reservations) {
    const tbody = document.getElementById('reservationsList');
    tbody.innerHTML = '';

    if (reservations.length === 0) {
        tbody.innerHTML = '<tr><td colspan="9" style="text-align:center;padding:20px;">No reservations found</td></tr>';
        return;
    }

    reservations.forEach(res => {
        const statusBadge = `<span class="status-badge ${res.Status.toLowerCase()}">${res.Status}</span>`;
        
        const row = document.createElement('tr');
        row.innerHTML = `
            <td>${res.Reservation_ID}</td>
            <td><strong>${res.Customer_Name}</strong></td>
            <td>${res.Make} ${res.Model} (${res.Year})</td>
            <td>${formatDate(res.Start_Date)}</td>
            <td>${formatDate(res.End_Date)}</td>
            <td>${res.Days_Rented}</td>
            <td><strong>${formatCurrency(res.Estimated_Cost)}</strong></td>
            <td>${statusBadge}</td>
            <td>
                <div class="action-buttons">
                    <button class="action-btn delete-btn" onclick="deleteReservation(${res.Reservation_ID})">Delete</button>
                </div>
            </td>
        `;
        tbody.appendChild(row);
    });
}

async function addReservation(event) {
    event.preventDefault();

    const Customer_ID = parseInt(document.getElementById('resCustomer').value);
    const Car_ID = parseInt(document.getElementById('resCar').value);
    const Start_Date = document.getElementById('resStartDate').value;
    const End_Date = document.getElementById('resEndDate').value;

    if (!Customer_ID || !Car_ID) {
        showAlert('❌ Please select both customer and car');
        return;
    }

    try {
        const response = await fetch(`${API_BASE_URL}/reservations`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ Start_Date, End_Date, Customer_ID, Car_ID })
        });

        const data = await response.json();

        if (data.success) {
            showAlert(`✅ ${data.message}`);
            document.getElementById('reservationForm').reset();
            fetchReservations();
            fetchPayments(); // Refresh payments dropdown
        } else {
            showAlert(`❌ ${data.message}`);
        }
    } catch (error) {
        console.error('Error adding reservation:', error);
        showAlert('❌ Failed to create reservation');
    }
}

async function deleteReservation(id) {
    if (!confirm('Are you sure you want to delete this reservation? ⚠️')) return;

    try {
        const response = await fetch(`${API_BASE_URL}/reservations/${id}`, {
            method: 'DELETE'
        });

        const data = await response.json();

        if (data.success) {
            showAlert(`✅ ${data.message}`);
            fetchReservations();
        } else {
            showAlert(`❌ ${data.message}`);
        }
    } catch (error) {
        console.error('Error deleting reservation:', error);
        showAlert('❌ Failed to delete reservation');
    }
}

// ============================================================================
// PAYMENTS MODULE
// ============================================================================

async function fetchPayments() {
    try {
        const response = await fetch(`${API_BASE_URL}/payments`);
        const data = await response.json();
        
        if (data.success) {
            displayPayments(data.data);
            populatePaymentDropdowns(data.data);
        }
    } catch (error) {
        console.error('Error fetching payments:', error);
        showAlert('❌ Failed to load payments');
    }
}

function displayPayments(payments) {
    const tbody = document.getElementById('paymentsList');
    tbody.innerHTML = '';

    if (payments.length === 0) {
        tbody.innerHTML = '<tr><td colspan="8" style="text-align:center;padding:20px;">No payments found</td></tr>';
        return;
    }

    payments.forEach(payment => {
        const statusBadge = `<span class="status-badge ${payment.Status.toLowerCase()}">${payment.Status}</span>`;
        
        const row = document.createElement('tr');
        row.innerHTML = `
            <td>${payment.Payment_ID}</td>
            <td><strong>${payment.Customer_Name}</strong></td>
            <td>${payment.Make} ${payment.Model}</td>
            <td><strong>${formatCurrency(payment.Amount)}</strong></td>
            <td>${formatDate(payment.Payment_Date)}</td>
            <td>${payment.Payment_Method}</td>
            <td>${statusBadge}</td>
            <td>
                <div class="action-buttons">
                    <button class="action-btn delete-btn" onclick="deletePayment(${payment.Payment_ID})">Delete</button>
                </div>
            </td>
        `;
        tbody.appendChild(row);
    });
}

function populatePaymentDropdowns(payments) {
    const select = document.getElementById('payReservation');
    select.innerHTML = '<option value="">Select Reservation</option>';
    
    // Get unique reservations
    const uniqueReservations = [...new Map(payments.map(p => [p.Reservation_ID, p])).values()];
    
    uniqueReservations.forEach(payment => {
        const option = document.createElement('option');
        option.value = payment.Reservation_ID;
        option.textContent = `Res #${payment.Reservation_ID} - ${payment.Customer_Name} (${payment.Make} ${payment.Model})`;
        select.appendChild(option);
    });
}

async function addPayment(event) {
    event.preventDefault();

    const Reservation_ID = parseInt(document.getElementById('payReservation').value);
    const Amount = parseFloat(document.getElementById('payAmount').value);
    const Payment_Date = document.getElementById('payDate').value;
    const Payment_Method = document.getElementById('payMethod').value;

    if (!Reservation_ID || !Amount) {
        showAlert('❌ Please fill all required fields');
        return;
    }

    try {
        const response = await fetch(`${API_BASE_URL}/payments`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ Amount, Payment_Date, Payment_Method, Status: 'COMPLETED', Reservation_ID })
        });

        const data = await response.json();

        if (data.success) {
            showAlert(`✅ ${data.message}`);
            document.getElementById('paymentForm').reset();
            fetchPayments();
            fetchInvoices(); // Refresh invoices dropdown
        } else {
            showAlert(`❌ ${data.message}`);
        }
    } catch (error) {
        console.error('Error adding payment:', error);
        showAlert('❌ Failed to record payment');
    }
}

async function deletePayment(id) {
    if (!confirm('Are you sure you want to delete this payment? ⚠️')) return;

    try {
        const response = await fetch(`${API_BASE_URL}/payments/${id}`, {
            method: 'DELETE'
        });

        const data = await response.json();

        if (data.success) {
            showAlert(`✅ ${data.message}`);
            fetchPayments();
        } else {
            showAlert(`❌ ${data.message}`);
        }
    } catch (error) {
        console.error('Error deleting payment:', error);
        showAlert('❌ Failed to delete payment');
    }
}

// ============================================================================
// INVOICES MODULE
// ============================================================================

async function fetchInvoices() {
    try {
        const response = await fetch(`${API_BASE_URL}/invoices`);
        const data = await response.json();
        
        if (data.success) {
            displayInvoices(data.data);
            populateInvoiceDropdowns(data.data);
        }
    } catch (error) {
        console.error('Error fetching invoices:', error);
        showAlert('❌ Failed to load invoices');
    }
}

function displayInvoices(invoices) {
    const tbody = document.getElementById('invoicesList');
    tbody.innerHTML = '';

    if (invoices.length === 0) {
        tbody.innerHTML = '<tr><td colspan="7" style="text-align:center;padding:20px;">No invoices found</td></tr>';
        return;
    }

    invoices.forEach(invoice => {
        const statusBadge = `<span class="status-badge ${invoice.Payment_Status.toLowerCase()}">${invoice.Payment_Status}</span>`;
        
        const row = document.createElement('tr');
        row.innerHTML = `
            <td>${invoice.Invoice_ID}</td>
            <td><strong>${invoice.Customer_Name}</strong></td>
            <td>${invoice.Make} ${invoice.Model}</td>
            <td><strong>${formatCurrency(invoice.Total_Amount)}</strong></td>
            <td>${formatDate(invoice.Invoice_Date)}</td>
            <td>${statusBadge}</td>
            <td>
                <div class="action-buttons">
                    <button class="action-btn delete-btn" onclick="deleteInvoice(${invoice.Invoice_ID})">Delete</button>
                </div>
            </td>
        `;
        tbody.appendChild(row);
    });
}

function populateInvoiceDropdowns(invoices) {
    const select = document.getElementById('invPayment');
    select.innerHTML = '<option value="">Select Payment</option>';
    
    // Get unique payments
    const uniquePayments = [...new Map(invoices.map(i => [i.Payment_ID, i])).values()];
    
    uniquePayments.forEach(invoice => {
        const option = document.createElement('option');
        option.value = invoice.Payment_ID;
        option.textContent = `Payment #${invoice.Payment_ID} - ${formatCurrency(invoice.Total_Amount)} (${invoice.Customer_Name})`;
        select.appendChild(option);
    });
}

async function addInvoice(event) {
    event.preventDefault();

    const Payment_ID = parseInt(document.getElementById('invPayment').value);
    const Invoice_Date = document.getElementById('invDate').value;
    const Total_Amount = parseFloat(document.getElementById('invAmount').value);
    const Details = document.getElementById('invDetails').value;

    if (!Payment_ID || !Invoice_Date || !Total_Amount) {
        showAlert('❌ Please fill all required fields');
        return;
    }

    try {
        const response = await fetch(`${API_BASE_URL}/invoices`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ Invoice_Date, Total_Amount, Details, Payment_ID })
        });

        const data = await response.json();

        if (data.success) {
            showAlert(`✅ ${data.message}`);
            document.getElementById('invoiceForm').reset();
            fetchInvoices();
        } else {
            showAlert(`❌ ${data.message}`);
        }
    } catch (error) {
        console.error('Error adding invoice:', error);
        showAlert('❌ Failed to generate invoice');
    }
}

async function deleteInvoice(id) {
    if (!confirm('Are you sure you want to delete this invoice? ⚠️')) return;

    try {
        const response = await fetch(`${API_BASE_URL}/invoices/${id}`, {
            method: 'DELETE'
        });

        const data = await response.json();

        if (data.success) {
            showAlert(`✅ ${data.message}`);
            fetchInvoices();
        } else {
            showAlert(`❌ ${data.message}`);
        }
    } catch (event) {
        console.error('Error deleting invoice:', error);
        showAlert('❌ Failed to delete invoice');
    }
}

// ============================================================================
// TAB NAVIGATION
// ============================================================================

function switchTab(tabName) {
    // Hide all tabs
    const tabs = document.querySelectorAll('.tab-content');
    tabs.forEach(tab => tab.classList.remove('active'));

    // Remove active class from buttons
    const buttons = document.querySelectorAll('.nav-btn');
    buttons.forEach(btn => btn.classList.remove('active'));

    // Show selected tab
    document.getElementById(tabName).classList.add('active');

    // Mark button as active
    event.target.classList.add('active');

    // Update page title
    const titles = {
        customers: '👥 Customers Management',
        cars: '🚗 Fleet Management',
        reservations: '📅 Reservations',
        payments: '💳 Payments',
        invoices: '📄 Invoices'
    };
    document.getElementById('page-title').textContent = titles[tabName];

    // Fetch data for the tab
    if (tabName === 'customers') fetchCustomers();
    if (tabName === 'cars') fetchCars();
    if (tabName === 'reservations') fetchReservations();
    if (tabName === 'payments') fetchPayments();
    if (tabName === 'invoices') fetchInvoices();
}

// ============================================================================
// INITIALIZATION
// ============================================================================

document.addEventListener('DOMContentLoaded', async () => {
    // Check server connection
    await checkServerConnection();

    // Load initial data
    await fetchCustomers();
    await fetchCars();
    await fetchReservations();
    await fetchPayments();
    await fetchInvoices();

    // Set today's date for date inputs
    const today = new Date().toISOString().split('T')[0];
    document.getElementById('resStartDate').valueAsDate = new Date();
    document.getElementById('resEndDate').valueAsDate = new Date();
    document.getElementById('payDate').valueAsDate = new Date();
    document.getElementById('invDate').valueAsDate = new Date();

    // Tab Navigation
    document.querySelectorAll('.nav-btn').forEach(btn => {
        btn.addEventListener('click', function() {
            switchTab(this.dataset.tab);
        });
    });

    // Form Submissions
    document.getElementById('customerForm').addEventListener('submit', addCustomer);
    document.getElementById('carForm').addEventListener('submit', addCar);
    document.getElementById('reservationForm').addEventListener('submit', addReservation);
    document.getElementById('paymentForm').addEventListener('submit', addPayment);
    document.getElementById('invoiceForm').addEventListener('submit', addInvoice);

    // Refresh data every 30 seconds
    setInterval(async () => {
        await checkServerConnection();
    }, 30000);

    console.log('✅ Car Rental Management System loaded successfully!');
});
