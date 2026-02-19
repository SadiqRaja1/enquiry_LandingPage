const loginService = require("../services/loginService");

async function loginController(req, res) {
    try{
        const {email, password} = req.body;
        const token = await loginService.check(email, password);
        res.status(200).json({token});
    }catch(error){
        res.status(500).json({message : error.message});
    }
}

module.exports = loginController;