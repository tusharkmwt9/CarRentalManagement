const mysql = require('mysql2/promise');

async function migrate() {
    const connection = await mysql.createConnection({
        host: 'localhost',
        user: 'root',
        password: 'root',
        database: 'car_rental_db',
        multipleStatements: true
    });

    console.log('Connected. Running migration...');

    // Helper: add column only if it doesn't exist
    async function addColumn(table, column, definition) {
        const [rows] = await connection.query(
            `SELECT COUNT(*) AS cnt FROM INFORMATION_SCHEMA.COLUMNS WHERE TABLE_SCHEMA = 'car_rental_db' AND TABLE_NAME = ? AND COLUMN_NAME = ?`,
            [table, column]
        );
        if (rows[0].cnt === 0) {
            await connection.query(`ALTER TABLE \`${table}\` ADD COLUMN \`${column}\` ${definition}`);
            console.log(`Added ${table}.${column}`);
        } else {
            console.log(`SKIP (exists): ${table}.${column}`);
        }
    }

    // Customer table additions
    await addColumn('customer', 'License_Number', "VARCHAR(50) DEFAULT NULL");
    await addColumn('customer', 'Profile_Image', "VARCHAR(255) DEFAULT NULL");
    await addColumn('customer', 'Role', "VARCHAR(20) DEFAULT 'customer'");
    await addColumn('customer', 'Password', "VARCHAR(255) DEFAULT 'password123'");

    // Car table additions
    await addColumn('car', 'Image_URL', "VARCHAR(500) DEFAULT NULL");
    await addColumn('car', 'Description', "TEXT DEFAULT NULL");
    await addColumn('car', 'Category', "VARCHAR(50) DEFAULT 'Standard'");
    await addColumn('car', 'Horsepower', "INT DEFAULT NULL");
    await addColumn('car', 'Fuel_Type', "VARCHAR(30) DEFAULT 'Gasoline'");
    await addColumn('car', 'Transmission', "VARCHAR(30) DEFAULT 'Automatic'");

    // Create admin user if not exists
    const [existing] = await connection.query("SELECT * FROM customer WHERE Email = 'Tushar@garage.com'");
    if (existing.length === 0) {
        await connection.query(
            `INSERT INTO customer (Name, Email, Phone, Address, License_Number, Role, Password)
             VALUES ('Tushar', 'Tushar@garage.com', '9876543210', 'Mumbai, India', 'IND-TH-001', 'admin', 'Admin123')`
        );
        console.log('Created admin user');
    } else {
        console.log('Admin user already exists');
    }

    // Update existing customers to have customer role
    await connection.query("UPDATE customer SET Role = 'customer' WHERE Role IS NULL OR Role = ''");

    // Insert iconic cars if not present
    const [iconicCheck] = await connection.query("SELECT COUNT(*) as cnt FROM car WHERE Model LIKE '%Boss 429%'");
    if (iconicCheck[0].cnt === 0) {
        // Clear old data in proper order
        await connection.query("DELETE FROM invoice");
        await connection.query("DELETE FROM payment");
        await connection.query("DELETE FROM reservation");
        await connection.query("DELETE FROM car");
        
        await connection.query(`
            INSERT INTO car (Model, Make, Year, Availability, Daily_Rate, Image_URL, Description, Category, Horsepower, Fuel_Type, Transmission) VALUES
            ('Mustang Boss 429 - John Wick Edition', 'Ford', 1969, TRUE, 450.00,
             'https://images.unsplash.com/photo-1584345604476-8ec5f82d718d?w=600',
             'The legendary 1969 Ford Mustang Boss 429 - as driven by Kartik in the city. 7.0L V8 engine, menacing black finish, pure American muscle.',
             'Legendary', 375, 'Gasoline', 'Manual'),

            ('Batmobile Tumbler', 'Wayne Enterprises', 2005, TRUE, 999.00,
             'https://images.unsplash.com/photo-1612825173281-9a193378527e?w=600',
             'The Dark Knight''s urban assault vehicle. Jet engine powered, armored hull, stealth mode capable.',
             'Legendary', 1500, 'Jet Fuel', 'Automatic'),

            ('Supra MK4 Turbo', 'Toyota', 1998, TRUE, 350.00,
             'https://images.unsplash.com/photo-1626668893632-6f3a4466d22f?w=600',
             'The iconic 2JZ-GTE powered beast. 0-60 in 4.6 seconds. The car that made Paul Walker immortal.',
             'Legendary', 320, 'Gasoline', 'Manual'),

            ('GT-R R34 Skyline', 'Nissan', 1999, TRUE, 380.00,
             'https://images.unsplash.com/photo-1544636331-e26879cd4d9b?w=600',
             'Godzilla. The RB26DETT twin-turbo inline-6. ATTESA E-TS AWD. The ultimate JDM icon.',
             'Legendary', 276, 'Gasoline', 'Manual'),

            ('Challenger SRT Hellcat', 'Dodge', 2023, TRUE, 280.00,
             'https://images.unsplash.com/photo-1618843479313-40f8afb4b4d8?w=600',
             'Supercharged 6.2L HEMI V8 producing 717 horsepower. Raw, unfiltered American muscle.',
             'Muscle', 717, 'Gasoline', 'Automatic'),

            ('911 GT3 RS', 'Porsche', 2024, TRUE, 520.00,
             'https://images.unsplash.com/photo-1614162118616-ec21d7b5b908?w=600',
             'Track-bred precision. 4.0L flat-six naturally aspirated. 518 HP of surgical engineering.',
             'Sport', 518, 'Gasoline', 'PDK'),

            ('Aventador SVJ', 'Lamborghini', 2022, TRUE, 750.00,
             'https://images.unsplash.com/photo-1544636331-e26879cd4d9b?w=600',
             'V12 masterpiece. 770 HP. ALA 2.0 active aerodynamics. Pure Italian fury.',
             'Exotic', 770, 'Gasoline', 'Automatic'),

            ('Camaro ZL1 1LE', 'Chevrolet', 2023, TRUE, 220.00,
             'https://images.unsplash.com/photo-1552519507-da3b142c6e3d?w=600',
             'Supercharged 6.2L LT4 V8. Track-focused. The muscle car that embarrasses supercars.',
             'Muscle', 650, 'Gasoline', 'Manual'),

            ('M3 Competition', 'BMW', 2024, TRUE, 195.00,
             'https://images.unsplash.com/photo-1617814076367-b759c7d7e738?w=600',
             'Twin-turbo 3.0L inline-6. xDrive AWD. The quintessential sports sedan, redefined.',
             'Sport', 503, 'Gasoline', 'Automatic'),

            ('Corvette Z06', 'Chevrolet', 2024, TRUE, 400.00,
             'https://images.unsplash.com/photo-1547744152-14d985cb937f?w=600',
             'Flat-plane crank 5.5L V8. 670 HP. Mid-engine revolution. America''s supercar.',
             'Sport', 670, 'Gasoline', 'Automatic'),

            ('Charger R/T', 'Dodge', 1970, TRUE, 320.00,
             'https://images.unsplash.com/photo-1590362891991-f776e747a588?w=600',
             'Dominic Toretto''s ride. 440 Magnum V8. The car that started a billion-dollar franchise.',
             'Legendary', 375, 'Gasoline', 'Manual'),

            ('F-150 Raptor R', 'Ford', 2024, TRUE, 250.00,
             'https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?w=600',
             'Supercharged 5.2L V8 from the GT500. 700 HP desert-dominating truck.',
             'Truck', 700, 'Gasoline', 'Automatic')
        `);
        console.log('Inserted iconic car fleet');
    } else {
        console.log('Iconic cars already exist');
    }

    console.log('Migration complete!');
    await connection.end();
}

migrate().catch(console.error);
