import userModel from "../models/userModel.js";
import cloudinary from "../config/cloudinary.js";
import streamifier from "streamifier";

export const getUserData = async(req, res) => {

    try{

        const userId = req.userId;
        
        const user = await userModel.findById(userId);

        if(!user){

            return res.json({
                success: false,
                message: "User not found!"
            });

        }

        return res.json({
            success: true,
            userData: {
                name: user.name,
                isAccountVerified: user.isAccountVerified,
                profileImage: user.profileImage
            }
        });

    }catch(error){
        
        return res.json({
            success: false,
            message: error.message
        });

    }
}

// Upload profile image logic

export const uploadProfileImage = async (req, res) => {

    try {

        const userId = req.userId;

        if (!req.file) {
            return res.json({
                success: false,
                message: "Please select an image"
            });
        }

        const user = await userModel.findById(userId);

        if (!user) {
            return res.json({
                success: false,
                message: "User not found"
            });
        }

        const result = await new Promise((resolve, reject) => {

            const stream = cloudinary.uploader.upload_stream(
                { folder: "profile_images" },
                (error, result) => {
                    if (error) reject(error);
                    else resolve(result);
                }
            );

            streamifier.createReadStream(req.file.buffer).pipe(stream);

        });

        user.profileImage = result.secure_url;

        await user.save();

        return res.json({
            success: true,
            message: "Profile image uploaded successfully",
            profileImage: user.profileImage
        });

    } catch (error) {

        return res.json({
            success: false,
            message: error.message
        });

    }
};