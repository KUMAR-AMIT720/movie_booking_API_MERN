
const Movie=require("../models/movies.model");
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
module.exports={
    createMovie
}