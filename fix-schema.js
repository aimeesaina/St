const mysql = require('mysql2');

const db = mysql.createConnection({
    host: 'localhost',
    user: "root",
    password: "",
    database: 'Rugom_Grobal_Technologies_Ltd'
});

db.connect((err) => {
    if (err) throw err;
    console.log('Checking table schema...');
    
    db.query('DESCRIBE users', (err, results) => {
        if (err) throw err;
        console.log('Current users table schema:');
        results.forEach(field => {
            console.log(`Field: ${field.Field}, Type: ${field.Type}, Null: ${field.Null}`);
        });
        
        // Alter the password column to be larger
        console.log('\nAltering password column to VARCHAR(255)...');
        db.query('ALTER TABLE users MODIFY password VARCHAR(255)', (alterErr) => {
            if (alterErr) throw alterErr;
            console.log('Password column altered successfully');
            db.end();
        });
    });
});
