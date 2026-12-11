
const Movie=require("../models/movies.model");

const movieService = require("../services/movie.service");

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


const createMovie = async (req,res)=>{
        try{
            const movie=await Movie.create(req.body);
            return res.status(201).json(
                {
                    success:true,
                    error:{},
                    data:movie,
                    message:"successfuly created a new movie"
                }
            )
        }catch (err){
            console.log(err);
            return res.status(500).json({
                success:true,
                error:err,
                data:{},
                message:"something went wrong"
            })
        }
};



const deleteMovie= async (req,res)=>{
    try{
        const response = await Movie.deleteOne({
            _id:req.params.id
        });
        return res.status(200).json({
            success:true,
            error:{},
            message:"successfully deleated the movie",
            data:response
        })
    }catch(err){
        console.log(err);
        return res.status(500).json({
            success:false,
            error:err,
            message:"something get wrong",
            data:{}
        });
    }
};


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
        return res.status(500).json({
            success:false,
            error:err,
            message:"something get wrong",
            data:{}
        });
    }
};
module.exports={
    createMovie, 
    deleteMovie,
    getMovie
}