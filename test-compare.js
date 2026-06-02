const bcrypt = require('bcrypt');

async function testLogin() {
    try {
        const providedPassword = 'test1';
        const storedHash = '$2b$10$wXIV0ckpNmJXYas./GAhEeVRy6zGKbHYnx/dQSHaVVw0.5eXl0w8O';
        
        console.log('Provided password:', providedPassword);
        console.log('Stored hash:', storedHash);
        
        const match = await bcrypt.compare(providedPassword, storedHash);
        console.log('bcrypt.compare() result:', match);
    } catch (err) {
        console.error('Error:', err);
    }
}

testLogin();
