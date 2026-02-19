const enquiry = require("../models/enquiry");

async function fetch(id) {
    try{
        const response = await enquiry.findById(id);
        return response;
    }catch(error) {
        throw new Error(`Something went wrong ${error}`);
    }
}

module.exports = { fetch };