import express from "express";
import{ 
    isAuthenticated, 
    login, logout, 
    register, 
    resetPassword, 
    sendPasswordOTP, 
    sendVerifyOtp, 
    verifyEmail,
    googleLogin,
    verifyPasswordOTP
    } from "../controller/authController.js";
import userAuth from "../middleware/userAuth.js";

const authRouter = express.Router();

authRouter.post("/register", register);
authRouter.post("/login", login);
authRouter.post("/logout", logout);
authRouter.post("/send-verify-otp", userAuth, sendVerifyOtp);
authRouter.post("/verify-email", userAuth, verifyEmail);
authRouter.get("/is-auth", userAuth, isAuthenticated);
authRouter.post("/send-password-otp", sendPasswordOTP);
authRouter.post("/verify-password-otp", verifyPasswordOTP);
authRouter.post("/reset-password", resetPassword);
authRouter.post("/google", googleLogin);

export default authRouter;