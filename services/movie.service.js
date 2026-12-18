//  model folder and services folder , combining both we call model layer 
const Movie =require("../models/movies.model");
const { successResponseBody } = require("../utils/responsebody");

//---------------------------------------------------------------------------------------
/**
 * 
 * @param {*} id -->this was the id of the movie which we have to delete
 * @returns --> response  , error object and error
 */

const deleteMovie = async (id) => {
    try{
        const response = await Movie.findByIdAndDelete(id);
        if(!response){
            return {
                err:"there is not any movie present with the given id",
                code:404
            };
        }
        return response;
    }catch(error){
        console.log(error);
        throw error;
    }                                             
}


//--------------------------------------------------------------------------------------

const createMovie = async (data)=>{
    /*
const movie = await Movie.create(data);  //privious  code wich we can do without service folder
    return movie;
    */ // going deep in error analysis..
      try{
        const movie = await Movie.create(data);
        return movie;
      }catch(error){
        if(error.name == "ValidationError"){
            let err={};
            Object.keys(error.errors).forEach((key)=>{
                err[key] = error.errors[key].message;
            });
            console.log(err);
            return {err: err,code: 422};
        } else {
            throw error;
        }
      }
};


//---------------------------------------------------------------------------------------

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

//---------------------------------------------------------------------------------------
const updateMovie = async ( id , data)=>{
    try{
      const response = await Movie.findByIdAndUpdate(id , data , {returnDocument: "after" , runValidators: true});
      successResponseBody.data = response;
     return response;
    }catch(error){
       if(error.name == "ValidationError"){
            let err={};
            Object.keys(error.errors).forEach((key)=>{
                err[key] = error.errors[key].message;
            });
            console.log(err);
            return {err: err,code: 422};
        } else {
            throw error;
        }
    }

    
}

//---------------------------THEATER RESOURCE PLANING------------------------------------

const fetchMovies = async (filter) =>{
   
    let query ={};
    
    if(filter.name){
        query.name = filter.name;
       /*
       sends this if you want to search by matching words or ignor upper and lowe case
        query.name = {
        $regex: filter.name,
        $options: "i"
         };
       */
    }
    
    /*
    Remember this important MongoDB concept:
    - {} → No filter, fetch all documents.
    - { name: "Avengers" } → Fetch documents matching the name.
    - { language: "hindi" } → Fetch Hindi movies.
    */

    let movies = await Movie.find(query); // Movie.find();=> this return array
    // if query ={empty} => it return all the movies document.
        
     if (movies.length === 0) {
        return {
            err: "No movies found",
            code: 404
        };
    }
    return movies;
}

module.exports ={
    getMovieById,
    deleteMovie,
    createMovie,
    updateMovie,
    fetchMovies
}