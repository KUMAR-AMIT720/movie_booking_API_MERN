const Theatre = require("../models/theatre.model");
const { successResponseBody, errorResponseBody, badRequestResponse } = require("../utils/responsebody");
const theatreService =require("../services/theatre.service");


const createTheatre = async (req , res) =>{
   try{
        const response = await theatreService.createTheatre(req.body);
        if(response.err){ // response.err => {err: err,code: 422}  agar throw error; hai tho response.err nahi hai
            errorResponseBody.err = response.err;
            errorResponseBody.message = "something went wrong from client side"
            return res.status(response.code).json(errorResponseBody);
        }
        successResponseBody.data = response;
        successResponseBody.message = "theatre created successfully";
        return res.status(201).json(successResponseBody);
    }catch(error){
        console.log(error);
        errorResponseBody.err = error;
        errorResponseBody.message = "something went wrong from server side";
        return res.status(500).json(errorResponseBody);
    }
};

const getTheatre = async (req,res)=>{
    try{
        const response = await theatreService.getTheatre(req.params.id);
    if(response.err){
        errorResponseBody.data = "id was wrong and not matched by any movie id";
        return res.status(response.code).json(errorResponseBody);
    }
    successResponseBody.message = "successfully fetched the data";
    successResponseBody.data = response ;
    return res.status(201).json(successResponseBody);
    }catch(error){
        console.log(error);
        errorResponseBody.err = error;
        return res.status(500).json(errorResponseBody);
    }
}

const getTheatres = async (req , res)=>{
    try{
        const response = await  theatreService.getAllTheatre(req.query);
        successResponseBody.data = response;
        successResponseBody.message = "successfully fetched all the theatres"; 
        return res.status(201).json(successResponseBody);
    }catch(error){
        console.log(error);
        errorResponseBody.err = error;
        return res.status(500).json(errorResponseBody);
    }
}

 const destroy = async (req , res)=>{
    try{
        const response = await theatreService.deleteTheatre(req.params.id);
        if(response.err){
            badRequestResponse.err = response.err;
            return res.status(response.code).json(badRequestResponse);
        }
        successResponseBody.data = response;
        successResponseBody.message = "the theatre get successfully deleted";
        return res.status(200).json(successResponseBody);
    }catch(error){
        console.log(error);
        errorResponseBody.err = response.error;
        errorResponseBody.message = "due to server side fault theatre was not deleted";
        return res.status(500).json(errorResponseBody);
    }
 }


 const updateMovies = async (req , res)=>{
    try{
        const response = await theatreService.updateMoviesInTheatre(
            req.params.id , 
            req.body.movieIds , 
            req.body.insert
        );
        if(response.err){
            errorResponseBody.err = response.err ;
            return res.status(response.code).json(errorResponseBody);
        }
        successResponseBody.data = response;
        successResponseBody.message = "successfully updated movies in the theatre";
        return res.status(200).json(successResponseBody);
    }catch(error){
        console.log(error);
        errorResponseBody.err = error;
        return res.status(500).json(errorResponseBody);
    }
 }

const update = async (req , res)=>{
    try{
    const response = await theatreService.updateTheatre(req.params.id , req.body);
    if(response.err){
        errorResponseBody.error = response.err;
        return res.status(response.code).json(errorResponseBody);
    }
    successResponseBody.data = response;
    successResponseBody.message = "successfully updated the theatre ";
    return res.status(200).json(successResponseBody);
    }catch(error){
      console.log(error);
      errorResponseBody.err = error;
      return res.status(500).json(errorResponseBody);
    }
}

const getMovies = async (req , res)=>{
    try{
        const response = await theatreService.getMoviesInTheatre(req.params.id);
        if(response.err){
            errorResponseBody.err = response.err;
            return res.status(response.code).json(errorResponseBody);
        }
        successResponseBody.message = "the movies in the theatre was succesfully fetched";
        successResponseBody.data = response;
        return res.status(200).json(successResponseBody);
    }catch(error){
        errorResponseBody.err = error;
        return res.status(500).json(errorResponseBody);
    }  
}


const checkMovie = async (req,res)=>{
    try{
   const response = await theatreService.checkMovieInATheatre(  req.params.movieId ,req.params.theatreId);
      if(response.err){
        errorResponseBody.err = response.err ;
        return res.status(response.code).json(errorResponseBody);
      }
      if(response == true){
        successResponseBody.data = response ;
        successResponseBody.message = " successfully checked that movie is present in the  given theatre";
      }else{
        successResponseBody.data = response ;
        successResponseBody.message = " successfully checked that movie is not present in the  given theatre";
      }
      
      return res.status(200).json(successResponseBody);
    }catch(error){
        errorResponseBody.err = error;
        return res.status(500).json(errorResponseBody);
    }
} 
module.exports ={
    createTheatre,
    getTheatre,
    getTheatres,
    destroy,
    updateMovies,
    update,
    getMovies,
    checkMovie
}