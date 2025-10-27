import { catchAsyncError } from "../middleware/catchAsyncError.js";
import { Subscribers } from "../model/SubscriberModel.js"
import ErrorHandler from "../middleware/errorMiddlware.js";

export const subscribers = catchAsyncError(async (req, res, next) => {
    const { email } = req.body

    if (!email) {
        return next(new ErrorHandler("Email not found"))
    }

    let subscribe = await Subscribers.findOne({ email })

    if (subscribe) {
        return next(new ErrorHandler("Email already subscribe", 400))
    }

    subscribe = await Subscribers.create({ email })

    res.status(200).json({
        success: true,
        message: "Your Email is Successfully Subscribe"
    })
})