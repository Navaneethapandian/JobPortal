const jwt = require("jsonwebtoken");
const User = require("../models/User");

const protect = async(req,res,next) =>{
    try{
        let token = req.headers.authorization;
        if(token && token.startsWith("Bearer")) {
            token = token.split(" ")[1];
            const decoded = jwt.verify(token,process.env.JWT_SECRET);
            req.user = await User.findById(decoded.id).select("-password");
            next();
        } else {
            res.status(401).json({ message: "Not Authorized, no Token"});
        }
    }catch(error) {
        res.status(401).json({message: "Token failed", error: error.message});
    }
};

const authorize = (...roles) => {
  return (req, res, next) => {
    if (!req.user || !roles.includes(req.user.role)) {
      return res.status(403).json({ message: "Access denied" });
    }
    next();
  };
};

module.exports = { protect, authorize }