const express = require('express');
const path = require('path');
const app =express();
require('dotenv').config();
const PORT = process.env.PORT || 3000;

// require('./config/db').config();
const connectDB = require('./config/db');
connectDB();

const router = require('./routes/resourceRoutes');

app.use(express.json());

// app.get('/', (req,res)=>{
//     res.send('Hello Dinga!!');
// });

// app.use('/', router)

app.use(express.static(path.join(__dirname, "public")));

app.use(express.urlencoded({extended: true}))

app.use('/', router);

app.listen(PORT, ()=>{
    console.log(`app is running on http://localhost:${PORT}`);
    
})