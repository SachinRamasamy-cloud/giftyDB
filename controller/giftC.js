const Gift = require("../model/Gift");

// Buy card & auto-deliver code
exports.buyCard = async (req, res) => {
    const { cardId } = req.params;
    try {
        const gift = await Gift.findOne({ cardId, delivered: false });
        if (!gift) return res.status(400).json({ message: "Out of stock" });

        gift.delivered = true;
        await gift.save();

        res.json({ message: "Gift card delivered", code: gift.code });
    } catch (error) {
        res.status(500).json({ message: "Something went wrong" });
    }
};

exports.getAllGifts = async (req, res) => {
    try {
        const gifts = await Gift.find().populate("cardId"); // optional to get card info
        res.json(gifts);
    } catch (error) {
        res.status(500).json({ message: "Something went wrong" });
    }
};