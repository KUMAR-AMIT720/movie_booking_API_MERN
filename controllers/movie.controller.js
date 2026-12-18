
const { response } = require("express");
const Movie=require("../models/movies.model");

const movieService = require("../services/movie.service");

const {
    errorResponseBody,
    successResponseBody
} = require("../utils/responsebody");
//-------------------------------------------------------------------------------------
/*
const errorResponseBody = {
    err:{},
    data:{},
    message:"something went wrong canot process the request",
    success:  false
};

const successResponseBody = {
    success:true,
    error:{},
    message:"successfully processed the request",
    data: {} 
};
 */

//---------------------------------------------------------------------------------------

const createMovie = async (req,res)=>{
        try{
            
            const response = await movieService.createMovie(req.body);
            //added for validation error 
            if(response.err){
                errorResponseBody.err = response.err;
                errorResponseBody.code = response.code;
                errorResponseBody.message = " validation failed on few parameters of the request body";
                return res.status(response.code).json(errorResponseBody);
            }
            successResponseBody.data = response; 
            successResponseBody.message = "successfully created the movie";
            return res.status(201).json(successResponseBody);
        }catch (err){
            console.log(err);  
            return res.status(500).json(errorResponseBody);
        }
};

//---------------------------------------------------------------------------------------

/*
 what was stored inside the response.........
   {
        "acknowledged": true,
        "deletedCount": 1
    }
 */
const deleteMovie= async (req,res)=>{
    try{
        const response = await movieService.deleteMovie(req.params.id);
        if(response.err){
            errorResponseBody.err = response.err;
            return res.status(response.code).json(errorResponseBody);
        }
        successResponseBody.data = response;
        successResponseBody.message = "successfully deleted the movie";
        return res.status(200).json(successResponseBody);
    }catch(err){
        console.log(err);
        return res.status(500).json(errorResponseBody);
    }
};


//---------------------------------------------------------------------------------------

// search is done on the bassis of id ,here the request must contain id of the movie , or search is done by their id 
const getMovie = async(req,res)=>{
    try{
        /**
         * as in routes we write mba/api/v1/movies/:id which => id="6b1b389c51da3b9efd817cef" so to fetch the data we have to use id as variable name , in other name like movieid , ID etc its return null 
         */
        // so after this we have to create soln for what to respond if movie was not present by the given id.because that case is handled by error 
        const response = await movieService.getMovieById(req.params.id);
        if(response.err){
            errorResponseBody.err = response.err;
            return res.status(response.code).json(errorResponseBody);
        }
        successResponseBody.data = response;
        return res.status(200).json(successResponseBody);
        // if(!movie){.....} , as this file get too lenthy so this code is in service folder.
        
    }catch(err){
        console.log(err);
        return res.status(500).json(errorResponseBody);
    }
};

//---------------------------------------------------------------------------------------

const updateMovie = async (req, res)=>{
    try{

        const response = await movieService.updateMovie(req.params.id , req.body);
        if(response.err){
            errorResponseBody.error = response.err;
            return res.status(response.code).json(errorResponseBody);
        }
        successResponseBody.data = response;
        return res.status(200).json(successResponseBody);
    }catch(err){
       console.log(err);
       return res.status(500).json(errorResponseBody);
    }
}



//---------------------------------------------------------------------------------------

// search is done on given query parameter , such as name . the response contains the movie whos name was present in the query. if in case not any movie name  was given then all the list of movie was send as response.   
const getMovies = async (req,res) => {
    try{
        const response = await movieService.fetchMovies(req.query);
        if(response.err){
            errorResponseBody.err = response.err;
            return res.status(response.code).json(errorResponseBody);
        }
        successResponseBody.data = response;
        return res.status(200).json(successResponseBody);
    }catch(error){
        console.log(error);
        errorResponseBody.err = error;
        return res.status(500).json(errorResponseBody);
    }
}
module.exports={
    createMovie, 
    deleteMovie,
    getMovie,
    updateMovie,
    getMovies
}