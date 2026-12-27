const Theatre = require("../models/theatre.model");
const Movie = require("../models/movies.model")

const createTheatre = async (data)=>{
    try{
        const response = await Theatre.create(data);
        return response;
       }catch(error){

         if(error.name == "ValidationError"){
            let err={};
            Object.keys(error.errors).forEach((key)=>{
                err[key] = error.errors[key].message;
             });
            console.log(error);
            return {err: err,code: 422};
          } else {
            throw error;
          }   
}
};

const getTheatre = async (id)=>{
    try{
        const response = await Theatre.findById(id);
        if(!response){
            return {
                err:"no theater found for given id",
                code:404
            };
        }
        return response;
    }catch(error){
        console.log(error);
        throw error;
    }
};

/**
 const getAllTheatre = async ()=>{
    try{
         const response =  await Theatre.find({});
         return response;
    }catch(error){
        console.log(error);
        throw error;
    }
}
 */

const getAllTheatre = async (data)=>{
    try{
        let query ={};
        let pagination ={};
        //  if( data && data.city) its insure  that data must be present and data.city exists and is truthy.After that the code executes
        if( data && data.city){
            query.city = data.city ; 
        }
        if( data && data.pincode){
            query.pincode = data.pincode ; 
        }
        if(data && data.name){
            // this checks whether name is present in query parameter or not
            query.name = data.name ; 
        }
        if( data && data.movieId){
            
            //$all: Yeh MongoDB ka ek Array Query Operator hai. Iska kaam yeh check karna hota hai ki jo list hum de rahe hain, woh poori ki poori database wale array mein maujood hai ya nahi.
            query.movies = {$all:data.movieId};
            // kis kis theatre ke movies wale array me ye movie hai usko result me lauta dega.
        }
        if(data && data.limit){
            pagination.limit = data.limit ;
        }
        if( data && data.skip){
            // for first page we send skip as 0
            // as in single page we have three default value , as we put skip params as 2 then it get multiplyed by 2 and 6 object are skipped ... 
            let perpage = (data.limit) ? data.limit : 3;
            pagination.skip = data.skip * perpage;
        }

         const response =  await Theatre.find(query, {}, pagination);
         return response;
    }catch(error){
        console.log(error);
        throw error;
    }
}

const deleteTheatre = async (id)=>{
   try{
     const response = await Theatre.findByIdAndDelete(id);
     if(!response){
        return {
            err: "no record of theatre found for the given id ",
            code: 404
        }
     }
     return response;
   }catch(error){
    console.log(error);
    throw error;
   }
}

const updateMoviesInTheatre = async (theatreId, movieIds, insert) => {
    try{
    /*
    THIS CODE HAS FAULT THAT IN MOVIES ARRAY SAME MOVIES WAS ADDED MULTIPLE TIMES

          const theatre = await Theatre.findById(theatreId);
      if(!theatre){
        return {
            err:"theatreId was wrong or with this theatre is not present",
            code:404
        }; 
      }
      if(insert){
        // we need to add movies
        movieIds.forEach( movieId => {
            theatre.movies.push(movieId);
        });
      }else{
        // if we want to remove the id 
        let savedMovieIds = theatre.movies ; // as savemovieId is made in javascript which contain array of moviesid.
        movieIds.forEach(movieId =>{
            savedMovieIds =savedMovieIds.filter(smi => smi != movieId);
        });
        theatre.movies = savedMovieIds ; //this was done in the javascript code 
      }
     */

      //  ====>   =====>   SOLUTION TO THE DUPLICACY OF THE MOVIES IN THEATRE IS 
       let theatre;
        if (insert) {
            // we need to add movies
            theatre = await Theatre.findByIdAndUpdate(
                {_id: theatreId},
                {$addToSet: {movies: {$each: movieIds}}},
                {new: true}
            );
        } else {
            // we need to remove movies
            theatre = await Theatre.findByIdAndUpdate(
                {_id: theatreId},
                {$pull: {movies: {$in: movieIds}}},
                {new: true}
            );
        }
        

     // to acutually save this data we have to use
     await theatre.save();
     // return theatre;--> if we use this then only array of movies was returned 
     // but if we use populate then its return whole movieId object in movies array , but in database only movieId was present.
     return theatre.populate("movies");


    }catch(error){
         if(error.name == 'TypeError') {
            throw {
                code: STATUS.NOT_FOUND,
                err: 'No theatre found for the given id'
            }
        }
        console.log(error);
        throw error;
    }
}
//as any one can update the theatre so we add a update route to give access to authorised user
 const updateTheatre = async (id, data) => {
    try{
         const response = await Theatre.findByIdAndUpdate(id , data , {new:true , runValidators:true});
         if(!response){
            return {
                err: "no theatre found for given theatre id",
                code:404
            };
         }
         return response;

       }catch(error){
        if(error.name == "ValidationError" || error.name == "CastError") {
            let err ={};
            Object.keys(error.errors).forEach((key)=>{
                err[key] = error.errors[key].message ;
            });
            return {err:err , code: 422};
        }
        throw error;
       }
 }
 const getMoviesInTheatre = async (id)=>{
    try{
        const theatre = await Theatre.findById(id ,{ name:1 , movies:1 , address:1}).populate("movies");
        if(!theatre){
            return {
                err: "no theatre with this id found",
                code: 404
            };
        }
        return theatre;
    }catch(error){
        console.log(error);
        throw error;
    }
 }

 const checkMovieInATheatre = async (movieId , theatreId) =>{
    try{
        const response = await Theatre.findById(theatreId);
        if(!response){
            return {
                err:"no such theatre found for given id",
                code:404
            };
        }
        return response.movies.indexOf(movieId) != -1;
    }catch(error){
        console.log(error);
        throw error;
    }
 }
module.exports = {
    createTheatre,
    getTheatre,
    getAllTheatre,
    deleteTheatre,
    updateMoviesInTheatre,
    updateTheatre,
    getMoviesInTheatre,
    checkMovieInATheatre
}
