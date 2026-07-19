const express = require("express")

const {
    registerUser,
    authUser,
    getProfile,
    updateProfile,
    getUsers
}
    =
    require("../controllers/userController")


const protect = require("../middleware/auth")
const upload = require("../middleware/upload")


const router = express.Router()


router.post("/signup", registerUser)

router.post("/login", authUser)


router.get(
    "/users",
    protect,
    getUsers
)


router.get(
    "/profile",
    protect,
    getProfile
)


router.put(
    "/profile",
    protect,
    upload.single("avatar"),
    updateProfile
)


module.exports = router