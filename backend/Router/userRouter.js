import express from "express"
import { getProfile, login, userRegister } from "../Controller/userRegister.js"
import { protect } from "../middleware/Auth.js"

const router = express.Router()

router.post("/register", userRegister)
router.post("/login", login)
router.get("/profile", protect, getProfile)




export default router