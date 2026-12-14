
const movieController = require("../controllers/movie.controller");
const moviemiddlewares = require("../middlewares/movie.middlewares");


const routes = (app) => {
  app.post(
    "/mba/api/v1/movies",
    moviemiddlewares.validateMovieCreateRequest,
    movieController.createMovie );
  app.delete("/mba/api/v1/movies/:id",movieController.deleteMovie);
  app.get("/mba/api/v1/movies/:id",movieController.getMovie);
  app.put("/mba/api/v1/movies/:id",movieController.updateMovie);
  // to update selective field we use patch method , which can be used with the same 
 //  delete function
  app.patch("/mba/api/v1/movies/:id",movieController.updateMovie);
  app.get("/mba/api/v1/movies", movieController.getMovies);
}


module.exports = routes;