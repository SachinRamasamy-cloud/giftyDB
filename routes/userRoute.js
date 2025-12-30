const express = require("express")
const midle = require("../midleware/auth")

const {
  register,
  login,
  profile,
  getall
} = require("../controller/userC")

const router = express.Router()

router.post("/register", register)
router.post("/login", login)
router.get("/user", getall)
router.get("/profile", midle, profile)

module.exports = router
