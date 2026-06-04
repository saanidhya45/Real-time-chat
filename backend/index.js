import express from "express"
import { configDotenv } from "dotenv"
import connectMongoDb from "./config/connection.js";
import cookieParser from "cookie-parser";
import AuthRouter from "./routes/auth.routes.js";
import cors from "cors"

configDotenv();


const port = process.env.PORT;

const corseOptions = {
    origin : "http://localhost:5173",
    credentials : true
}

connectMongoDb()

const app = express();

app.use(cors(corseOptions));
app.use(express.json());
app.use(cookieParser())
app.use("/api/auth", AuthRouter);

app.listen(port, ()=> console.log(`server got started at the port ${port}`));