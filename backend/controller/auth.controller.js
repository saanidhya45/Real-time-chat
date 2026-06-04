import { genSalt } from "bcrypt";
import bcrypt from "bcrypt"
import UserModel from "../models/user.model.js";
import generateJwtToken from "../config/jwt.js";
import cookieParser from "cookie-parser";


const handleUserSignupRoute = async (req, res) => {
    try {
        // this is the first time a user is coming to our website 

        console.log(req.body);
        if(!req.body || !req.body.username || !req.body.email || !req.body.password){
            return res.status(400).json({
                message : "Email and password are required"
            })
        }

        const {email} = req.body

        // check with this email user already exist or not

        const isUserAlreadyExist = await UserModel.findOne({email});

        if(isUserAlreadyExist){
            return res.status(400).json({
                msg : "user already exist with this email"
            })
        }

        const hashedPassword = await bcrypt.hash(req.body.password, 10);

        const newUser = await UserModel.create({
            ...req.body,
            password : hashedPassword
        })
         
        // the newUser has been created to the data base we have to generate a jwt token for the user  
        // generate a payload 

        const payload = {
            userId : newUser._id,
            username : newUser.username
        }

        const jwtToken = generateJwtToken(payload);

        // now we have to assign this jwtToken in cookie through cookie parser
        res.cookie("token", jwtToken,{
            httpOnly : true,
            maxAge : 7*24*60*60*1000,
            sameSite : "None",
            secure : false
        });

        newUser.password = undefined;

        return res.status(201).json({
            message : "user created successFully",
            user : newUser
        })

    } catch (error) {
        console.log(error);
        return res.status(500).json({msg : "internal server error"});
    }
}

const handleUserLoginRoute = async (req, res) => {
    try {

        const {username, email, password} = req.body;
        if(!email || !password){
            return res.status(401).json({
                message : "email and password are required"
            })
        }
        // get the user with this email

        const User = await UserModel.findOne({email});

        if(!User){
            return res.status(401).json({
                msg : "user does not exit with this email"
            })
        }

        // now the user Exist check the password that we have received from the frontend and the user we just got from the data base 
        if(!User || !(await User.comparePassword(password))){
            return res.status(401).json({
                message : "password is not correct"
            })
        }
        // now the user verification has done successfully what we have to is generate a jwt token for the User

        const payload = {
            userId : User._id,
            username : User.username
        }

        const jwtToken = generateJwtToken(payload);

            res.cookie("token", jwtToken, {
                httpOnly: true,
                maxAge: 7 * 24 * 60 * 60 * 1000,
                sameSite: "lax",
                secure: false
            });

        User.password = undefined;
        
        return res.status(201).json({
            message : "user login successFully", 
            user : User
        })

    } catch (error) {
        console.log(error);
        return res.status(500).json({
            msg : "internal server error"
        })
    }
}

const handleUserLogout = async (req, res) => {
    try {
        res.clearCookie("token");
        return res.status(200).json({msg : "user Logged out successfully"})
    } catch (error) {
        console.log(error);
        return res.status(500).json({
            msg : "internal server error"
        })
    }
}

const handleFetchUserData = async (req, res) => {
    try {
        // we need to get the data for the current user 

        
        
        const {userId, username} = req.user;

        // get that user from the database and return

        const ExistingUser = await UserModel.findById(userId);

        if(!ExistingUser){
            return res.status(404).json({
                msg : "user not found"
            })
        }

        return res.status(200).json({
            msg : "user found",
            user : ExistingUser
        })

    } catch (error) {
        console.log(error);
        return res.status(500).json({
            msg : "internal server error"
        })
    }
}

export {handleUserSignupRoute,
    handleUserLoginRoute,
    handleUserLogout,
    handleFetchUserData
}