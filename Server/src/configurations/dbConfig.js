const mongoose =  require("mongoose");
// require("dotenv").config();

async function main() {
    await mongoose.connect("mongodb://127.0.0.1:27017/enquiry");
}

main().then (() => {
    console.log("connected to db");
}).catch((error) => {
    console.error(`Some error occured whiel connecting db: ${error}`);
})

module.exports = mongoose;