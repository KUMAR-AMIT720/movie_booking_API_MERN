const theatremiddlewares = require("../middlewares/theatre.middlewares");
const theatrecontrollers = require("../controllers/theatre.controller");


const routes = (app) => {

    app.post(
        "/mba/api/v1/theatres" ,
        theatremiddlewares.validatecreaterequest,
        theatrecontrollers.createTheatre
    );

    app.get(
        "/mba/api/v1/theatres/:id" ,
        theatrecontrollers.getTheatre
    );
};

module.exports = routes;