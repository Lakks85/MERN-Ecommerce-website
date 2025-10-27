import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";


export const fetchProductsByFilters = createAsyncThunk(
    "products/fetchByFilters",
    async ({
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
        limit,
    }) => {
        const query = new URLSearchParams();
        if (collection) query.append("collection", collection);
        if (size) query.append("size", size);
        if (color) query.append("color", color);
        if (gender) query.append("gender", gender);
        if (minPrice) query.append("minPrice", minPrice);
        if (maxPrice) query.append("maxPrice", maxPrice);
        if (sortBy) query.append("sortBy", sortBy);
        if (search) query.append("search", search);
        if (category) query.append("category", category);
        if (material) query.append("material", material); // ✅ fixed
        if (brand) query.append("brand", brand);
        if (limit) query.append("limit", limit);

        const response = await axios.get(`${import.meta.env.VITE_BACKEND_URL}/api/products?${query.toString()}`
        );
        return response.data;
    }
);

export const fetchProductDetails = createAsyncThunk("products/fetchProductDetails", async (id, { rejectWithValue }) => {
    try {
        const response = await axios.get(`${import.meta.env.VITE_BACKEND_URL}/api/products/getsingle/${id}`);
        return response.data;
    } catch (error) {
        // Return detailed error for Redux and toast display
        return rejectWithValue(error.response?.data?.message || error.message || "Failed to fetch product details"
        );
    }
}
);


export const updateProduct = createAsyncThunk("products/updateProduct", async ({ id, productData }) => {
    const response = await axios.put(`${import.meta.env.VITE_BACKEND_URL}/api/products/updateproduct/${id}`, productData, {
        headers: {
            Authorization: `Bearer ${localStorage.getItem("userToken")}`
        }
    })
    return response.data
})

export const fetchSimilarProducts = createAsyncThunk("products/fetchSimilarProducts", async ({ id }) => {
    const response = await axios.get(`${import.meta.env.VITE_BACKEND_URL}/api/products/similar/${id}`)
    return response.data
})

const productSlice = createSlice({
    name: "products",
    initialState: {
        products: [],
        selectedProduct: null,
        similarProducts: [],
        loading: false,
        error: null,
        filters: {
            category: "",
            size: "",
            color: "",
            gender: "",
            brand: "",
            minPrice: "",
            maxPrice: "",
            sortBy: "",
            search: "",
            material: "",
            collection: ""
        }
    },

    reducers: {
        setFilters: (state, action) => {
            state.filters = { ...state.filters, ...action.payload }
        },
        clearFilters: (state) => {
            state.filters = {
                category: "",
                size: "",
                color: "",
                gender: "",
                brand: "",
                minPrice: "",
                maxPrice: "",
                sortBy: "",
                search: "",
                material: "",
                collection: ""
            }
        }
    },

    extraReducers: (builder) => {
        builder
            .addCase(fetchProductsByFilters.pending, (state) => {
                state.loading = true,
                    state.error = null
            })
            .addCase(fetchProductsByFilters.fulfilled, (state, action) => {
                state.loading = false,
                    state.products = Array.isArray(action.payload.products) ? action.payload.products : []
            })
            .addCase(fetchProductsByFilters.rejected, (state, action) => {
                state.loading = false,
                    state.error = action.error.message
            })

            //  Single  Product detail  
            .addCase(fetchProductDetails.pending, (state) => {
                state.loading = true,
                    state.error = null
            })
            .addCase(fetchProductDetails.fulfilled, (state, action) => {
                state.loading = false,
                    state.selectedProduct = action.payload.product || action.payload || null;
            })
            .addCase(fetchProductDetails.rejected, (state, action) => {
                state.loading = false,
                    state.error = action.payload || action.error.message || "Failed to fetch product details";
            })

            // update
            .addCase(updateProduct.pending, (state) => {
                state.loading = true,
                    state.error = null
            })
            .addCase(updateProduct.fulfilled, (state, action) => {
                state.loading = false;
                const updatedProduct = action.payload
                const index = state.products.findIndex((product) => product._id === updatedProduct._id)
                if (index !== -1) {
                    state.products[index] = updatedProduct
                }
            })
            .addCase(updateProduct.rejected, (state, action) => {
                state.loading = false,
                    state.error = action.error.message
            })
            //   Similar Products
            .addCase(fetchSimilarProducts.pending, (state) => {
                state.loading = true,
                    state.error = null
            })
            .addCase(fetchSimilarProducts.fulfilled, (state, action) => {
                state.loading = false,
                    state.similarProducts = action.payload.similarProducts || [];
            })
            .addCase(fetchSimilarProducts.rejected, (state, action) => {
                state.loading = false,
                    state.error = action.error.message
            })
    }
})

export const { setFilters, clearFilters } = productSlice.actions
export default productSlice.reducer
