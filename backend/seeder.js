import mongoose from "mongoose";
import { config } from "dotenv";
import { Product } from "./model/ProductModel.js"
import { User } from "./model/UserModel.js"
import products from "./data/products.js"

import Cart from "./model/CartItemModel.js";



config({ path: "./config/config.env" })


mongoose.connect(process.env.MONGO_URL, {
    dbName: "Ecommerce"
})



const seedData = async () => {
    try {
        await Product.deleteMany()
        await User.deleteMany()
        await Cart.deleteMany()

        const createdUser = await User.create({
            name: "Khan Ahmad",
            email: "khan@gmail.com",
            password: "123456",
            role: "admin"
        })

        const userID = createdUser._id

        const sampleProducts = products.map((product) => {
            return { ...product, user: userID }
        })
        await Product.insertMany(sampleProducts)

        console.log("product data added successfully")
        process.exit()
    } catch (error) {
        console.error("error seeding data", error)
        process.exit(1)
    }
}
seedData()
