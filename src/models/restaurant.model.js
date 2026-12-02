const mongoose = require('mongoose');

const restaurantSchema = new mongoose.Schema(
    {
        name: { type: String, required: true, trim: true },
        direction: { type: String, required: true, trim: true},
        cuisine: { type: String, required: true, trim: true },
        capacity: { type: Number, required: true, min: 1 },
    },
    {timestamps: true,}
);

module.exports = mongoose.model('Restaurant', restaurantSchema);

