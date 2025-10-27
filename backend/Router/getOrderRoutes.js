import express from "express"
import { deleteOrder, updateOrder } from "../Controller/adminUserController.js"
import { getOrder } from "../Controller/getOrder.js"


const router = express.Router()
router.get("/getorders", getOrder)
router.put("/update-order/:id", updateOrder)
router.delete("/delete-order/:id", deleteOrder)


export default router