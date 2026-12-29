const express = require("express");

// in modern we directly use app.use(express.urlencoded({extended:false})) for form data  to json & fro raw data app.use(express.json()) to json;
// const bodyparser = require("body-parser");

const env = require("dotenv");
env.config(); // to initilize our .env file
// we can use it as : const PORT = process.env.PORT; then the value of port was assign to PORT.

const mongoose = require("mongoose");
// const Movie=require("./models/movies.model.js");
const app = express();


const MovieRoutes = require("./routes/movie.routes.js");
const theatreroutes = require("./routes/theatre.routes.js");
const userRoutes = require("./routes/auth.routes.js")

//middlewares
app.use(express.json());
app.use(express.urlencoded({extended:false}));

// as this gives which cmd  of mongoose was run to find the given data in terminal
// to fetch the theatre by movieId we run this cmd :
//  theatres.find({ movies: { '$all': [ ObjectId("6b1a8cd57010123a9d36d22a") ] } }, {}) AND this is shown in terminal dur to this mongoose.set("debug",true);
mongoose.set("debug",true);

// invoking movies routes
MovieRoutes(app);
theatreroutes(app);
userRoutes(app);



app.listen(process.env.PORT,async()=>{
    console.log(`server started on port ${process.env.PORT}`);
    try{
        await mongoose.connect(process.env.DB_URL) 
        console.log("connected to mongo");
        // await Movie.create({
        //     name:"bachan pandey",
        //     description:"comedy masala movie",
        //     casts:["akshay kumar","kritis senon","rampal yadav"],
        //     director:"mohamad musab",
        //     trailerUrl:"https://youtu.be/0SIpWsSheTo",
        //     language:"hindi",
        //     releasedate:"01/03/2004",
        //     releasestatus:"RELEASED"
        // });
    } catch (err) {
        console.log("not abel to connect to mongo",err)
    }
 });
   
