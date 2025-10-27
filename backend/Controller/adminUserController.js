import { catchAsyncError } from "../middleware/catchAsyncError.js"
import ErrorHandler from "../middleware/errorMiddlware.js"
import Order from "../model/OrderModel.js"
import { User } from "../model/UserModel.js"

export const getUsers = catchAsyncError(async (req, res, next) => {
    const users = await User.find().select("-password")
    res.status(200).json({
        success: true,
        users
    })
})

export const addUsers = catchAsyncError(async (req, res, next) => {
    const { name, email, password, role } = req.body

    if (!name || !email || !password) {
        return next(new ErrorHandler("Please fill all inputs in the form"))
    }
    let user = await User.findOne({ email })
    if (user) {
        return next(new ErrorHandler("Email already exist", 400))
    }
    user = await User.create({ name, email, password, role: role || "customer" })
    user.password = undefined;
    res.status(200).json({
        success: true,
        message: "User added successfully",
        user
    })
})


export const updateUser = catchAsyncError(async (req, res, next) => {
    const { id } = req.params;
    const user = await User.findById(id);

    if (!user) {
        return next(new ErrorHandler("User not found", 404));
    }

    user.name = req.body.name || user.name;
    user.email = req.body.email || user.email;
    user.role = req.body.role || user.role;

    let updatedUser = await user.save();

    updatedUser.password = undefined;

    res.status(200).json({
        success: true,
        message: "User updated successfully",
        user: updatedUser,
    });
});

export const deleteUser = catchAsyncError(async (req, res, next) => {
    const { id } = req.params
    const user = await User.findById(id)

    if (user) {
        await user.deleteOne()
        res.status(200).json({
            success: true,
            message: "User delete successfully"
        })
    }
})

export const updateOrder = catchAsyncError(async (req, res, next) => {
    const { id } = req.params
    const order = await Order.findById(id)
    if (order) {
        order.status = req.body.status || order.status
        order.isDelivered = req.body.status === "Delivered" ? true : order.isDelivered
        order.deliveredAt = req.body.status === "Delivered" ? Date.now() : order.deliveredAt

        const updateOrder = await order.save()
        res.json(updateOrder)

    }
})

export const deleteOrder = catchAsyncError(async (req, res, next) => {
    const { id } = req.params
    const order = await Order.findById(id)
    if (order) {
        await order.deleteOne()

        res.status(200).json({
            success: true,
            message: "Order Removed"
        })
    }
})