import express from "express"
import { addCartItems, deleteCartItem, getCartUser, mergeCart, updateCart } from "../Controller/cartController.js"
import { protect } from "../middleware/Auth.js"

const router = express.Router()

router.post("/add-cart", addCartItems)
router.put("/", updateCart)
router.delete("/", deleteCartItem)
router.get("/", getCartUser)
router.post("/merge", protect, mergeCart)

export default router 