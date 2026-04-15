import express from "express";
import cors from 'cors'
import { config } from "dotenv";
import cookieParser from "cookie-parser";
import { errorMiddleware } from "./middlewares/error.js";

config();
const app = express();


//.........MiddleWares..............
app.use(
    cors({
        origin:[process.env.FRONTEND_URL || "http://localhost:5173"],
        methods:['GET', 'POST', 'PUT', 'DELETE'],
        credentials:true,
    })
)
app.use(cookieParser())
app.use(express.json())
app.use(express.urlencoded({extended:true}))

//....... This middleware should be at the last.............
app.use(errorMiddleware)


export default app