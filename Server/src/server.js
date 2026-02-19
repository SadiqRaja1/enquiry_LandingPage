const express = require("express");
const mongoose = require("./configurations/dbConfig");
const cors = require("cors");
const RouteNew =  require("./routes/newR")
const Delete  =  require("./routes/DeleteR");
const Edit = require("./routes/EditR");
const loginRoute = require("./routes/loginRoute.js")

const allowedLink = {
    origin:["http://localhost:5173"]
}

const app = express();

app.use(express.json());
app.use(cors(allowedLink))
app.use("/publicPost",RouteNew)
app.use("/del",Delete);
app.use("/edit", Edit);
app.use("/login", loginRoute);

app.get("/", (req, res) => {
    res.send("Connected to root path");
})

app.listen(8080, () =>{
    console.log("Server started at port 8080");
})