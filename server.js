const express = require("express")
const dotenv = require("dotenv")
const cors = require("cors")
const connectDB = require("./db")

const userRoutes = require("./routes/userRoute")
const cardRoutes = require("./routes/cardRoute")
const giftRouter = require("./routes/giftRoute");

dotenv.config()
connectDB()

const app = express()
app.use(cors())
app.use(express.json())

app.use("/api/user", userRoutes)
app.use("/api/cards", cardRoutes)
app.use("/api/gifts", giftRouter);

app.listen(process.env.PORT, () => {
    console.log("Server Running")
})
