import express from "express"
import { subscribers } from "../Controller/subscriberController.js"


const router = express.Router()

router.post("/subscribe", subscribers)

export default router