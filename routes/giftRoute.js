const express = require("express");
const { buyCard, getAllGifts } = require("../controller/giftC"); // your controller

const router = express.Router();

// Buy a gift card (auto-deliver code)
router.post("/buy/:cardId", buyCard);
router.get("/", getAllGifts);

module.exports = router;
