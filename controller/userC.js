const User = require("../model/User.js")
const bcrypt = require("bcryptjs")
const jwt = require("jsonwebtoken")


exports.getall=async(req,res)=>{
    try {
        const user =await User.find()
        res.json(user)
    } catch (error) {
        res.status(400).json({message:"Failed To load the data"})
    }
}

exports.register = async (req, res) => {
    const { name, email, password } = req.body
    try {
        const exist = await User.findOne({ email })
        if (exist) {
            return res.status(400).json({ message: "User already registered" })

        }
        const hashP = await bcrypt.hash(password, 10)

        await User.create({
            name,
            email,
            password: hashP,
            xp:"10",
            orders:"hshsh"
        })
        res.status(201).json({ message: "Creeated Successfully" })

    } catch (error) {
        res.status(500).json({ message: "Server error" })
    }
}

exports.login = async (req, res) => {
    const { email, password } = req.body
    try {
        const user = await User.findOne({ email })
        if (!user)
            return res.status(400).json({ message: "Invalid Creditial" })
        const isMatch = await bcrypt.compare(password, user.password)
        if (!isMatch)
            return res.status(400).json({ message: "Invalid Creditial" })
        const token = jwt.sign(
            { id: user._id },
            process.env.JWTS,
            { expiresIn: "10d" }
        )


        res.json({
            token,
            user: {
                id: user._id,
                name: user.name,
                email: user.email
            }
        })
    } catch (error) {
        res.status(500).json({ message: "Server error" })
    }
}

// Get profile
exports.profile = async (req, res) => {
    try {
        const user = await User.findById(req.user.id).select("-password")
        res.json(user)
    } catch (error) {
        res.status(500).json({ message: "server Error" })
    }
}
