const enquiry = require("../models/enquiry");

async function update(id, queryData) {
    try{
        const response = await enquiry.findByIdAndUpdate(id, queryData);
        return response;
    }catch(error) {
        throw new Error(`Something went wrong ${error}`);
    }
}

module.exports = { update };