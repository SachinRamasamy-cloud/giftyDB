const mongoose = require("mongoose");

const giftSchema = new mongoose.Schema({
    cardId: { type: mongoose.Schema.Types.ObjectId, ref: "Card", required: true }, 
    code: { type: String, required: true },
    delivered: { type: Boolean, default: false } 
});

module.exports = mongoose.model("Gift", giftSchema);
