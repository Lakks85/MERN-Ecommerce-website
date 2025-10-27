import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";


export const fetchAllOrders = createAsyncThunk("adminOrder/fetchAllOrders", async (_, { rejectWithValue }) => {
    try {
        const response = await axios.get(`${import.meta.env.VITE_BACKEND_URL}/api/adminorder/getorders`,
            {
                headers: {
                    Authorization: `Bearer ${localStorage.getItem("userToken")}`
                },
            }
        )
        return response.data
    } catch (error) {
        console.log(error)
        return rejectWithValue(error.response.data)
    }
})

export const updateOrderStatus = createAsyncThunk("adminOrder/updateOrderStatus", async ({ id, status }, { rejectWithValue }) => {
    try {
        const response = await axios.put(`${import.meta.env.VITE_BACKEND_URL}/api/adminorder/update-order/${id}`, { status },
            {
                headers: {
                    Authorization: `Bearer ${localStorage.getItem("userToken")}`
                }
            }
        )
        return response.data
    } catch (error) {
        console.log(error)
        return rejectWithValue(error.response.data)
    }
})

export const deleteOrder = createAsyncThunk("adminOrder/deleteOrder", async (id, { rejectWithValue }) => {
    try {
        await axios.delete(`${import.meta.env.VITE_BACKEND_URL}/api/adminorder/delete-order/${id}`,
            {
                headers: {
                    Authorization: `Bearer ${localStorage.getItem("userToken")}`
                }
            }
        )
        return id
    } catch (error) {
        console.log(error)
        return rejectWithValue(error.response.data)
    }
})

const adminOrderSlice = createSlice({
    name: "adminOrders",
    initialState: {
        orders: [],
        totalOrders: 0,
        totalSales: 0,
        loading: false,
        error: null
    },
    reducers: {},
    extraReducers: (builder) => {
        builder
            .addCase(fetchAllOrders.pending, (state) => {
                state.loading = true;
                state.error = null
            })
            .addCase(fetchAllOrders.fulfilled, (state, action) => {
                state.loading = false;
                state.orders = action.payload.orders || []
                state.totalOrders = state.orders.length;

                state.totalSales = state.orders.reduce((acc, order) => acc + order.totalPrice, 0);

            })

            .addCase(fetchAllOrders.rejected, (state, action) => {
                state.loading = false,
                    state.error = action.payload.message
            })
            .addCase(updateOrderStatus.fulfilled, (state, action) => {
                const updateOrder = action.payload
                const orderIndex = state.orders.findIndex(
                    (order) => order._id === updateOrder._id
                )
                if (orderIndex !== -1) {
                    state.orders[orderIndex] = updateOrder
                }
            })

            .addCase(deleteOrder.fulfilled, (state, action) => {
                state.orders = state.orders.filter(
                    (order) => order._id !== action.payload
                )
            })
    }
})

export default adminOrderSlice.reducer;
