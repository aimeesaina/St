const mysql = require('mysql2');

const db = mysql.createConnection({
    host: 'localhost',
    user: "root",
    password: "",
    database: 'Rugom_Grobal_Technologies_Ltd'
});

db.connect((err) => {
    if (err) throw err;
    console.log('Connected to database');
    
    db.query('SELECT username, password FROM users LIMIT 5', (err, results) => {
        if (err) throw err;
        console.log('Users in database:');
        results.forEach(user => {
            console.log(`Username: ${user.username}, Password hash: ${user.password.substring(0, 50)}...`);
        });
        db.end();
    });
});
