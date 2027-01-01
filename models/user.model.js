const mongoose = require("mongoose");
const bcrypt = require("bcrypt");
const userschema = new mongoose.Schema({
    name:{
        type:String,
        required:true,
        unique:true
    },
    email :{
        type:String,
        require:true,
        unique:true,
        match:[ /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/ , "Please fill a valid email"],
        lowercase:true,
        trim:true
    },
    password:{
        type:String,
        required:true,
        minLength:10
    },
    userRole:{
        type: String,
        required:true,
        default:"CUSTOMER"
    },
    userStatus:{
        type:String,
        required:true,
        default:"APPROVED"
    }
},{timestamps:true});

// this is mongoose  middleware which executes before save an document as just after the await user.create(data);
userschema.pre("save",async function (){
    const hash = await bcrypt.hash(this.password , 10);
    this.password = hash;
   
});
const User = mongoose.model("User",userschema);

module.exports = User;