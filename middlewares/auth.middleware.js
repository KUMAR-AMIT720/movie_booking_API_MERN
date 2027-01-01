const { badRequestResponse } = require("../utils/responsebody");


const validateSignupRequest = async (req , res , next)=>{
    if(!req.body.name){
        badRequestResponse.message = "user name was not mentioned";
        return res.status(400).json(badRequestResponse);
    }
    if(!req.body.email){
        badRequestResponse.message = "user email was not present";
        return res.status(500).json(badRequestResponse);
    }
    if(!req.body.password){
        badRequestResponse.message = "pass was not given by the user";
        return res.status(400).json(badRequestResponse);
    }

    next();
    }

    module.exports = {
        validateSignupRequest
    }