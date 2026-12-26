import express from 'express';
import userAuth from '../middleware/userAuth.js';
import { getUserData } from '../controller/userController.js';
import upload from "../config/multer.js";
import { uploadProfileImage } from "../controller/userController.js";

const userRouter = express.Router();

userRouter.get('/data', userAuth, getUserData);
userRouter.post("/upload-profile", userAuth, upload.single("profileImage"), uploadProfileImage);


export default userRouter;