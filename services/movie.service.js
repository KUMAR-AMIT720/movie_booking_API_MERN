//  model folder and services folder , combining both we call model layer 
const Movie =require("../models/movies.model");


const getMovieById = async(id)=>{
    const movie = await Movie.findById(id);
    if(!movie) {
        return {
            err:"no movie found for the corresponding id provided",
            code:404
        }
    };
    return movie;
}

module.exports ={
    getMovieById
}