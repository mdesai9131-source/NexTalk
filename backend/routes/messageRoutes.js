const express = require("express")
const {
    sendMessage,
    getMessages
} = require("../controllers/messageController")

const protect = require("../middleware/auth")
const upload = require("../middleware/upload")

const router = express.Router()

router.post(
    "/send",
    protect,
    upload.single("image"),
    sendMessage
)

router.get(
    "/:id",
    protect,
    getMessages
)

module.exports = router