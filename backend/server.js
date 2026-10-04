import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import mongoose from "mongoose";
import postRoutes from "./routes/posts.routes.js"
import userRoutes from "./routes/users.routes.js"

dotenv.config();

const app = express();

app.use(cors());

app.use(express.json());
app.use(postRoutes);
app.use(userRoutes);
app.use(express.static("uploads"))//always add theh relative path

app.use(express.json());

const start = async() => {
    const connectDB = await mongoose.connect("mongodb+srv://mitalikamble2535_db_user:E201VPMyPIrjoI2N@linksphere.wfctfyq.mongodb.net/?appName=LinkSphere");

    app.listen(9090, () => {
        console.log("Server id running on 9090");
    })
}

start();
