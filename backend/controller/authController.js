import { transport } from "../config/nodemailer.js";
import userModel from "../models/userModel.js";

// REGISTER
export const register = async(req, res) => {
    
    const {name, email, password} = req.body;

    if(!name || !email || !password){
        return res.json({
            success: false,
            message: "Missing details"
        });
    }

    try{

        const existingUser = await userModel.findOne({email});

        if(existingUser){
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

    }catch(error){

        return res.json({
            success: false,
            message: error.message
        });

    }
}