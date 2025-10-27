import express from "express"
import { addUsers, deleteUser, getUsers, updateUser } from "../Controller/adminUserController.js";
import { admin, protect } from "../middleware/Auth.js"


const router = express.Router()

router.get("/getusers", protect, admin, getUsers)
router.post("/add", protect, admin, addUsers)
router.put("/update/:id", protect, admin, updateUser)
router.delete("/delete/:id", protect, admin, deleteUser)


export default router;