const express = require('express');
const router = express.Router();
const pool = require('../config');

// GET - All Invoices with Complete Details (JOIN Query)
router.get('/', async (req, res) => {
    try {
        const connection = await pool.getConnection();
        const [invoices] = await connection.query(`
            SELECT 
                i.Invoice_ID,
                i.Invoice_Date,
                i.Total_Amount,
                i.Details,
                i.Created_Date,
                p.Payment_ID,
                p.Payment_Date,
                p.Payment_Method,
                p.Status as Payment_Status,
                r.Reservation_ID,
                r.Start_Date,
                r.End_Date,
                c.Customer_ID,
                c.Name as Customer_Name,
                c.Email as Customer_Email,
                car.Model,
                car.Make
            FROM invoice i
            INNER JOIN payment p ON i.Payment_ID = p.Payment_ID
            INNER JOIN reservation r ON p.Reservation_ID = r.Reservation_ID
            INNER JOIN customer c ON r.Customer_ID = c.Customer_ID
            INNER JOIN car ON r.Car_ID = car.Car_ID
            ORDER BY i.Invoice_ID DESC
        `);
        connection.release();
        res.json({ success: true, data: invoices });
    } catch (error) {
        console.error('Error fetching invoices:', error);
        res.status(500).json({ success: false, message: error.message });
    }
});

// GET - Invoice by ID
router.get('/:id', async (req, res) => {
    try {
        const connection = await pool.getConnection();
        const [invoice] = await connection.query(`
            SELECT 
                i.Invoice_ID,
                i.Invoice_Date,
                i.Total_Amount,
                i.Details,
                p.Payment_ID,
                r.Reservation_ID,
                c.Name as Customer_Name,
                car.Model,
                car.Make
            FROM invoice i
            INNER JOIN payment p ON i.Payment_ID = p.Payment_ID
            INNER JOIN reservation r ON p.Reservation_ID = r.Reservation_ID
            INNER JOIN customer c ON r.Customer_ID = c.Customer_ID
            INNER JOIN car ON r.Car_ID = car.Car_ID
            WHERE i.Invoice_ID = ?
        `, [req.params.id]);
        connection.release();
        
        if (invoice.length === 0) {
            return res.status(404).json({ success: false, message: 'Invoice not found' });
        }
        res.json({ success: true, data: invoice[0] });
    } catch (error) {
        console.error('Error fetching invoice:', error);
        res.status(500).json({ success: false, message: error.message });
    }
});

// POST - Create Invoice
router.post('/', async (req, res) => {
    try {
        const { Invoice_Date, Total_Amount, Details, Payment_ID } = req.body;

        // Validation
        if (!Invoice_Date || !Total_Amount || !Payment_ID) {
            return res.status(400).json({ success: false, message: 'Invoice_Date, Total_Amount, and Payment_ID are required' });
        }

        const connection = await pool.getConnection();
        
        // Check if invoice already exists for this payment
        const [existingInvoice] = await connection.query('SELECT * FROM invoice WHERE Payment_ID = ?', [Payment_ID]);
        if (existingInvoice.length > 0) {
            connection.release();
            return res.status(400).json({ success: false, message: 'Invoice already exists for this payment' });
        }

        const [result] = await connection.query(
            'INSERT INTO invoice (Invoice_Date, Total_Amount, Details, Payment_ID) VALUES (?, ?, ?, ?)',
            [Invoice_Date, Total_Amount, Details || null, Payment_ID]
        );
        connection.release();

        res.status(201).json({
            success: true,
            message: 'Invoice generated successfully 📄',
            data: { Invoice_ID: result.insertId, Invoice_Date, Total_Amount, Payment_ID }
        });
    } catch (error) {
        console.error('Error creating invoice:', error);
        res.status(500).json({ success: false, message: error.message });
    }
});

// PUT - Update Invoice
router.put('/:id', async (req, res) => {
    try {
        const { Invoice_Date, Total_Amount, Details } = req.body;

        const connection = await pool.getConnection();
        await connection.query(
            'UPDATE invoice SET Invoice_Date = ?, Total_Amount = ?, Details = ? WHERE Invoice_ID = ?',
            [Invoice_Date, Total_Amount, Details, req.params.id]
        );
        connection.release();

        res.json({ success: true, message: 'Invoice updated successfully ✅' });
    } catch (error) {
        console.error('Error updating invoice:', error);
        res.status(500).json({ success: false, message: error.message });
    }
});

// DELETE - Invoice
router.delete('/:id', async (req, res) => {
    try {
        const connection = await pool.getConnection();
        await connection.query('DELETE FROM invoice WHERE Invoice_ID = ?', [req.params.id]);
        connection.release();

        res.json({ success: true, message: 'Invoice deleted successfully ✅' });
    } catch (error) {
        console.error('Error deleting invoice:', error);
        res.status(500).json({ success: false, message: error.message });
    }
});

module.exports = router;
