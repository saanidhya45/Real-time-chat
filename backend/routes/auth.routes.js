import express from "express";
import { handleUserLoginRoute, handleUserLogout, handleUserSignupRoute } from "../controller/auth.controller.js";
const AuthRouter = express.Router();


AuthRouter.route("/signup").post(handleUserSignupRoute)

AuthRouter.route("/login").post(handleUserLoginRoute)

AuthRouter.route("/logout").get(handleUserLogout)

export default AuthRouter