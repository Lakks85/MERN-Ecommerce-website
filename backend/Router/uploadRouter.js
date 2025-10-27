import express from "express"
import { uploadSingleImage } from "../Controller/uploadImageController.js"
import multer from "multer"

const storage = multer.memoryStorage()
const upload = multer({ storage })

const router = express.Router()

router.post("/image", upload.single("image"), uploadSingleImage)

export default router