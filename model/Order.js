const mongoose = require("mongoose")


const orderSchema = new mongoose.Schema({
    id: {
        type: String,
        required: true
    },
    cardId: {
        type: String,
        required: true
    },
    date: {
        type: String,
        required: true
    },
    item: {
        type: String,
        required: true
    },
    amount: {
        type: String,
        required: true
    },
    status: {
        type: String,
        required: true
    }
});

module.exports = mongoose.model("Order", orderSchema)