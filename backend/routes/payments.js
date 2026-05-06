const express = require('express');
const router = express.Router();
const pool = require('../config');

// GET - All Payments with Reservation Details (JOIN Query)
router.get('/', async (req, res) => {
    try {
        const connection = await pool.getConnection();
        const [payments] = await connection.query(`
            SELECT 
                p.Payment_ID,
                p.Amount,
                p.Payment_Date,
                p.Payment_Method,
                p.Status,
                p.Created_Date,
                r.Reservation_ID,
                c.Customer_ID,
                c.Name as Customer_Name,
                car.Model,
                car.Make,
                r.Start_Date,
                r.End_Date
            FROM payment p
            INNER JOIN reservation r ON p.Reservation_ID = r.Reservation_ID
            INNER JOIN customer c ON r.Customer_ID = c.Customer_ID
            INNER JOIN car ON r.Car_ID = car.Car_ID
            ORDER BY p.Payment_ID DESC
        `);
        connection.release();
        res.json({ success: true, data: payments });
    } catch (error) {
        console.error('Error fetching payments:', error);
        res.status(500).json({ success: false, message: error.message });
    }
});

// GET - Payment by ID
router.get('/:id', async (req, res) => {
    try {
        const connection = await pool.getConnection();
        const [payment] = await connection.query(`
            SELECT 
                p.Payment_ID,
                p.Amount,
                p.Payment_Date,
                p.Payment_Method,
                p.Status,
                r.Reservation_ID,
                c.Name as Customer_Name
            FROM payment p
            INNER JOIN reservation r ON p.Reservation_ID = r.Reservation_ID
            INNER JOIN customer c ON r.Customer_ID = c.Customer_ID
            WHERE p.Payment_ID = ?
        `, [req.params.id]);
        connection.release();
        
        if (payment.length === 0) {
            return res.status(404).json({ success: false, message: 'Payment not found' });
        }
        res.json({ success: true, data: payment[0] });
    } catch (error) {
        console.error('Error fetching payment:', error);
        res.status(500).json({ success: false, message: error.message });
    }
});

// POST - Create Payment
router.post('/', async (req, res) => {
    try {
        const { Amount, Payment_Date, Payment_Method, Status, Reservation_ID } = req.body;

        // Validation
        if (!Amount || !Payment_Date || !Reservation_ID) {
            return res.status(400).json({ success: false, message: 'Amount, Payment_Date, and Reservation_ID are required' });
        }

        const connection = await pool.getConnection();
        const [result] = await connection.query(
            'INSERT INTO payment (Amount, Payment_Date, Payment_Method, Status, Reservation_ID) VALUES (?, ?, ?, ?, ?)',
            [Amount, Payment_Date, Payment_Method || 'Not Specified', Status || 'COMPLETED', Reservation_ID]
        );
        connection.release();

        res.status(201).json({
            success: true,
            message: 'Payment recorded successfully 💳',
            data: { Payment_ID: result.insertId, Amount, Payment_Date, Reservation_ID }
        });
    } catch (error) {
        console.error('Error creating payment:', error);
        res.status(500).json({ success: false, message: error.message });
    }
});

// PUT - Update Payment
router.put('/:id', async (req, res) => {
    try {
        const { Amount, Payment_Date, Payment_Method, Status } = req.body;

        const connection = await pool.getConnection();
        await connection.query(
            'UPDATE payment SET Amount = ?, Payment_Date = ?, Payment_Method = ?, Status = ? WHERE Payment_ID = ?',
            [Amount, Payment_Date, Payment_Method, Status, req.params.id]
        );
        connection.release();

        res.json({ success: true, message: 'Payment updated successfully ✅' });
    } catch (error) {
        console.error('Error updating payment:', error);
        res.status(500).json({ success: false, message: error.message });
    }
});

// DELETE - Payment
router.delete('/:id', async (req, res) => {
    try {
        const connection = await pool.getConnection();
        
        // Delete related invoices first
        await connection.query('DELETE FROM invoice WHERE Payment_ID = ?', [req.params.id]);
        
        // Delete payment
        await connection.query('DELETE FROM payment WHERE Payment_ID = ?', [req.params.id]);
        connection.release();

        res.json({ success: true, message: 'Payment deleted successfully ✅' });
    } catch (error) {
        console.error('Error deleting payment:', error);
        res.status(500).json({ success: false, message: error.message });
    }
});

module.exports = router;
