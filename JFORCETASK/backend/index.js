import express from "express"
import dotenv from "dotenv"
import cors from "cors"
import connectDB from "./config/db.js"
// import cookieParser from "cookie-parser"
import router from "./route/route.js"
dotenv.config()
const app = express()

app.use(cors({
    origin: process.env.FRONTENDURL,
    credentials: true
}))
app.use(express.json())
app.use(express.urlencoded({ extended: true }))
// app.use(cookieParser())
app.get("/", (req, res) => {
    res.status(200).json({ message: "server is running backend working" })
})

app.use("/api", router)

const PORT = process.env.PORT
app.listen(PORT, () => {
    console.log(`server is running on port: ${PORT}`);
    connectDB(process.env.MONGO_URL)

})


