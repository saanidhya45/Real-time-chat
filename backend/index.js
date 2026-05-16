import express from "express"
import { configDotenv } from "dotenv"
import connectMongoDb from "./config/connection.js";
import cookieParser from "cookie-parser";
import AuthRouter from "./routes/auth.routes.js";
configDotenv();


const port = process.env.PORT;

connectMongoDb()

const app = express();


app.get('/',(req, res) => {
    return res.send("hello");  
})
app.use(express.json());
app.use(cookieParser())
app.use("/api/auth", AuthRouter);

app.listen(port, ()=> console.log(`server got started at the port ${port}`));