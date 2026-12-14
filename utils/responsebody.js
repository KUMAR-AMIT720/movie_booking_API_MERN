
//-----------------------------------FOR RESPONSE----------------------------------------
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

//-----------------------------FOR REQUEST-----------------------------------------------

const badRequestResponse = {
            success:false,
            err:"some of the movie  data is not present in the request sent",
            data:{},
            message:"malformed request | Bad request"
}


module.exports = {
    errorResponseBody,
    successResponseBody,
    badRequestResponse
};
