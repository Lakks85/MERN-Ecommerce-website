import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";


const API_URL = `${import.meta.env.VITE_BACKEND_URL}`

export const fetchAdminProducts = createAsyncThunk("adminProduct/fetchAdminProducts", async () => {
    const response = await axios.get(`${API_URL}/api/admin/get-products`, {
        headers: {
            Authorization: `Bearer ${localStorage.getItem("userToken")}`
        }
    })
    return response.data
})

export const createProduct = createAsyncThunk("adminProduct/createProduct", async (productData) => {
    const response = await axios.post(`${API_URL}/api/products/add`, productData, {
        headers: {
            Authorization: `Bearer ${localStorage.getItem("userToken")}`
        }
    })
    return response.data
})


export const updateProduct = createAsyncThunk("adminProduct/updateProduct", async ({ id, productData }) => {
    const response = await axios.put(`${API_URL}/api/products/updateproduct/${id}`, productData, {
        headers: {
            Authorization: `Bearer ${localStorage.getItem("userToken")}`
        }
    })
    return response.data
})

export const deleteProduct = createAsyncThunk("products/deleteproduct/", async (id) => {
    await axios.delete(`${API_URL}/api/products/deleteproduct/${id}`, {
        headers: {
            Authorization: `Bearer ${localStorage.getItem("userToken")}`
        }
    })
    return id
})

const adminProductSlice = createSlice({
    name: "adminProducts",
    initialState: {
        products: [],
        loading: false,
        error: null,
    },

    reducers: {},
    extraReducers: (builder) => {
        builder
            .addCase(fetchAdminProducts.pending, (state) => {
                state.loading = true
            })

            .addCase(fetchAdminProducts.fulfilled, (state, action) => {
                console.log("FETCHED:", action.payload)
                state.loading = false
                state.products = action.payload.products
            })

            .addCase(fetchAdminProducts.rejected, (state, action) => {
                state.loading = false
                state.error = action.error.message
            })

            .addCase(createProduct.fulfilled, (state, action) => {
                // state.loading = true
                state.products.push(action.payload)
            })
            .addCase(updateProduct.fulfilled, (state, action) => {
                const index = state.products.findIndex((product) => product._id === action.payload._id)

                if (index !== -1) {
                    state.products[index] = action.payload
                }
            })
            .addCase(deleteProduct.fulfilled, (state, action) => {
                state.products = state.products.filter((product) => product._id !== action.payload)
            })
    }
})

export default adminProductSlice.reducer;
