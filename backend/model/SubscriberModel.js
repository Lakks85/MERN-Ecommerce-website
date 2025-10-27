import mongoose from "mongoose";

const subscriberSchema = new mongoose.Schema({
    email: {
        type: String,
        required: true,
        trim: true,
        lowercase: true

    },

    subscriberAt: {
        type: Date,
        default: Date.now,
    }
})

export const Subscribers = mongoose.model("Subscriber", subscriberSchema)