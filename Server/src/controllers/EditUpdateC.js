const EditUpdateS = require("../services/EditUpdateS");

async function EditUpdate(req, res) {
    try{
        const id = req.params.id;
        const queryData = req.body;
        const response = await EditUpdateS.update(id, queryData);
        res.status(200).json({response});
    }catch(error){
        res.status(500).json({message : error});
    }
}

module.exports = EditUpdate;