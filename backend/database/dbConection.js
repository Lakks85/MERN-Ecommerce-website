import mongoose from "mongoose";


export const dbconnection = () => {
    mongoose.connect(process.env.MONGO_URL,{
        dbName: "Ecommerce"
    }).then(() => {
        console.log("db is connected successfully")
    }).catch((error) => {
        console.log(`Something error while connecting to database:${error}`)
    })
}

