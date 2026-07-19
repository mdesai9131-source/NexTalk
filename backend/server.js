const express = require("express")
const cors = require("cors")
const dotenv = require("dotenv")
const http = require("http")
const { Server } = require("socket.io")
const connectDB = require("./config/db")
const userRoutes = require("./routes/userRoutes")
// Assuming you'll have an error handling middleware. If not, you should add one.
const { errorHandler } = require('./middleware/errorMiddleware');
const messageRoutes = require("./routes/messageRoutes")
const Message = require("./models/messageModel")
const User = require("./models/userModel")
const {connectSocket}=require("./socket/socket")

dotenv.config()
connectDB()

// Define Socket Events to prevent ReferenceErrors
const SOCKET_EVENTS = {
    ADD_USER: "addUser",
    ONLINE_USERS: "onlineUsers",
    SEND_MESSAGE: "sendMessage",
    RECEIVE_MESSAGE: "receiveMessage",
    MESSAGE_SEEN: "messageSeen",
    SEEN_UPDATE: "seenUpdate"
};

const app = express()
const server = http.createServer(app)
const io = new Server(server, {
    cors: {
        // Ensure this matches your frontend's origin
        origin: "http://localhost:5173"
    }
})

app.use(cors())
app.use(express.json())

app.use("/api/user", userRoutes)
app.use("/api/message", messageRoutes)

app.get("/", (req, res) => {
    res.send("API Working")
})

// Error handling middleware (should be last middleware)
app.use(errorHandler);

let onlineUsers = {}

io.on("connection", (socket) => {

    console.log("CONNECTED:", socket.id)

    socket.on(SOCKET_EVENTS.ADD_USER, async (userId) => {
        try {
            onlineUsers[userId] = socket.id

            await User.findByIdAndUpdate(
                userId,
                {
                    isOnline: true
                }
            )

            io.emit(
                SOCKET_EVENTS.ONLINE_USERS,
                Object.keys(onlineUsers)
            )
        } catch (error) {
            console.error("Error in addUser socket event:", error.message)
        }
    })

    socket.on(SOCKET_EVENTS.SEND_MESSAGE, (message) => {
        try {
            const receiverSocket = onlineUsers[message.receiver]

            if (receiverSocket) {
                io.to(receiverSocket).emit(
                    SOCKET_EVENTS.RECEIVE_MESSAGE,
                    message
                )
            }
        } catch (error) {
            console.error("Error in sendMessage socket event:", error.message)
        }
    })

    socket.on(SOCKET_EVENTS.MESSAGE_SEEN, async (data) => {
        try {
            await Message.updateMany(
                {
                    sender: data.sender
                },
                {
                    seen: true
                }
            )

            const senderSocket = onlineUsers[data.sender]

            if (senderSocket) {
                io.to(senderSocket).emit(
                    SOCKET_EVENTS.SEEN_UPDATE
                )
            }
        } catch (error) {
            console.error("Error in messageSeen socket event:", error.message)
        }
    })

    socket.on("disconnect", async () => {
        try {
            let offlineId = null

            Object.keys(onlineUsers).forEach(id => {
                if (onlineUsers[id] === socket.id) {
                    offlineId = id
                    delete onlineUsers[id]
                }
            })

            if (offlineId) {
                await User.findByIdAndUpdate(
                    offlineId,
                    {
                        isOnline: false,
                        lastSeen: new Date()
                    }
                )
            }

            io.emit(
                SOCKET_EVENTS.ONLINE_USERS,
                Object.keys(onlineUsers)
            )
        } catch (error) {
            console.error("Error in disconnect socket event:", error.message)
        }
    })
})

const PORT = process.env.PORT || 5000

server.listen(PORT, () => {
    console.log("Server running " + PORT)
})