const Message = require("../models/messageModel")
const cloudinary = require("../config/cloudinary")
const { getIO, getSocket } = require("../socket/socket")


const sendMessage = async (req, res) => {

    try {

        let image = ""

        if (req.file) {

            const upload = await cloudinary.uploader.upload(
                req.file.path,
                {
                    folder: "chat"
                }
            )

            image = upload.secure_url

        }


        const message = await Message.create({

            sender: req.user._id,

            receiver: req.body.receiver,

            text: req.body.text,

            image

        })


        const receiverSocket = getSocket(
            String(req.body.receiver)
        )


        if (receiverSocket) {

            getIO()
                .to(receiverSocket)
                .emit(
                    "receiveMessage",
                    message
                )

        }


        res.json(message)


    } catch (error) {

        console.log(error)

        res.status(500).json({
            message: error.message
        })

    }

}



const getMessages = async (req, res) => {

    try {


        const messages = await Message.find({

            $or: [

                {
                    sender: req.user._id,
                    receiver: req.params.id
                },

                {
                    sender: req.params.id,
                    receiver: req.user._id
                }

            ]

        }).sort({
            createdAt: 1
        })


        res.json(messages)


    } catch (error) {

        res.status(500).json({
            message: error.message
        })

    }

}



module.exports = {
    sendMessage,
    getMessages
}