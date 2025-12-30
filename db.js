const mongoose = require("mongoose")
// import mongoose from "mongoose"

const connectDB = async () => {
    try {
        await mongoose.connect(process.env.DB)
        console.log("DB is connected")
    } catch (error) {
        console.log(error);
        process.exit(1)

    }
}

module.exports = connectDB