import { EMAIL_VERIFY_TEMPLATE, LOGIN_EMAIL_TEMPLATE } from "../config/emailTemplate.js";
import { transport } from "../config/nodemailer.js";
import userModel from "../models/userModel.js";
import jwt from "jsonwebtoken";
import bcrypt from "bcrypt";
import { OAuth2Client } from "google-auth-library";

// REGISTER
export const register = async (req, res) => {

    const { name, email, password } = req.body;

    if (!name || !email || !password) {
        return res.json({
            success: false,
            message: "Missing details"
        });
    }

    try {

        const existingUser = await userModel.findOne({ email });

        if (existingUser) {
            return res.json({
                success: false,
                message: "User already exists!"
            });
        }

        const hashedPassword = await bcrypt.hash(password, 10);

        const user = new userModel({
            name,
            email,
            password: hashedPassword
        });

        await user.save();

        // Sending email

        const mailOptions = {
            from: process.env.SENDER_EMAIL,
            to: email,
            subject: "Welcome to Expense Tracker!",
            html: LOGIN_EMAIL_TEMPLATE.replace("{{email}}", email)
        }

        const info = await transport.sendMail(mailOptions);

        return res.json({
            success: true,
            message: "Registration Successfull!"
        });

    } catch (error) {

        return res.json({
            success: false,
            message: error.message
        });

    }
}

// LOGIN
export const login = async (req, res) => {

    const { email, password } = req.body;

    if (!email || !password) {

        return res.json({
            success: false,
            message: "Email and Password are required!"
        });

    }

    try {

        const existingUser = await userModel.findOne({ email });

        if (!existingUser) {

            return res.json({
                success: false,
                message: "User doesn't exist!"
            });

        }

        const isMatch = await bcrypt.compare(password, existingUser.password);

        if (!isMatch) {

            return res.json({
                success: false,
                message: "Invalid password!"
            });

        }

        const token = jwt.sign(
            { id: existingUser._id },
            process.env.JWT_SECRET,
            { expiresIn: "7d" }
        );

        res.cookie("token", token, {
            httpOnly: true,
            secure: process.env.NODE_ENV === "production",
            sameSite: process.env.NODE_ENV === "production" ?
                "none" : "strict",
            maxAge: 7 * 24 * 60 * 60 * 1000
        });

        return res.json({
            success: true,
            message: "Login successfull!"
        });

    } catch (error) {

        return res.json({
            success: false,
            message: error.message
        });

    }

}

// LOGOUT
export const logout = async (req, res) => {

    try {
        res.clearCookie("token", {
            httpOnly: true,
            secure: process.env.NODE_ENV === "production",
            sameSite: process.env.NODE_ENV === "production" ?
                "none" : "strict"
        });

        return res.json({
            success: true,
            message: "Logged Out!"
        });
    } catch (error) {

        return res.json({
            success: false,
            message: error.message
        });

    }

}

// Send Verification OTP to the users email

export const sendVerifyOtp = async (req, res) => {

    try {

        const userId = req.userId;

        if (!userId) {

            return res.json({
                success: false,
                message: "UserId is not found!"
            });

        }

        const user = await userModel.findById(userId);

        if (!user) {

            return res.json({
                success: false,
                message: "User not found!"
            });

        }

        if (user.isAccountVerified) {

            return res.json({
                success: false,
                message: "Account is already verified!"
            });

        }

        const otp = String(Math.floor(100000 + Math.random() * 900000));

        user.verifyOTP = otp;

        user.verifyOTPExpireAt = Date.now() + 24 * 60 * 60 * 1000;

        await user.save();

        const mailOptions = {
            from: process.env.SENDER_EMAIL,
            to: user.email,
            subject: `Account verification otp: ${otp}`,
            html: EMAIL_VERIFY_TEMPLATE.replace("{{otp}}", otp).replace("{{email}}", user.email)
        }

        const info = await transport.sendMail(mailOptions);

        console.log("✅ OTP email sent:", info.messageId);

        return res.json({
            success: true,
            message: "Verification OTP is sent successfully!"
        });

    } catch (error) {

        return res.json({
            success: false,
            message: error.message
        });

    }
};

// Email verification logic
export const verifyEmail = async (req, res) => {

    const { otp } = req.body ?? {};
    const userId = req.userId;

    if (!otp || !userId) {

        return res.json({
            success: false,
            message: "Missing Details!"
        });

    }

    try {

        const user = await userModel.findById(userId);

        if (!user) {

            return res.json({
                success: false,
                message: "User not found!"
            });

        }

        if (user.verifyOTP === "" || user.verifyOTP !== otp) {

            return res.json({
                success: false,
                message: "Invalid OTP!"
            });

        }

        if (user.verifyOTPExpireAt < Date.now()) {

            return res.json({
                success: false,
                message: "OTP Expired!"
            });

        }

        user.isAccountVerified = true;
        user.verifyOTP = "";
        user.verifyOTPExpireAt = 0;

        await user.save();

        return res.json({
            success: true,
            message: "Email verified successfully!"
        });

    } catch (error) {

        return res.json({
            success: false,
            message: error.message
        });

    }
}

