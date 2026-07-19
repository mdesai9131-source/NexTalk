require("dotenv").config()

const mongoose = require("mongoose")
const User = require("../models/userModel")

const setupPhoneAuth = async () => {
    if (!process.env.MONGO_URL) {
        throw new Error("MONGO_URL is missing in backend/.env")
    }

    await mongoose.connect(process.env.MONGO_URL)
    console.log("MongoDB connected")

    const indexes = await User.collection.indexes()
    const hasEmailIndex = indexes.some((index) => index.name === "email_1")

    if (hasEmailIndex) {
        await User.collection.dropIndex("email_1")
        console.log("Dropped old email_1 index")
    }
    else {
        console.log("No email_1 index found")
    }

    await User.collection.createIndex(
        {
            phone: 1
        },
        {
            unique: true,
            sparse: true,
            name: "phone_1"
        }
    )

    console.log("Phone auth index is ready")
}

setupPhoneAuth()
    .catch((error) => {
        console.error(error.message)
        process.exitCode = 1
    })
    .finally(async () => {
        await mongoose.disconnect()
    })
