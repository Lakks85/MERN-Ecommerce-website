import express from "express"
import { config } from "dotenv";
import cors from "cors"
import { dbconnection } from "./database/dbConection.js";
import userRegister from "./Router/userRouter.js"
import { errorMiddleware } from "./middleware/errorMiddlware.js";
import cookieParser from "cookie-parser";
import userProducts from "./Router/productRouter.js"
import userCart from "./Router/cartRouter.js"
import checkoutRoutes from "./Router/checkoutRouter.js"
import orderRoutes from "./Router/orderRoute.js"
import imageRoutes from "./Router/uploadRouter.js"
import subscribeRoute from "./Router/subscriberRouter.js"
import adminRoute from "./Router/adminUser.js"
import productAdminRoutes from "./Router/productsRouter.js"
import getOrderRoutes from "./Router/getOrderRoutes.js"


const app = express()

config({ path: "./config/config.env" })

app.use(cors({
    origin: "http://localhost:5173",
    credentials: true
}))

app.use(express.json())
app.use(cookieParser())
app.use(express.urlencoded({ extended: true }))

app.use("/api/users", userRegister)
app.use("/api/products", userProducts)
app.use("/api/cart", userCart)
app.use("/api/checkout", checkoutRoutes)
app.use("/api/orders", orderRoutes)
app.use("/api/upload", imageRoutes)
app.use("/sub", subscribeRoute)
app.use("/api/admin/users/", adminRoute)
app.use("/api/admin", productAdminRoutes)
app.use("/api/adminorder", getOrderRoutes)


dbconnection()

app.use(errorMiddleware)

export default app;