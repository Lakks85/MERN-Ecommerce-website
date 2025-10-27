import express from "express"
import { getProducts } from "../Controller/AdminProductS.js"



const router = express.Router()
router.get("/get-products", getProducts)

export default router