const bcrypt = require('bcrypt');

async function testBcrypt() {
    try {
        const password = 'test1';
        const saltRounds = 10;
        
        // Hash the password
        const hash = await bcrypt.hash(password, saltRounds);
        console.log('Original password:', password);
        console.log('Generated hash:', hash);
        
        // Compare password with hash
        const match = await bcrypt.compare(password, hash);
        console.log('Password match result:', match);
        
        // Test with wrong password
        const wrongMatch = await bcrypt.compare('wrongpass', hash);
        console.log('Wrong password match result:', wrongMatch);
    } catch (err) {
        console.error('Error:', err);
    }
}

testBcrypt();
