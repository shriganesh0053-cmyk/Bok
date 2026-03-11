const express = require('express');
const axios = require('axios');
const cors = require('cors');
const app = express();

app.use(cors());
app.use(express.json());

// कैप्चा फेच करने का एंडपॉइंट
app.get('/get-captcha', async (req, res) => {
    try {
        const response = await axios.get("https://www.irctc.co.in/eticketing/protected/mapps1/captchaImage", {
            responseType: 'arraybuffer',
            headers: { 'User-Agent': 'Mozilla/5.0' }
        });
        const base64 = Buffer.from(response.data, 'binary').toString('base64');
        res.json({ image: `data:image/png;base64,${base64}` });
    } catch (error) {
        res.status(500).json({ error: "Captcha fetch failed" });
    }
});

app.post('/book', async (req, res) => {
    // आपकी बुकिंग लॉजिक यहाँ रहेगी
    res.json({ status: "SUCCESS", message: "Data Received" });
});

module.exports = app;
