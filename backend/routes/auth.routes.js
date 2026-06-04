import express from "express";
import { handleUserLoginRoute, handleUserLogout, handleUserSignupRoute, handleFetchUserData } from "../controller/auth.controller.js";
import { jwtAuthentication } from "../config/jwt.js";
const AuthRouter = express.Router();


AuthRouter.route("/signup").post(handleUserSignupRoute)

AuthRouter.route("/login").post(handleUserLoginRoute)

AuthRouter.route("/logout").get(handleUserLogout)

AuthRouter.route('/get-me').get(jwtAuthentication,handleFetchUserData);

export default AuthRouter