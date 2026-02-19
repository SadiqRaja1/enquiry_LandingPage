const enquiry = require("../models/enquiry");

async function get() {
    try {
        const response = await enquiry.find();
        return response;
    }catch (error) {
        console.error(error);
        throw new Error(`Something went wrong : ${error}`);
    }
}

module.exports = {get};