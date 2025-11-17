const axios = require('axios');

async function sendTest() {
  try {
    const res = await axios.post('http://localhost:5000/notify', {
      to: 'user@example.com',
      title: 'Test Notification',
      body: 'This is a test notification for Figure 10'
    }, { timeout: 5000 });

    console.log('Notification response:', res.data);
  } catch (err) {
    console.error('Notification error:', err.message || err);
    process.exit(1);
  }
}

sendTest();