import jwt from "jsonwebtoken";
import cookieParser from "cookie-parser";

// we need to verify the user 

export const jwtAuthentication = async (req, res, next) => {

     try {

     const token = req.cookies.token;

     console.log(token);

     if(!token){
          return res.status(401).json({
               success : false,
               message : "unauthorized token not found",
          })
     }

     const decoded = jwt.verify(token,process.env.JWT_SECRET_KEY)
     
     req.user = decoded;

      next()
          
     } catch (error) {
          return res.status(401).json({
               success : false,
               message : "Invalid or expired Token"
          })
     }
}

const generateJwtToken = (payload) =>{
     return jwt.sign(payload, process.env.JWT_SECRET_KEY,{expiresIn : "7d"})
}

export default generateJwtToken;