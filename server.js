// import Express library and activate it
import express from "express";
const app = express();

// import path module to help with file paths
import path from 'path';

// Serve static files from the 'public' folder
app.use(express.static('public'))

// On Vercel, point the root url (/) to index.html explicitly
if (process.env.VERCEL) {
    app.get('/', (req, res) => {
        res.sendFile(path.join(process.cwd(), 'public', 'index.html'))
    })
}

// publish the current datetime as an API endpoint
app.get("/api/datetime", (req, res) => {
    res.send({
        datetime: new Date()
    })
});


app.get("/api/ethereum", async (req, res) => {
    const apiKey = process.env.APIKEY;
    if (!apiKey) {
        console.error('CoinAPI is not configured. Set the APIKEY environment variable.');
        return res.status(503).json({ error: 'Ethereum price data is unavailable.' });
    }

    const today = new Date();
    const monthAgo = new Date(today);
    monthAgo.setMonth(monthAgo.getMonth() - 1);

    const url = new URL('https://rest.coinapi.io/v1/exchangerate/ETH/CAD/history');
    url.searchParams.set('period_id', '1DAY');
    url.searchParams.set('time_start', monthAgo.toISOString());
    url.searchParams.set('time_end', today.toISOString());
    url.searchParams.set('limit', 31);

    try {
        const response = await fetch(url, { headers: { 'X-CoinAPI-Key': apiKey } });
        if (response.ok) {
            const data = await response.json();
            if (Array.isArray(data)) {
                return res.json(data);
            }
            console.error('CoinAPI returned an unexpected price history response.');
        } else {
            console.error(`CoinAPI price history request failed with HTTP ${response.status}.`);
        }
    } catch (error) {
        console.error('Could not read CoinAPI price history:', error.message);
    }

    return res.status(502).json({ error: 'Ethereum price data is unavailable.' });
});


const port = 3000
// Start Express
app.listen(port, () => {
    console.log(`Express is Live at http://localhost:${port}`);
}); 
