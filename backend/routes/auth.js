const express = require('express');
const router = express.Router();
const pool = require('../config');

// POST - Login
router.post('/login', async (req, res) => {
    try {
        const { Email, Password } = req.body;
        if (!Email || !Password) {
            return res.status(400).json({ success: false, message: 'Email and Password required' });
        }

        const connection = await pool.getConnection();
        const [users] = await connection.query(
            'SELECT Customer_ID, Name, Email, Phone, Address, License_Number, Profile_Image, Role FROM customer WHERE Email = ? AND Password = ?',
            [Email, Password]
        );
        connection.release();

        if (users.length === 0) {
            return res.status(401).json({ success: false, message: 'Invalid credentials' });
        }

        res.json({ success: true, message: 'Login successful', data: users[0] });
    } catch (error) {
        console.error('Login error:', error);
        res.status(500).json({ success: false, message: error.message });
    }
});

// POST - Register
router.post('/register', async (req, res) => {
    try {
        const { Name, Email, Phone, Address, License_Number, Password } = req.body;
        if (!Name || !Email || !Password) {
            return res.status(400).json({ success: false, message: 'Name, Email, and Password are required' });
        }

        const connection = await pool.getConnection();
        const [existing] = await connection.query('SELECT * FROM customer WHERE Email = ?', [Email]);
        if (existing.length > 0) {
            connection.release();
            return res.status(400).json({ success: false, message: 'Email already registered' });
        }

        const [result] = await connection.query(
            `INSERT INTO customer (Name, Email, Phone, Address, License_Number, Password, Role)
             VALUES (?, ?, ?, ?, ?, ?, 'customer')`,
            [Name, Email, Phone || null, Address || null, License_Number || null, Password]
        );
        connection.release();

        res.status(201).json({
            success: true,
            message: 'Registration successful',
            data: { Customer_ID: result.insertId, Name, Email, Role: 'customer' }
        });
    } catch (error) {
        console.error('Register error:', error);
        res.status(500).json({ success: false, message: error.message });
    }
});

module.exports = router;
