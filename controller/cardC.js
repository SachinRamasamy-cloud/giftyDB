const Card = require("../model/Card");

// Get all cards (Calculates price range for display)
exports.getallCard = async (req, res) => {
    try {
        const cards = await Card.find();

        const result = cards.map((card) => {
            // 1. Get all unused codes
            const available = card.codes.filter(c => !c.isUsed);
            
            // 2. Calculate Stock
            const stockCount = available.length;

            // 3. Find Price Range (e.g., "10 - 100") for display
            let priceDisplay = "Sold Out";
            if (stockCount > 0) {
                const prices = available.map(c => c.price);
                const min = Math.min(...prices);
                const max = Math.max(...prices);
                priceDisplay = min === max ? `$${min}` : `$${min} - $${max}`;
            }

            // 4. Security: Remove codes
            const cardData = card.toObject();
            delete cardData.codes; 

            return {
                ...cardData,
                stock: stockCount,
                priceDisplay: priceDisplay // Send string to frontend
            };
        });

        res.json(result);
    } catch (err) {
        res.status(400).json({ message: "Something Went Wrong" });
    }
};

// Get card by ID (Returns available price options)
exports.getbyid = async (req, res) => {
    try {
        const card = await Card.findById(req.params.id);
        if (!card) return res.status(400).json({ message: "Product not found" });

        // 1. Find which prices are in stock
        const availableCodes = card.codes.filter(c => !c.isUsed);
        
        // 2. Extract unique prices (e.g. [10, 20, 50])
        // We use Set to remove duplicates
        const priceOptions = [...new Set(availableCodes.map(c => c.price))].sort((a,b) => a - b);

        // 3. Security: Remove codes
        const cardData = card.toObject();
        delete cardData.codes;

        res.json({ 
            ...cardData, 
            stock: availableCodes.length,
            priceOptions: priceOptions // Frontend uses this to make buttons
        });
    } catch (error) {
        res.status(500).json({ message: "Something went wrong" });
    }
};

// BUY CARD logic (Requires Price now)
exports.buyCard = async (req, res) => {
    try {
        const { id } = req.params;
        const { amount } = req.body; // User MUST send { amount: 50 }

        if (!amount) return res.status(400).json({ message: "Please select an amount" });

        // 1. Find the card
        const card = await Card.findById(id);
        if (!card) return res.status(404).json({ message: "Card not found" });

        // 2. Find a code that matches the PRICE and is NOT USED
        const codeToSell = card.codes.find(c => c.price == amount && c.isUsed === false);

        if (!codeToSell) {
            return res.status(400).json({ message: `No $${amount} codes available` });
        }

        // 3. Mark as used
        codeToSell.isUsed = true;
        await card.save();

        // 4. Return the code
        res.json({ 
            message: "Purchase Successful", 
            code: codeToSell.code,
            price: codeToSell.price
        });

    } catch (error) {
        console.log(error);
        res.status(500).json({ message: "Transaction Failed" });
    }
};

exports.creates = async (req, res) => {
    try {
        const card = await Card.create(req.body);
        res.status(200).json(card);
    } catch (err) {
        res.status(400).json({ message: "Error creating card" });
    }
};