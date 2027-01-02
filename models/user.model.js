const mongoose = require("mongoose");
const bcrypt = require("bcrypt");
const { USER_ROLE , USER_STATUS} = require("../utils/constants");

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
        enum:[USER_ROLE.customer, USER_ROLE.admin , USER_ROLE.client],
        default:USER_ROLE.customer
    },
    userStatus:{
        type:String,
        required:true,
        enum:[USER_STATUS.approved , USER_STATUS.pending , USER_STATUS.rejected],
        default:USER_STATUS.approved
    }
},{timestamps:true});

// this is mongoose  middleware which executes before save an document as just after the await user.create(data);
userschema.pre("save",async function (){
    const hash = await bcrypt.hash(this.password , 10);
    this.password = hash;
   
});
const User = mongoose.model("User",userschema);

module.exports = User;