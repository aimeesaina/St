const mysql = require('mysql2');

const db = mysql.createConnection({
    host: 'localhost',
    user: "root",
    password: "",
    database: 'Rugom_Grobal_Technologies_Ltd'
});

db.connect((err) => {
    if (err) throw err;
    console.log('Deleting old users...');
    
    db.query('DELETE FROM users', (err) => {
        if (err) throw err;
        console.log('All users deleted');
        db.end();
    });
});
