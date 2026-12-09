const express = require("express");

// in modern we directly use app.use(express.urlencoded({extended:false})) for form data  to json & fro raw data app.use(express.json()) to json;
const bodyparser = require("body-parser");

const env = require("dotenv");
env.config(); // to initilize our .env file
// we can use it as : const PORT = process.env.PORT; then the value of port was assign to PORT.

const mongoose = require("mongoose");

const app = express();

//middlewares
app.use(express.json());
app.use(express.urlencoded({extended:false}));


app.get("/home",(req,res)=>{
     return res.json({
        success:true,
        message:"fetched home"
     })
})
app.listen(process.env.PORT,async()=>{
    console.log(`server started on port ${process.env.PORT}`);
    try{
        mongoose.connect(process.env.DB_URL) 
        console.log("connected to mongo");
    } catch (err) {
        console.log("not abel to connect to mongo",err)
    }
 });
   
