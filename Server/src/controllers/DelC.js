const DelS = require("../services/DelS");

async function Delete(req, res) {
    try{
        const id = req.params.id;
        const response = await DelS.del(id);
        res.status(201).json({response});
    }catch(error){
        res.status(401).json({message : error});
    }
}

module.exports = Delete;