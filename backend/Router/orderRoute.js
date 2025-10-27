import express from "express"
import { getOrder, getSingleOrder } from "../Controller/OrderController.js"
import { admin, protect } from "../middleware/Auth.js"


const router = express.Router()

router.get("/get-orders", protect, admin, getOrder)
router.get("/myorder/:id", protect, admin, getSingleOrder)

export default router