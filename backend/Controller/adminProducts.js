import { catchAsyncError } from "../middleware/catchAsyncError.js";
import { Product } from "../model/ProductModel.js"


export const getProducts = catchAsyncError(async (req, res, next) => {
    const products = await Product.find({})
    res.status(200).json({
        sucesss: true,
        products
    })
})