import express from "express"
import { deleteProduct, getAllProducts, getbestSeller, getNewArrivals, getsimilarProducts, getSingleProduct, productRegister, productUpdate } from "../Controller/productController.js";
import { admin, protect } from "../middleware/Auth.js"



const router = express.Router();

router.post("/add", protect, admin, productRegister)
router.get('/', getAllProducts)
router.put("/updateproduct/:id", protect, admin, productUpdate)
router.delete("/deleteproduct/:id", protect, admin, deleteProduct)
router.get("/getsingle/:id", getSingleProduct)
router.get("/similar/:id", getsimilarProducts)
router.get("/best-seller", getbestSeller)
router.get("/new-arrival", getNewArrivals)

export default router