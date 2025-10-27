import express from "express"
import { checkOutItems, finalizedItem, updateCheckout } from "../Controller/checkoutController.js"
import { protect } from "../middleware/Auth.js"


const router = express.Router()

router.post("/addcheckoutitem", protect, checkOutItems)
router.put("/update-items/:id", protect, updateCheckout)
router.post('/:id/finalize', protect, finalizedItem)

export default router