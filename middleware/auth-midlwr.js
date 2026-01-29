const jwt = require("jsonwebtoken");
const user = require("../models/userm");

const authMiddleware = async (req, res, next) => {
    const token = req.header("Authorization");

    if(!token){
        return res.json({ msg: "Unauthorize user, token not provided"});
    }

const jwtToken = token.replace("Bearer", ""). trim();

try {

    const isVerified = jwt.verify(jwtToken, JWT_SECRET_KEY);
    console.log(isVerified);

    const userData = await user.findOne({email:isVerified.email})
    console.log(userData);

    req.user = userData;
    req.token = token;
    req.userID = userData._id;
    
    next();
    
} catch (error) {
    return res.json({msg: "Unauthorize user, token not provided"})
}

};

module.exports =  authMiddleware;