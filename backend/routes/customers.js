const express = require('express');
const router = express.Router();
const pool = require('../config');

// GET - All Customers
router.get('/', async (req, res) => {
    try {
        const connection = await pool.getConnection();
        const [customers] = await connection.query(
            'SELECT Customer_ID, Name, Email, Phone, Address, License_Number, Profile_Image, Role, Created_Date FROM customer ORDER BY Customer_ID DESC'
        );
        connection.release();
        res.json({ success: true, data: customers });
    } catch (error) {
        console.error('Error fetching customers:', error);
        res.status(500).json({ success: false, message: error.message });
    }
});

// GET - Customer by ID
router.get('/:id', async (req, res) => {
    try {
        const connection = await pool.getConnection();
        const [customer] = await connection.query(
            'SELECT Customer_ID, Name, Email, Phone, Address, License_Number, Profile_Image, Role, Created_Date FROM customer WHERE Customer_ID = ?',
            [req.params.id]
        );
        connection.release();
        
        if (customer.length === 0) {
            return res.status(404).json({ success: false, message: 'Customer not found' });
        }
        res.json({ success: true, data: customer[0] });
    } catch (error) {
        console.error('Error fetching customer:', error);
        res.status(500).json({ success: false, message: error.message });
    }
});

// POST - Create Customer
router.post('/', async (req, res) => {
    try {
        const { Name, Address, Phone, Email, License_Number, Profile_Image, Password } = req.body;

        if (!Name || !Email) {
            return res.status(400).json({ success: false, message: 'Name and Email are required' });
        }

        const connection = await pool.getConnection();
        const [result] = await connection.query(
            `INSERT INTO customer (Name, Address, Phone, Email, License_Number, Profile_Image, Password, Role)
             VALUES (?, ?, ?, ?, ?, ?, ?, 'customer')`,
            [Name, Address, Phone, Email, License_Number || null, Profile_Image || null, Password || 'password123']
        );
        connection.release();

        res.status(201).json({
            success: true,
            message: 'Customer created successfully',
            data: { Customer_ID: result.insertId, Name, Address, Phone, Email, License_Number, Profile_Image, Role: 'customer' }
        });
    } catch (error) {
        console.error('Error creating customer:', error);
        res.status(500).json({ success: false, message: error.message });
    }
});

// PUT - Update Customer
router.put('/:id', async (req, res) => {
    try {
        const { Name, Address, Phone, Email, License_Number, Profile_Image } = req.body;

        const connection = await pool.getConnection();
        await connection.query(
            'UPDATE customer SET Name = ?, Address = ?, Phone = ?, Email = ?, License_Number = ?, Profile_Image = ? WHERE Customer_ID = ?',
            [Name, Address, Phone, Email, License_Number, Profile_Image, req.params.id]
        );
        connection.release();

        res.json({ success: true, message: 'Customer updated successfully' });
    } catch (error) {
        console.error('Error updating customer:', error);
        res.status(500).json({ success: false, message: error.message });
    }
});

// DELETE - Customer
router.delete('/:id', async (req, res) => {
    try {
        const connection = await pool.getConnection();
        await connection.query('DELETE FROM customer WHERE Customer_ID = ?', [req.params.id]);
        connection.release();

        res.json({ success: true, message: 'Customer deleted successfully' });
    } catch (error) {
        console.error('Error deleting customer:', error);
        res.status(500).json({ success: false, message: error.message });
    }
});

module.exports = router;
