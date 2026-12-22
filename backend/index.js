import express from "express";
import "dotenv/config";
import connectDB from "./config/mongodb.js";
import dns from "node:dns";

dns.setServers(["1.1.1.1", "1.0.0.1"]);

const app = express();
const port = process.env.PORT || 5000;

app.get('/', (req, res) => {
    res.send("API Working!");
});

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