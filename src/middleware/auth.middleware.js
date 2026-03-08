const jwt = require("jsonwebtoken");
const User = require("../models/user.model");
async function verifyUser(req,res,next) {
    try {
        const token = req.cookies.token || req.headers.authorization?.split(" ")[1];
        if(!token){
            return res.status(401).json({ message: "Access denied. No token provided." });
        }
    
        const decoded = jwt.verify(token, process.env.JWT_SECRET);

        const user = await User.findById(decoded.id).select("-password");
    
        req.user = user;
    
        return next();
    } catch (error) {
        return res.status(401).json({ message: "Invalid token.",error:error.message });
    }
}


module.exports = {
    verifyUser
};