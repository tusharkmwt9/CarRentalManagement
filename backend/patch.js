const mysql = require('mysql2/promise');
async function patch() {
    const c = await mysql.createConnection({ host:'localhost', user:'root', password:'root', database:'car_rental_db' });

    // Remove old admin
    await c.query("DELETE FROM customer WHERE Email = 'admin@garage.com'");

    // Add 3 admin users
    const admins = [
        ['TusharK', 'tushar@garage.com', '555-001-0001', 'Garage HQ', 'ADM-TK-001', 'admin', 'Admin123'],
        ['GouravS', 'gourav@garage.com', '555-002-0002', 'Garage HQ', 'ADM-GS-002', 'admin', 'Admin123'],
        ['VishalC', 'vishal@garage.com', '555-003-0003', 'Garage HQ', 'ADM-VC-003', 'admin', 'Admin123'],
    ];
    for (const a of admins) {
        const [ex] = await c.query('SELECT * FROM customer WHERE Email = ?', [a[1]]);
        if (ex.length === 0) {
            await c.query('INSERT INTO customer (Name,Email,Phone,Address,License_Number,Role,Password) VALUES (?,?,?,?,?,?,?)', a);
            console.log('Created admin:', a[0]);
        } else {
            console.log('Admin exists:', a[0]);
        }
    }

    // Remove 911 GT3 RS
    await c.query("DELETE FROM car WHERE Model LIKE '%911 GT3%'");
    console.log('Removed 911 GT3 RS');

    // Update John Wick car image to a proper Mustang photo
    await c.query(
        "UPDATE car SET Image_URL = 'https://images.unsplash.com/photo-1494976388531-d1058494cdd8?w=600' WHERE Model LIKE '%Boss 429%'"
    );
    console.log('Updated John Wick car image');

    console.log('Patch complete!');
    await c.end();
}
patch().catch(console.error);
