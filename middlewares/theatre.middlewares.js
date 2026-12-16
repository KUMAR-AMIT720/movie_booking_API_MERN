const Theatre = require("../models/theatre.model");

const {badRequestResponse} = require("../utils/responsebody");

const validatecreaterequest = async (req , res , next) => {
    // validate theatre name
    if(!req.body.name){
        badRequestResponse.err = "the name of the error was not available or may not stisfyed the data guide";
        return res.status(400).json(badRequestResponse);
    }

    // validate city
    if(!req.body.city){
       badRequestResponse.err = "the city of the error was not available";
        return res.status(400).json(badRequestResponse);
    }

    // validation of pincode
    if(!req.body.pincode){
        badRequestResponse.err = "the pincode of the error was not available";
        return res.status(400).json(badRequestResponse);
    }

    next();
}



module.exports = {
    validatecreaterequest
}