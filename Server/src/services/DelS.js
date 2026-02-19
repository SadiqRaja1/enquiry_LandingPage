const enquiry = require("../models/enquiry");

async function del(id) {
    try{
        const response = await enquiry.findByIdAndDelete(id);
        return response;
    }catch(error) {
        throw new Error(`Something went wrong ${error}`);
    }
}

module.exports = { del };