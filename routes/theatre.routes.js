const theatremiddlewares = require("../middlewares/theatre.middlewares");
const theatrecontrollers = require("../controllers/theatre.controller");


const routes = (app) => {

    app.post(
        "/mba/api/v1/theatres" ,
        theatremiddlewares.validatecreaterequest,
        theatrecontrollers.createTheatre
    );

    app.delete("/mba/api/v1/theatres/:id" ,
        theatrecontrollers.destroy);

    app.get(
        "/mba/api/v1/theatres/:id" ,
        theatrecontrollers.getTheatre
    );

    app.get("/mba/api/v1/theatres" ,
         theatrecontrollers.getTheatres);


    app.patch("/mba/api/v1/theatres/:id/movies" ,
        theatremiddlewares.validateUpdateMoviesRequest,
        theatrecontrollers.updateMovies
    )
     app.patch("/mba/api/v1/theatres/:id" ,
        theatrecontrollers.update
    )

    app.put("/mba/api/v1/theatres/:id" ,
        theatrecontrollers.update
    )

    app.get(
        "/mba/api/v1/theatres/:id/movies" ,
        theatrecontrollers.getMovies
    );
    app.get("/mba/api/v1/theatres/:theatreId/movie/:movieId" , 
        theatrecontrollers.checkMovie
    );
};
module.exports = routes;