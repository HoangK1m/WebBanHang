const mongoose = require("mongoose");

const productSchema = new mongoose.Schema(
    {
        name: {
            type: String,
            required: true,
            index: true
        },
        price: {
            type: Number,
            required: true
        },
        description: String,
        category: String,
        image: String,
        stock: {
            type: Number,
            default: 0
        },
        specifications: {
            brand: String,
            model: String,
            warranty: String,
            color: String,
            weight: String,
            dimensions: String,
            features: [String],
            rating: { type: Number, default: 0 },
            reviews: { type: Number, default: 0 }
        }
    },
    { timestamps: true }
);

module.exports = mongoose.model("Product", productSchema);
