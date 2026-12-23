import { EMAIL_VERIFY_TEMPLATE } from "../config/emailTemplate.js";
import { transport } from "../config/nodemailer.js";
import userModel from "../models/userModel.js";
import jwt from "jsonwebtoken";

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
            text: `Welcome to Expense Tracker Website. Your account has been created with email id: ${email}.`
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

        const isMatch = await bcrypt.compare(password, user.password);

        if (!isMatch) {

            return res.json({
                success: false,
                message: "Invalid password!"
            });

        }

        const token = jwt.sign(
            { id: user._id },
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

    const userId = req.userId;

    if (!userId) {

        return res.json({
            success: false,
            message: "UserId is not found!"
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

        if (user.isAccountVerified) {

            return res.json({
                success: false,
                message: "Account is already verfied!"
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
            html: EMAIL_VERIFY_TEMPLATE.replace("{{otp}}", otp).replace("{{email}}", email)
        }

        const info = await transport.sendMail(mailOptions);

        console.log("✅ OTP email sent:", info.messageId);

        return res.json({
            success: true,
            message: "Account is verified successfull!"
        });

    } catch (error) {

        return res.json({
            success: false,
            message: error.message
        });

    }
};

// Check if user is authenticated
export const isAuthenticated = async (req, res) => {

    try {

        return res.json({
            success: false,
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

        const resetOTPExpireAt = Date.now() * 24 * 60 * 1000;

        user.resetOTPExpireAt = resetOTPExpireAt;

        await user.save();

        const mailOptions = {
            from: process.env.SENDER_EMAIL,
            to: user.email,
            subject: `Password Reset Otp: ${otp}`,
            html: EMAIL_VERIFY_TEMPLATE.replace("{{otp}}", otp).replace("{{email}}", email)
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
