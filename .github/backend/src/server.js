import express from "express"
import "dotenv/config";
import cookieParser from "cookie-parser";
import cors from "cors";
import { connectDB , disconnectDB } from "./config/db.js";

// import {config} from "dotenv"
// config();

//import routes
import authRoutes from "./routes/authRoutes.js"
import dashboardRoutes from "./routes/dashboardRoutes.js"
import goalboardRoutes from "./routes/goalboardRoutes.js"
import moodboardRoutes from "./routes/moodboardRoutes.js"
import aiRoutes from "./routes/aiRoutes.js"

connectDB()

const app = express()

//Body parsing middlewares
app.use(express.json());
app.use(express.urlencoded({extended : true}));
app.use(cookieParser())
// app.use(cors({
//     origin: "http://localhost:5173",
//     credentials: true,
// }));

app.use(cors({
    origin: [
        "http://localhost:5173",
        "https://cipher-six-pearl.vercel.app",
        "https://cipher-zerora.vercel.app/"
    ],
    credentials: true,
}));

//health
app.get("/", (req, res) => {
    res.json({
        message: "Cipher Backend Running 🚀",
    });
});

//routes
app.use("/auth",authRoutes)
app.use("/taskboard", dashboardRoutes)
app.use("/goalboard", goalboardRoutes)
app.use("/moodboard", moodboardRoutes)
app.use("/ai", aiRoutes);

const PORT = process.env.PORT || 8080

const server = app.listen(PORT, ()=>{
    console.log(`Server running on port  : ${PORT}`);

})


