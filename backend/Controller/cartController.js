import { catchAsyncError } from "../middleware/catchAsyncError.js";
import ErrorHandler from "../middleware/errorMiddlware.js";
import { Product } from "../model/ProductModel.js";
import Cart from "../model/CartItemModel.js"

const getCart = async (userId, guestId) => {
    if (userId) {
        return await Cart.findOne({ user: userId })
    } else if (guestId) {
        return await Cart.findOne({ guestId })
    }
    return null
}

export const addCartItems = catchAsyncError(async (req, res, next) => {

    const { productId, quantity, size, color, guestId, userId } = req.body
    const product = await Product.findById(productId)
    if (!product) {
        return next(new ErrorHandler("Product not found", 400))
    }
    let cart = await getCart(userId, guestId)
    if (cart) {
        const productIndex = cart.products.findIndex
            ((p) =>
                p.productId.toString() === productId &&
                p.size === size &&
                p.color === color
            );

        if (productIndex > -1) {
            cart.products[productIndex].quantity += quantity
        } else {
            cart.products.push({
                productId,
                name: product.name,
                image: product.images[0].url,
                price: product.price,
                size,
                color,
                quantity
            })
        }

        cart.totalPrice = cart.products.reduce(
            (acc, item) => acc + item.price * item.quantity,
            0
        )

        await cart.save()
        return res.status(200).json(cart)
    } else {
        const newCart = await Cart.create({
            user: userId ? userId : undefined,
            guestId: guestId ? guestId : "guest_" + new Date().getTime(),
            products: [
                {
                    productId,
                    name: product.name,
                    image: product.images[0].url,
                    price: product.price,
                    size,
                    color,
                    quantity
                },
            ],
            totalPrice: product.price * quantity
        })

        return res.status(201).json({
            success: true,
            newCart
        })
    }
})

export const updateCart = catchAsyncError(async (req, res, next) => {
    const { productId, quantity, size, color, guestId, userId } = req.body
    let cart = await getCart(userId, guestId)

    if (!cart) {
        return next(new ErrorHandler('Cart not found', 400))
    }

    const productIndex = cart.products.findIndex(
        (p) =>
            p.productId.toString() === productId) &&
        p.size === size &&
        p.color === color

    if (productIndex > -1) {

        if (quantity > 0) {
            cart.products[productIndex].quantity = quantity
        }
    } else {
        cart.products.splice(productIndex, 1)
    }
    cart.totalPrice = cart.products.reduce(
        (acc, item) => acc + item.price * item.quantity,
        0
    )

    await cart.save()

    return res.status(200).json(cart)
})

export const deleteCartItem = catchAsyncError(async (req, res, next) => {
    const { productId, quantity, size, color, guestId, userId } = req.body
    let cart = await getCart(userId, guestId)

    if (!cart) {
        return next(new ErrorHandler('Cart not found', 400))
    }

    const productIndex = cart.products.findIndex(
        (p) =>
            p.productId.toString() === productId &&
            p.size === size &&
            p.color === color
    );

    if (productIndex > -1) {
        if (quantity > 0) {
            cart.products[productIndex].quantity = quantity
        } else {
            cart.products.splice(productIndex, 1)
        }

        cart.totalPrice = cart.products.reduce(
            (acc, item) => acc + item.price * item.quantity,
            0
        )
        await cart.save()
        return res.status(200).json(cart)
    } else {
        return next(new ErrorHandler("Product not found in cart", 400))
    }
})

export const getCartUser = catchAsyncError(async (req, res, next) => {
    const { userId, guestId } = req.query
    const cart = await getCart(userId, guestId)

    if (!cart) {
        return next(new ErrorHandler("No Cart found "))
    }

    res.status(200).json(cart)
})

export const mergeCart = catchAsyncError(async (req, res, next) => {
    const { guestId } = req.body

    try {
        const guestCart = await Cart.findOne({ guestId })
        const userCart = await Cart.findOne({ user: req.user._id })

        if (guestCart) {
            if (guestCart.products.length === 0) {
                return next(new ErrorHandler("Guest cart is empty", 400))
            }
            if (userCart) {
                guestCart.products.forEach((guestItem) => {
                    const productIndex = cartUser.products.findIndex(
                        (item) =>
                            item.productId.toString() === guestItem.productId.toString() &&
                            item.size === guestItem.size &&
                            item.color === guestItem.color
                    )
                    if (productIndex > -1) {
                        userCart.products[productIndex].quantity += guestItem.quantity
                    } else {
                        userCart.products.push(guestItem)
                    }
                })

                userCart.totalPrice = userCart.products.reduce(
                    (acc, item) => acc + item.price * item.quantity,
                    0
                )
                await userCart.save()

                try {
                    await Cart.findOneAndDelete({ guestId })
                } catch (error) {
                    console.log("Error deleting guest cart", error)
                }
                res.status(200).json(guestCart)
            } else {
                guestCart.user = req.user._id;
                guestCart.guestId = undefined;
                await guestCart.save()
                res.status(200).json(guestCart)
            }
        } else {
            if (userCart) {
                return res.status(200).json(userCart)
            }
            return next(new ErrorHandler("Guest cart not found", 400))
        }
    } catch (error) {
        console.log(error)
        return next(new ErrorHandler("Server Error", 400))
    }
})