async function testEvents() {
    try {
        const response = await fetch('http://localhost:5000/api/events');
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

testEvents();
