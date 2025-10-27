
import { catchAsyncError } from "../middleware/catchAsyncError.js";
import ErrorHandler from "../middleware/errorMiddlware.js";
import { Product } from "../model/ProductModel.js"

export const productRegister = catchAsyncError(async (req, res, next) => {
    const {
        name,
        description,
        price,
        discountPrice,
        countInStock,
        sku,
        category,
        brand,
        sizes,
        colors,
        collections,
        material,
        gender,
        images,
        isFeature,
        isPublished,
        tags,
        dimensions,
        weight,
    } = req.body;

    if (
        !name ||
        !description ||
        !price ||
        !discountPrice ||
        !countInStock ||
        !sku ||
        !category ||
        !brand ||
        !sizes ||
        !colors ||
        !collections ||
        !material ||
        !gender ||
        !images ||
        !isFeature ||
        !isPublished ||
        !tags ||
        !dimensions ||
        !weight) {
        return next(new ErrorHandler("Please fill full form", 400))
    }

    await Product.create({
        name,
        description,
        price,
        discountPrice,
        countInStock,
        sku,
        category,
        brand,
        sizes,
        colors,
        collections,
        material,
        gender,
        images,
        isFeature,
        isPublished,
        tags,
        dimensions,
        weight,
        user: req.user._id
    })

    res.status(200).json({
        success: true,
        message: "Product register successfully"
    })

})


export const productUpdate = catchAsyncError(async (req, res, next) => {
    const { id } = req.params;
    const products = await Product.findById(id)

    if (!products) {
        return next(new ErrorHandler("Products not found", 400))
    }

    const updatedProduct = await Product.findByIdAndUpdate(id, req.body, { new: true })
    res.status(200).json({
        success: true,
        message: "Products Update Successfully",
        updatedProduct
    })
})

export const deleteProduct = catchAsyncError(async (req, res, next) => {
    const { id } = req.params;
    const product = await Product.findById(id)

    if (!product) {
        return next(new ErrorHandler("Product not found!", 400))
    }

    await Product.findByIdAndDelete(id)
    res.status(200).json({
        success: true,
        message: "Product delete successfully"
    })
})

export const getAllProducts = catchAsyncError(async (req, res, next) => {
    const {
        collection,
        size,
        color,
        gender,
        minPrice,
        maxPrice,
        sortBy,
        search,
        category,
        material,
        brand,
        limit } = req.query

    let query = {}

    if (collection && collection.toLocaleLowerCase() !== "all") {
        query.collections = collection
    }

    if (category && category.toLocaleLowerCase() !== "all") {
        query.category = category
    }

    if (material) {
        query.material = { $in: material.split(",") }
    }

    if (brand) {
        query.brand = { $in: brand.split(",") }
    }

    if (size) {
        query.sizes = { $in: size.split(",") }
    }

    if (color) {
        query.colors = { $in: [color] }
    }

    if (gender) {
        query.gender = gender
    }

    if (minPrice || maxPrice) {
        query.price = {}
        if (minPrice) query.price.$gte = Number(minPrice)
        if (maxPrice) query.price.$lte = Number(maxPrice)
    }

    if (search) {
        query.$or = [
            { name: { $regex: search, $options: "i" } },
            { description: { $regex: search, $options: "i" } }
        ]
    }

    let sort = {}

    if (sortBy) {
        switch (sortBy) {
            case "priceAsc":
                sort = { price: 1 };
                break;

            case "priceDesc":
                sort = { price: -1 }
                break

            case "popularity":
                sort = { rating: 1 }
                break
            default:
                break
        }
    }

    let products = await Product.find(query).sort(sort).limit(Number(limit) || 0)
    res.status(200).json({
        products
    })

})


export const getSingleProduct = catchAsyncError(async (req, res, next) => {
    const { id } = req.params;
    console.log(id)
    const product = await Product.findById(id)

    if (!product) {
        return next(new ErrorHandler("Product not found", 400))
    }

    res.status(200).json({
        success: true,
        product
    })
})

export const getsimilarProducts = catchAsyncError(async (req, res, next) => {
    const { id } = req.params

    const product = await Product.findById(id)

    if (!product) {
        return next(new ErrorHandler("No Products found", 400))
    }
    const similarProducts = await Product.find({
        _id: { $ne: id },
        gender: product.gender,
        category: product.category
    }).limit(20)
    res.status(200).json({
        success: true,
        similarProducts
    })
})

export const getbestSeller = catchAsyncError(async (req, res, next) => {

    const best = await Product.findOne().sort({ rating: -1 })
    if (!best) {
        return next(new ErrorHandler("No best seller found", 400))
    }
    res.status(200).json({
        success: true,
        best
    })
})

export const getNewArrivals = async (req, res) => {
    const newArrivals = await Product.find().sort({ createdAt: -1 }).limit(8)
    res.status(200).json({
        success: true,
        newArrivals
    })
}