const connectToDb = require('./connection')
const express = require('express')
const app = express();
const cors = require('cors')

app.use(cors())
app.use(express.json())


app.get('/', async (req,res)=>{
        let d = await connectToDb();
        let data = await d.find({}).toArray()
        console.log(data)
        res.send(data);
})

app.listen(6500)
