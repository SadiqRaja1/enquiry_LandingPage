const enquiry = require("../models/enquiry");

async function post(queryData) {
    try {
        const newEnquiry = new enquiry(queryData);
        const response = await newEnquiry.save();

        return response._id;
    }catch (error) {
        console.error(error);
        throw new Error(`Something went wrong : ${error}`);
    }
}

module.exports = {post};