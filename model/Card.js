const mongoose = require("mongoose");

const cardSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true
    },
    category: {
        type: String,
        required: true
    },
    rating: {
        type: String,
        default: "5.0"
    },
    image: {
        type: String,
        required: true
    },
    codes: [{
        code: { 
            type: String, 
            required: true 
        },
        price: { 
            type: Number, 
            required: true 
        },
        isUsed: { 
            type: Boolean, 
            default: false 
        }
    }]
});

module.exports = mongoose.model("Card", cardSchema);