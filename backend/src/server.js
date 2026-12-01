import express from "express"
import dotenv from 'dotenv'
dotenv.config()
import cookieParser from "cookie-parser"
import authRoutes from './routes/authroute.js'
import userRoutes from './routes/userroute.js'
import chatRoutes from './routes/chatroute.js'
import { connectToMongoDB } from "./lib/db.js"

const app = express();
const PORT = process.env.PORT

app.use(express.json())
app.use(cookieParser())

app.use('/api/auth',authRoutes)
app.use("/api/user", userRoutes)
app.use("/api/chat", chatRoutes)

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}` );
  connectToMongoDB();
});