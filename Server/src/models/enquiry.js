const mongoose = require("../configurations/dbConfig");

const enquirySchema = new mongoose.Schema({
    name :{
        type: String,
        required : true,
        trim : true
    },
    email : {
        type:String,
        required : true,
        trim : true
    },
    contactNumber : {
        type : String,
        required : true,
        trim : true
    },
    query : {
        type : String,
        required : true,
        trim : true
    }

}, { timestamps: true })

module.exports = mongoose.model("Enquiry", enquirySchema);