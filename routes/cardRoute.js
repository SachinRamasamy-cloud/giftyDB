const express = require("express");
const { getallCard, getbyid, creates, buyCard } = require("../controller/cardC");

const router = express.Router();

// Get all cards
router.get("/", getallCard);

// Get a card by ID
router.get("/:id", getbyid);

// Create a new card
router.post("/", creates);

// Buy a card (Needs :id so controller can find the specific card)
router.post("/buy/:id", buyCard);

module.exports = router;