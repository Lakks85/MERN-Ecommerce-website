import streamifier from "streamifier"
import { catchAsyncError } from "../middleware/catchAsyncError.js"
import ErrorHandler from "../middleware/errorMiddlware.js"
import { config } from "dotenv";
import { v2 as cloudinary } from "cloudinary";

config({ path: "./config/config.env" })


cloudinary.config({
    cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
    api_key: process.env.CLOUDINARY_API_KEY,
    api_secret: process.env.CLOUDINARY_API_SECRET
})

export const uploadSingleImage = catchAsyncError(async (req, res, next) => {
    if (!req.file) {
        return next(new ErrorHandler("No file upload", 400))
    }
    const streamUpload = (fileBuffer) => {
        return new Promise((resolve, reject) => {
            const stream = cloudinary.uploader.upload_stream((error, result) => {
                if (result) {
                    resolve(result)
                } else {
                    reject(error)
                }
            })
            streamifier.createReadStream(fileBuffer).pipe(stream)
        })
    }
    const result = await streamUpload(req.file.buffer)

    res.status(200).json({ imageUrl: result.secure_url })
})











