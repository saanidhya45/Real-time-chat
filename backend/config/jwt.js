import jwt from "jsonwebtoken";

const generateJwtToken = (payload) =>{
     return jwt.sign(payload, process.env.JWT_SECRET_KEY,{expiresIn : "7d"})
}

export default generateJwtToken;