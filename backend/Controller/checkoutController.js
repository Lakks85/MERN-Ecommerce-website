import express from "express"
import Checkout from "../model/CheckoutModel.js"
import Cart from "../model/CartItemModel.js"
// import Product from "../model/ProductModel.js"
import Order from "../model/OrderModel.js"

import { catchAsyncError } from "../middleware/catchAsyncError.js"
import ErrorHandler from "../middleware/errorMiddlware.js";

export const checkOutItems = catchAsyncError(async (req, res, next) => {
    const { checkoutItems, shippingAddress, paymentMethod, totalPrice } = req.body

    if (!checkoutItems || checkoutItems.length === 0) {
        return next(new ErrorHandler("No Items in Checkout", 400))
    }
    const newCheckout = await Checkout.create({
        user: req.user._id,
        checkoutItems: checkoutItems,
        shippingAddress,
        paymentMethod,
        totalPrice,
        paymentStatus: "Pending",
        isPaid: false
    })

    console.log((`checkout create for user ${req.user._id}`))
    res.status(200).json({
        success: true,
        newCheckout
    })
})

export const updateCheckout = catchAsyncError(async (req, res, next) => {
    const { paymentStatus, paymentDetails } = req.body
    const { id } = req.params

    const checkout = await Checkout.findById(id)
    if (!checkout) {
        return next(new ErrorHandler("Checkout not found", 400))
    }

    if (paymentStatus === "paid") {
        checkout.isPaid = true,
            checkout.paymentStatus = paymentStatus,
            checkout.paymentDetails = paymentDetails,
            checkout.paidAt = Date.now()

        await checkout.save()

        res.status(200).json(checkout)

    }
})

export const finalizedItem = catchAsyncError(async (req, res, next) => {
    const { id } = req.params;
    const checkout = await Checkout.findById(id)

    if (!checkout) {
        return next(new ErrorHandler("Checkout not found", 400))
    }

    if (checkout.isPaid && !checkout.isFinalized) {
        const finalOrder = await Order.create({
            user: checkout.user,
            orderItems: checkout.checkoutItems,
            shippingAddress: checkout.shippingAddress,
            paymentMethod: checkout.paymentMethod,
            totalPrice: checkout.totalPrice,
            isPaid: true,
            paidAt: checkout.paidAt,
            isDelivered: false,
            paymentStatus: "paid",
            paymentDetails: checkout.paymentDetails
        })

        checkout.isFinalized = true;
        checkout.finalizedAt = Date.now()

        await checkout.save()

        await Cart.findOneAndDelete({ user: checkout.user })
        res.status(201).json(finalOrder)
    } else if (checkout.isFinalized) {
        return next(new ErrorHandler("Checkout already finalized", 400))
    } else {
        return next(new ErrorHandler("Checkout not paid", 400))
    }
})