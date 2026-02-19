const EditGetS = require("../services/EditGetS");

async function EditGet(req, res) {
    try{
        const id = req.params.id;
        const response = await EditGetS.fetch(id);
        res.status(201).json({response});
    }catch(error){
        res.status(401).json({message : error});
    }
}

module.exports = EditGet;