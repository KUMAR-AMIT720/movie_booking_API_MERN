const { badRequestResponse } = require("../utils/responsebody");

const validateMovieCreateRequest = async (req, res, next) =>{

     // validate the movie name 
     if(!req.body.name){
        badRequestResponse.err = "the name of the movie was not present in the request";
        return res.status(400).json(badRequestResponse);
     }   
     
     // validate the movie description
     if(!req.body.description){
        badRequestResponse.err = "the description of the movie was not present in the request";
        return res.status(400).json(badRequestResponse);
     }

     // validation of casts
     if(!req.body.casts || 
        !(req.body.casts instanceof Array) ||
         req.body.casts.length <=0 )
     {
        badRequestResponse.err = "the casts of the movie was not present in the request";
        return res.status(400).json(badRequestResponse);
     }

     //validate the movie trailerUrl
     if(!req.body.trailerUrl){
         badRequestResponse.err = "the trailerUrl of the movie was not present in the request";
         return res.status(400).json(badRequestResponse);
     }

     // validate the movie language
     if(!req.body.language){
         badRequestResponse.err = "the language of the movie was not present in the request";
         return res.status(400).json(badRequestResponse);
     }

     // validate the movie releasedate
     if(!req.body.releasedate){
         badRequestResponse.err = "the releasedate of the movie was not present in the request";
         return res.status(400).json(badRequestResponse);
     }
     // validate the movie director
     if(!req.body.director){
         badRequestResponse.err = "the director of the movie was not present in the request";
         return res.status(400).json(badRequestResponse);
     }
     // validate the movie releasestatus

      if(!req.body.releasestatus){
         badRequestResponse.err = "the releasestatus of the movie was not present in the request";
         return res.status(400).json(badRequestResponse);
     }

     next();
};
module.exports = {
    validateMovieCreateRequest
}