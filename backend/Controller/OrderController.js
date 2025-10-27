import { catchAsyncError } from "../middleware/catchAsyncError.js";
import ErrorHandler from "../middleware/errorMiddlware.js";
import Order from "../model/OrderModel.js";

export const getOrder = catchAsyncError(async (req, res, next) => {
    const order = await Order.find({ user: req.user._id }).sort({ createAt: -1 })
    res.status(200).json({
        success: true,
        order
    })
})

export const getSingleOrder = catchAsyncError(async (req, res, next) => {
    const { id } = req.params;
    const order = await Order.findById(id)

    if (!order) {
        return next(new ErrorHandler("No order found", 400))
    }

    res.status(200).json({
        success: true,
        order
    })
})