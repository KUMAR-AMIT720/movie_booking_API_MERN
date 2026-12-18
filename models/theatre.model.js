const mongoose = require("mongoose");
// this schema defines schema of theater resource to be stored in db. 
const theatreSchema = new mongoose.Schema({
     name :{
        type:String,
        required:true,
        minLength:5
     },
     description:String,
     city:{
        type:String,
        required:true
     },
     pincode:{
        type:Number,
        required:true
     },
     address:String,
     movies:{
      type:[mongoose.Schema.Types.ObjectId], //square bracket because we have multiple movie , and its shows its store in array.
      ref:"Movie"
     }

},{timestamps:true});
// here a new collection was formed with name Theatre And  multiple document is stored in this collection following the theatreschema.
const Theatre = mongoose.model("Theatre" , theatreSchema);

module.exports = Theatre;