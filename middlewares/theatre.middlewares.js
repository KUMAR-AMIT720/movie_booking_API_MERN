const Theatre = require("../models/theatre.model");

const {badRequestResponse, errorResponseBody} = require("../utils/responsebody");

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

const validateUpdateMoviesRequest = async (req , res ,next) => {
    // validation of insert parameter
    if(req.body.insert === undefined ){   // is inser parameter is present or not 
        errorResponseBody.message = " insert parameter is not present";
        return res.status(400).json(errorResponseBody);
    }

    // validation of moviesId parameter
    if(!req.body.movieIds){
        errorResponseBody.message = " movieIds parameter is not present";
        return res.status(400).json(errorResponseBody);
    }

    // validation of data type of movieId
    if(!(req.body.movieIds instanceof Array)){
        errorResponseBody.message = "Expected array of movies but found something else"
        return res.status(400).json(errorResponseBody);
    }
  // validate moviesIds are empty or not
    if(req.body.movieIds.length <= 0){
        errorResponseBody.message = " no movies  is  present";
        return res.status(400).json(errorResponseBody);
    }

    next();
}

module.exports = {
    validatecreaterequest ,
   validateUpdateMoviesRequest
}