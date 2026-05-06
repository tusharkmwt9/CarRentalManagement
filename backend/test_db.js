const mysql = require('mysql2/promise');
const fs = require('fs');
const path = require('path');

async function setupDB() {
    try {
        // Connect without database to create it
        const connection = await mysql.createConnection({
            host: 'localhost',
            user: 'root',
            password: 'root'
        });
        
        console.log('Connected to MySQL server.');
        
        await connection.query('CREATE DATABASE IF NOT EXISTS car_rental_db;');
        console.log('Database created or already exists.');
        
        await connection.query('USE car_rental_db;');
        
        const schemaPath = path.join(__dirname, '../database/schema.sql');
        const schema = fs.readFileSync(schemaPath, 'utf8');
        
        // Execute schema statements
        // Split by ';' taking care of potential comments
        const statements = schema.split(';').map(s => s.trim()).filter(s => s.length > 0);
        for (const statement of statements) {
            await connection.query(statement);
        }
        
        console.log('Schema loaded successfully.');
        await connection.end();
    } catch (error) {
        console.error('Error connecting to DB or executing schema:', error);
    }
}

setupDB();
