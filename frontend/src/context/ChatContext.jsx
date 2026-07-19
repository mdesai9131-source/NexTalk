import { createContext, useState } from "react"
import { io } from "socket.io-client"

export const ChatContext = createContext()

const socket = io(
    "http://localhost:5000",
    {
        autoConnect: false
    }
)

function ChatProvider({ children }) {

    const [selectedUser, setSelectedUser] = useState(null)

    const [onlineUsers, setOnlineUsers] = useState([])


    const connectSocket = () => {

        const user = JSON.parse(
            localStorage.getItem("user")
        )

        if (!user) return


        if (!socket.connected) {

            socket.connect()

        }


        socket.emit(
            "addUser",
            user._id
        )


        socket.on(
            "onlineUsers",
            (data) => {

                setOnlineUsers(data)

            }
        )


    }



    return (

        <ChatContext.Provider

            value={{

                selectedUser,

                setSelectedUser,

                socket,

                onlineUsers,

                connectSocket

            }}

        >

            {children}

        </ChatContext.Provider>

    )

}


export default ChatProvider