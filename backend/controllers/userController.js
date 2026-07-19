const User = require("../models/userModel")
const asyncHandler = require("express-async-handler")
const bcrypt = require("bcryptjs")
const jwt = require("jsonwebtoken")
const cloudinary = require("../config/cloudinary")


const generateToken = (id) => {
    return jwt.sign(
        { id },
        process.env.JWT_SECRET,
        { expiresIn: "30d" }
    )
}


// REGISTER

const registerUser = asyncHandler(async (req, res) => {

    const { name, email, password } = req.body

    if (!name || !email || !password) {
        res.status(400)
        throw new Error("All fields required")
    }


    const exists = await User.findOne({ email })

    if (exists) {
        res.status(400)
        throw new Error("User already exists")
    }


    const hash = await bcrypt.hash(password, 10)


    const user = await User.create({
        name,
        email,
        password: hash
    })


    res.json({

        user: {
            _id: user._id,
            name: user.name,
            email: user.email,
            avatar: user.avatar,
            bio: user.bio
        },

        token: generateToken(user._id)

    })


})




// LOGIN

const authUser = asyncHandler(async (req, res) => {


    const { email, password } = req.body


    const user = await User.findOne({ email })


    if (user && await bcrypt.compare(password, user.password)) {


        res.json({

            user: {
                _id: user._id,
                name: user.name,
                email: user.email,
                avatar: user.avatar,
                bio: user.bio
            },

            token: generateToken(user._id)

        })


    } else {

        res.status(401)
        throw new Error("Invalid login")

    }


})




// PROFILE GET

const getProfile = asyncHandler(async (req, res) => {


    const user = await User.findById(
        req.user._id
    )
        .select("-password")


    res.json(user)



})




// PROFILE UPDATE


const updateProfile = asyncHandler(async (req, res) => {


    const user = await User.findById(req.user._id)


    if (!user) {

        res.status(404)
        throw new Error("User not found")

    }



    user.name = req.body.name || user.name

    user.bio = req.body.bio || user.bio



    if (req.file) {


        const result =
            await cloudinary.uploader.upload(
                req.file.path,
                {
                    folder: "telegram_profile"
                }
            )


        user.avatar = result.secure_url

    }



    const updated = await user.save()


    res.json(updated)


})

const getUsers = asyncHandler(async (req, res) => {

    const users = await User.find({
        _id: {
            $ne: req.user._id
        }
    }).select("-password")

    res.json(users)

})



module.exports = {

    registerUser,
    authUser,
    getProfile,
    updateProfile,
    getUsers
}