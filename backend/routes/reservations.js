const express = require('express');
const router = express.Router();
const pool = require('../config');

// GET - All Reservations with Customer and Car Details (JOIN Query)
router.get('/', async (req, res) => {
    try {
        const connection = await pool.getConnection();
        const [reservations] = await connection.query(`
            SELECT 
                r.Reservation_ID,
                r.Start_Date,
                r.End_Date,
                r.Status,
                r.Created_Date,
                c.Customer_ID,
                c.Name as Customer_Name,
                c.Email as Customer_Email,
                c.Phone as Customer_Phone,
                car.Car_ID,
                car.Model,
                car.Make,
                car.Year,
                car.Daily_Rate,
                DATEDIFF(r.End_Date, r.Start_Date) as Days_Rented,
                (DATEDIFF(r.End_Date, r.Start_Date) * car.Daily_Rate) as Estimated_Cost
            FROM reservation r
            INNER JOIN customer c ON r.Customer_ID = c.Customer_ID
            INNER JOIN car ON r.Car_ID = car.Car_ID
            ORDER BY r.Reservation_ID DESC
        `);
        connection.release();
        res.json({ success: true, data: reservations });
    } catch (error) {
        console.error('Error fetching reservations:', error);
        res.status(500).json({ success: false, message: error.message });
    }
});

// GET - Reservation by ID
router.get('/:id', async (req, res) => {
    try {
        const connection = await pool.getConnection();
        const [reservation] = await connection.query(`
            SELECT 
                r.Reservation_ID,
                r.Start_Date,
                r.End_Date,
                r.Status,
                c.Name as Customer_Name,
                car.Model,
                car.Make
            FROM reservation r
            INNER JOIN customer c ON r.Customer_ID = c.Customer_ID
            INNER JOIN car ON r.Car_ID = car.Car_ID
            WHERE r.Reservation_ID = ?
        `, [req.params.id]);
        connection.release();
        
        if (reservation.length === 0) {
            return res.status(404).json({ success: false, message: 'Reservation not found' });
        }
        res.json({ success: true, data: reservation[0] });
    } catch (error) {
        console.error('Error fetching reservation:', error);
        res.status(500).json({ success: false, message: error.message });
    }
});

// POST - Create Reservation
router.post('/', async (req, res) => {
    try {
        const { Start_Date, End_Date, Customer_ID, Car_ID } = req.body;

        // Validation
        if (!Start_Date || !End_Date || !Customer_ID || !Car_ID) {
            return res.status(400).json({ success: false, message: 'All fields are required' });
        }

        if (new Date(End_Date) <= new Date(Start_Date)) {
            return res.status(400).json({ success: false, message: 'End Date must be after Start Date' });
        }

        const connection = await pool.getConnection();
        
        // Check car availability
        const [car] = await connection.query('SELECT * FROM car WHERE Car_ID = ?', [Car_ID]);
        if (!car[0].Availability) {
            connection.release();
            return res.status(400).json({ success: false, message: 'Car is not available' });
        }

        const [result] = await connection.query(
            'INSERT INTO reservation (Start_Date, End_Date, Customer_ID, Car_ID, Status) VALUES (?, ?, ?, ?, ?)',
            [Start_Date, End_Date, Customer_ID, Car_ID, 'ACTIVE']
        );
        
        connection.release();

        res.status(201).json({
            success: true,
            message: 'Reservation created successfully 📅',
            data: { Reservation_ID: result.insertId, Start_Date, End_Date, Customer_ID, Car_ID }
        });
    } catch (error) {
        console.error('Error creating reservation:', error);
        res.status(500).json({ success: false, message: error.message });
    }
});

// PUT - Update Reservation
router.put('/:id', async (req, res) => {
    try {
        const { Start_Date, End_Date, Status } = req.body;

        const connection = await pool.getConnection();
        await connection.query(
            'UPDATE reservation SET Start_Date = ?, End_Date = ?, Status = ? WHERE Reservation_ID = ?',
            [Start_Date, End_Date, Status, req.params.id]
        );
        connection.release();

        res.json({ success: true, message: 'Reservation updated successfully ✅' });
    } catch (error) {
        console.error('Error updating reservation:', error);
        res.status(500).json({ success: false, message: error.message });
    }
});

// DELETE - Reservation
router.delete('/:id', async (req, res) => {
    try {
        const connection = await pool.getConnection();
        
        // First delete related payments and invoices
        const [reservation] = await connection.query('SELECT * FROM reservation WHERE Reservation_ID = ?', [req.params.id]);
        
        if (reservation.length > 0) {
            // Delete invoices related to payments
            const [payments] = await connection.query('SELECT Payment_ID FROM payment WHERE Reservation_ID = ?', [req.params.id]);
            for (let payment of payments) {
                await connection.query('DELETE FROM invoice WHERE Payment_ID = ?', [payment.Payment_ID]);
            }
            // Delete payments
            await connection.query('DELETE FROM payment WHERE Reservation_ID = ?', [req.params.id]);
        }
        
        // Delete reservation
        await connection.query('DELETE FROM reservation WHERE Reservation_ID = ?', [req.params.id]);
        connection.release();

        res.json({ success: true, message: 'Reservation deleted successfully ✅' });
    } catch (error) {
        console.error('Error deleting reservation:', error);
        res.status(500).json({ success: false, message: error.message });
    }
});

module.exports = router;