// Check if user is authenticated
export const isAuthenticated = async (req, res) => {

    try {

        return res.json({
            success: true,
            message: "User is authenticated!"
        });

    } catch (error) {

        return res.json({
            success: false,
            message: error.message
        });

    }
};

// Send Password Reset OTP

export const sendPasswordOTP = async (req, res) => {

    const { email } = req.body ?? {};

    if (!email) {

        return res.json({
            success: false,
            message: "Email is required!"
        });

    }

    try {

        const user = await userModel.findOne({ email });

        if (!user) {

            return res.json({
                success: false,
                message: "User not found!"
            });

        }

        const otp = String(Math.floor(100000 + Math.random() * 900000));

        user.resetOTP = otp;

        const resetOTPExpireAt = Date.now() + 24 * 60 * 1000;

        user.resetOTPExpireAt = resetOTPExpireAt;

        await user.save();

        const mailOptions = {
            from: process.env.SENDER_EMAIL,
            to: user.email,
            subject: `Password Reset Otp: ${otp}`,
            html: EMAIL_VERIFY_TEMPLATE.replace("{{otp}}", otp).replace("{{email}}", user.email)
        };

        const info = await transport.sendMail(mailOptions);

        console.log("✅ OTP email sent:", info.messageId);
        console.log("📨 SMTP response:", info.response);

        return res.json({
            success: true,
            message: "Password Reset OTP is sent to your email!"
        });


    } catch (error) {

        console.error("❌ OTP email error:", error);

        return res.json({
            success: false,
            message: error.message
        });

    }

}

// Verify Password Reset OTP
export const verifyPasswordOTP = async (req, res) => {

    const { email, otp } = req.body ?? {};

    if (!email || !otp) {

        return res.json({
            success: false,
            message: "Missing details!"
        });

    }

    try {

        const user = await userModel.findOne({ email });

        if (!user) {

            return res.json({
                success: false,
                message: "User not found!"
            });

        }

        if (user.resetOTP === "" || user.resetOTP != otp) {

            return res.json({
                success: false,
                message: "Invalid OTP!"
            });

        }

        if (user.resetOTPExpireAt < Date.now()) {

            return res.json({
                success: false,
                message: "OTP Expired!"
            });

        }

        return res.json({
            success: true,
            message: "OTP Matched!"
        });

    } catch (error) {

        return res.json({
            success: false,
            message: error.message
        });

    }
}

// Reset user password
export const resetPassword = async (req, res) => {

    const { email, otp, newPassword } = req.body ?? {};

    if (!email || !otp || !newPassword) {

        return res.json({
            success: false,
            message: "Missing details!"
        });

    }

    try {

        const user = await userModel.findOne({ email });

        if (!user) {

            return res.json({
                success: false,
                message: "User not found!"
            });

        }

        if (user.resetOTP === "" || user.resetOTP != otp) {

            return res.json({
                success: false,
                message: "Invalid OTP"
            });

        }

        if (user.resetOTPExpireAt < Date.now()) {

            return res.json({
                success: false,
                message: "OTP Expired!"
            });

        }

        const hashedPassword = await bcrypt.hash(newPassword, 10);

        user.resetOTP = "";
        user.resetOTPExpireAt = 0;
        user.password = hashedPassword;

        await user.save();

        return res.json({
            success: true,
            message: "Passord has been reset successfully!"
        });

    } catch (error) {

        return res.json({
            success: false,
            message: error.message
        });

    }
}

// Google Authentication Code
const googleClient = new OAuth2Client(
    process.env.GOOGLE_CLIENT_ID
);

export const googleLogin = async (req, res) => {
    try {
        const { credential } = req.body;

        if (!credential) {
            return res.status(400).json({
                success: false,
                message: "Google credential is missing!"
            });
        }

        // Verify Google's ID token
        const ticket = await googleClient.verifyIdToken({
            idToken: credential,
            audience: process.env.GOOGLE_CLIENT_ID
        });

        const payload = ticket.getPayload();

        if (!payload.email || !payload.email_verified) {
            return res.status(401).json({
                success: false,
                message: "Google email is not verified!"
            });
        }

        // Find existing user
        let user = await userModel.findOne({
            $or: [
                { googleId: payload.sub },
                { email: payload.email.toLowerCase() }
            ]
        });

        // Create account if it doesn't exist
        if (!user) {
            user = new userModel({
                name: payload.name,
                email: payload.email.toLowerCase(),
                googleId: payload.sub
            });

            await user.save();
        } else if (!user.googleId) {
            user.googleId = payload.sub;
            await user.save();
        }

        // Generate your application's JWT
        const token = jwt.sign(
            { id: user._id },
            process.env.JWT_SECRET,
            { expiresIn: "7d" }
        );

        res.cookie("token", token, {
            httpOnly: true,
            secure: process.env.NODE_ENV === "production",
            sameSite: process.env.NODE_ENV === "production" ? "none" : "strict",
            maxAge: 7 * 24 * 60 * 60 * 1000
        });

        return res.status(200).json({
            success: true,
            message: "Google login successful!"
        });

    } catch (error) {
        console.error("Google Login Error:", error.message);

        return res.status(401).json({
            success: false,
            message: "Google authentication failed!"
        });
    }
};