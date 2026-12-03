const mongoose = require("mongoose");

const reservationSchema = new mongoose.Schema(
    {
        restaurant: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "Restaurant",
            required: true,
            user: {
                type: mongoose.Schema.Types.ObjectId,
                ref: "User",
                required: true,
            },
        },
        date: { type: Date, required: true },
        time: { type: String, required: true, trim: true },
        partySize: { type: Number, required: true, min: 1 },
        status: {
            type: String,
            enum: ["pendiente", "confirmada", "cancelada"],
            default: "pendiente",
        },
    },
    { timestamps: true }
);

module.exports = mongoose.model("Reservation", reservationSchema);