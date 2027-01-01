
const userController = require("../controllers/auth.controller");
const userMiddleware = require("../middlewares/auth.middleware");
const routes = (app) => {
    app.post("/mba/api/v1/auth/signup",
        userMiddleware.validateSignupRequest,
        userController.signup
    );
}

module.exports = routes;
