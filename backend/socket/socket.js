const { Server } = require("socket.io")
let io
let users = {}

const connectSocket = (server) => {

    io = new Server(server, {
        cors: {
            origin: "http://localhost:5173",
            credentials: true
        }
    })

    io.on("connection", (socket) => {

        console.log("SOCKET CONNECT", socket.id)

        socket.on("addUser", (userId) => {

            users[userId] = socket.id

            console.log("USERS", users)

            io.emit(
                "onlineUsers",
                Object.keys(users)
            )

        })


        socket.on("disconnect", () => {

            for (let id in users) {

                if (users[id] === socket.id) {

                    delete users[id]

                }

            }

            io.emit(
                "onlineUsers",
                Object.keys(users)
            )

        })

    })

}


const getSocket = (id) => {

    return users[id]

}


module.exports = {
    connectSocket,
    getIO: () => io,
    getSocket
}