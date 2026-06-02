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
    
    db.query('SELECT username, password, LENGTH(password) as passLen FROM users WHERE username = "test1"', (err, results) => {
        if (err) throw err;
        if (results.length > 0) {
            const user = results[0];
            console.log(`Username: ${user.username}`);
            console.log(`Password length: ${user.passLen}`);
            console.log(`Full password hash: ${user.password}`);
        }
        db.end();
    });
});
