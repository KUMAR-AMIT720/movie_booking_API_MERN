
const errorResponseBody = {
    error: {},
    data: {},
    message: "Something went wrong. Cannot process the request",
    success: false
};

const successResponseBody = {
    success: true,
    error: {},
    message: "Successfully processed the request",
    data: {}
};

module.exports = {
    errorResponseBody,
    successResponseBody
};
