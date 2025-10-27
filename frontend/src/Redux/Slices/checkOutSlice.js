import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";

// ✅ Async Thunk to create checkout
export const createCheckOut = createAsyncThunk("checkout/createCheckOut", async (checkoutdata, { rejectWithValue }) => {
    try {
        const response = await axios.post(`${import.meta.env.VITE_BACKEND_URL}/api/checkout/addcheckoutitem`, checkoutdata, {
            headers: {
                Authorization: `Bearer ${localStorage.getItem("userToken")}`
            },
        }
        );
        return response.data;
    } catch (error) {
        console.error("Checkout creation failed:", error);
        return rejectWithValue(error.response?.data || { message: "Network error" });
    }
});

// ✅ Slice
const checkoutSlice = createSlice({
    name: "checkout",
    initialState: {
        checkout: null,
        loading: false,
        error: null,
        success: false,
    },
    reducers: {},
    extraReducers: (builder) => {
        builder
            .addCase(createCheckOut.pending, (state) => {
                state.loading = true;
                state.error = null;
                state.success = true
            })
            .addCase(createCheckOut.fulfilled, (state, action) => {
                state.loading = false;
                state.checkout = action.payload;
            })
            .addCase(createCheckOut.rejected, (state, action) => {
                state.loading = false;
                state.error = action.payload.message;
            });
    },
});

export default checkoutSlice.reducer;
