const newPostDataS = require("../services/newPostS");

async function query(req, res) {
    try{
        const queryData = req.body;
        const response = await newPostDataS.post(queryData);
        res.status(200).json({id : response});
    }catch(error) {
        res.status(400).json({message : error});
    }
}

module.exports = query