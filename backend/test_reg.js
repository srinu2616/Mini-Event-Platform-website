async function testRegister() {
    try {
        const response = await fetch('http://localhost:5000/api/auth/register', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({
                username: 'debugUser_' + Date.now(),
                email: 'debug_' + Date.now() + '@test.com',
                password: 'password123'
            })
        });

        const text = await response.text();
        console.log('Status:', response.status);
        try {
            const data = JSON.parse(text);
            console.log('Response:', data);
        } catch (e) {
            console.log('Response Text:', text);
        }
    } catch (error) {
        console.log('Error:', error.message);
    }
}

testRegister();
