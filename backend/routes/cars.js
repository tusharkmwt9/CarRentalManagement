const express = require('express');
const router = express.Router();
const pool = require('../config');

// GET - All Cars
router.get('/', async (req, res) => {
    try {
        const connection = await pool.getConnection();
        const [cars] = await connection.query('SELECT * FROM car ORDER BY Car_ID DESC');
        connection.release();
        res.json({ success: true, data: cars });
    } catch (error) {
        console.error('Error fetching cars:', error);
        res.status(500).json({ success: false, message: error.message });
    }
});

// GET - Car by ID
router.get('/:id', async (req, res) => {
    try {
        const connection = await pool.getConnection();
        const [car] = await connection.query('SELECT * FROM car WHERE Car_ID = ?', [req.params.id]);
        connection.release();
        
        if (car.length === 0) {
            return res.status(404).json({ success: false, message: 'Car not found' });
        }
        res.json({ success: true, data: car[0] });
    } catch (error) {
        console.error('Error fetching car:', error);
        res.status(500).json({ success: false, message: error.message });
    }
});

// GET - Available Cars Only
router.get('/available/list', async (req, res) => {
    try {
        const connection = await pool.getConnection();
        const [cars] = await connection.query('SELECT * FROM car WHERE Availability = TRUE ORDER BY Car_ID DESC');
        connection.release();
        res.json({ success: true, data: cars });
    } catch (error) {
        console.error('Error fetching available cars:', error);
        res.status(500).json({ success: false, message: error.message });
    }
});

// POST - Create Car
router.post('/', async (req, res) => {
    try {
        const { Model, Make, Year, Availability, Daily_Rate, Image_URL, Description, Category, Horsepower, Fuel_Type, Transmission } = req.body;

        if (!Model || !Make || !Year) {
            return res.status(400).json({ success: false, message: 'Model, Make, and Year are required' });
        }

        const connection = await pool.getConnection();
        const [result] = await connection.query(
            `INSERT INTO car (Model, Make, Year, Availability, Daily_Rate, Image_URL, Description, Category, Horsepower, Fuel_Type, Transmission)
             VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
            [Model, Make, Year, Availability !== false, Daily_Rate, Image_URL || null, Description || null,
             Category || 'Standard', Horsepower || null, Fuel_Type || 'Gasoline', Transmission || 'Automatic']
        );
        connection.release();

        res.status(201).json({
            success: true,
            message: 'Car added to fleet',
            data: { Car_ID: result.insertId, Model, Make, Year, Daily_Rate }
        });
    } catch (error) {
        console.error('Error creating car:', error);
        res.status(500).json({ success: false, message: error.message });
    }
});

// PUT - Update Car
router.put('/:id', async (req, res) => {
    try {
        const { Model, Make, Year, Availability, Daily_Rate, Image_URL, Description, Category, Horsepower, Fuel_Type, Transmission } = req.body;

        const connection = await pool.getConnection();
        await connection.query(
            `UPDATE car SET Model=?, Make=?, Year=?, Availability=?, Daily_Rate=?, Image_URL=?, Description=?, Category=?, Horsepower=?, Fuel_Type=?, Transmission=? WHERE Car_ID=?`,
            [Model, Make, Year, Availability, Daily_Rate, Image_URL, Description, Category, Horsepower, Fuel_Type, Transmission, req.params.id]
        );
        connection.release();

        res.json({ success: true, message: 'Car updated successfully' });
    } catch (error) {
        console.error('Error updating car:', error);
        res.status(500).json({ success: false, message: error.message });
    }
});

// DELETE - Car
router.delete('/:id', async (req, res) => {
    try {
        const connection = await pool.getConnection();
        await connection.query('DELETE FROM car WHERE Car_ID = ?', [req.params.id]);
        connection.release();

        res.json({ success: true, message: 'Car removed from fleet' });
    } catch (error) {
        console.error('Error deleting car:', error);
        res.status(500).json({ success: false, message: error.message });
    }
});

module.exports = router;
