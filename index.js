// import Express library and activate it
import express from "express";
  

const app = express();
// publish our static frontend files
app.use('/',express.static('./public')) 

// publish the current datetime as an API endpoint
app.get("/api/datetime", (req, res) => { 
    res.send({
        datetime: new Date()
    }) 
}); 


app.get("/api/ethereum", async (req, res) => { 

    const d = new Date()
    d.setMonth(d.getMonth() - 2)	


        let url = new URL('https://rest.coinapi.io/v1/exchangerate/ETH/CAD/history')
        url.searchParams.set('apikey', process.env.APIKEY )
        url.searchParams.set('period_id', '1DAY')  
        url.searchParams.set('time_start', d.toISOString() )  
        url.searchParams.set('limit', 31)  

    const response = await fetch(url.href)
    const data = await response.json()   


    res.send(data) 
}); 


// Start Express
app.listen(process.env.PORT, () => { 
    console.log(`Express is now Live.`) 
    console.log(`Public URL: `+ process.env.PUBLIC_URL)
}); 
