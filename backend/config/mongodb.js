import mongoose from "mongoose";

const connectDB = async () => {
    try {
        await mongoose.connect(process.env.MONGODB_URI, {
            dbName: "ExpenseTracker"
        });

        console.log("Database connected successfully!");

    } catch (error) {
        console.log("Database connection failed:", error.message);
        process.exit(1);
    }
};

export default connectDB;