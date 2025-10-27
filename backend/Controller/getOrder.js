import { catchAsyncError } from "../middleware/catchAsyncError.js";
import Order from "../model/OrderModel.js";


export const getOrder = catchAsyncError(async (req, res, next) => {
    const orders = await Order.find({})
    res.status(200).json({
        success: true,
        orders
    })
})