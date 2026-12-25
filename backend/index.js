import express from "express";
import "dotenv/config";
import connectDB from "./config/mongodb.js";
import dns from "node:dns";
import authRouter from "./routes/authRoute.js";
import userRouter from "./routes/userRoute.js";
import cookieParser from "cookie-parser";
import cors from "cors";

dns.setServers(["1.1.1.1", "1.0.0.1"]);

const app = express();
const port = process.env.PORT || 5000;

app.get('/', (req, res) => {
    res.send("API Working!");
});

app.use(express.json());

app.use(cors({
    origin: "http://localhost:5173",
    credentials: true
}));

app.use(cookieParser()); 

app.use("/api/auth", authRouter);
app.use("/api/user", userRouter);

const startServer = async() => {
    try{

        await connectDB();
        app.listen(port, () => {
            console.log("Server started on PORT: ", port);
        });

    }catch(error){

        console.error("Database connection failed: ", error);

    }
}

startServer();