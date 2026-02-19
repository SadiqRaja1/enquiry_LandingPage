const allDataS = require("../services/allDataS");

async function allquery(req, res) {
    try{
        const allQueryData = await allDataS.get();
        res.status(200).json({allQueryData});
    }catch(error) {
        res.status(403).json({message : error});
    }
}

module.exports = allquery;