import cors from "cors"
import helmet from "helmet"
import { authLimiter } from "./middleware/rateLimitMiddleware.js"
import express from "express"
import dotenv from "dotenv"
import connectDB from "./config/db.js"
import authRouter from "./routes/authRoutes.js"
import candidateRoutes from "./routes/candidateRoutes.js"
import companyRouter from "./routes/companyRouter.js"
import jobRouter from "./routes/jobRouter.js"
import applicationRouter from "./routes/applicationRouter.js"
import adminRouter from "./routes/adminRouter.js"
import HttpError from "./middleware/HttpError.js"

dotenv.config()
const app = express()

app.use(cors({
    origin: process.env.FRONTEND_URL
}))


app.use(helmet())
app.use(express.json())




app.use("/api/auth/login", authLimiter)
app.use("/api/auth/register", authLimiter)

app.use("/api/auth", authRouter)
app.use("/api/candidate", candidateRoutes)
app.use("/api/company", companyRouter)
app.use("/api/jobs", jobRouter)
app.use("/api/applications", applicationRouter)
app.use("/api/admin", adminRouter)

app.get("/", (req, res) => {
    res.json({
        message: "Hello From Server"
    })
})

app.use((req, res, next) => {
    next(new HttpError("Route not found", 404))
})

app.use((error, req, res, next) => {

    const statusCode = error.statusCode || 500



    res.status(statusCode || 500).json({
        message: error.message || "internal server error"
    })
})

const PORT = process.env.PORT || 5000



const startServer = async () => {
    await connectDB()

    app.listen(PORT, () => {
        console.log(`server is runing on port ${PORT}`)
    })
}

startServer()