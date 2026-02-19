const jwt = require("jsonwebtoken");
const bcrypt = require("bcryptjs");
const Admin = require("../models/Admin");

async function check(email, password) {

    const admin = await Admin.findOne({ email });


    if (!admin) {
        throw new Error("Invalid credentials");
    }

    const isMatch = await bcrypt.compare(password, admin.password);

    if (!isMatch) {
        throw new Error ("Invalid credentials");
    }

    const token = jwt.sign(
        { id: admin._id },
        "secretKey",
        { expiresIn: "1h" }
    );

    return token;
}

module.exports = {check};