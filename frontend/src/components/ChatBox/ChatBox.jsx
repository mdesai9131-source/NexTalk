import "./ChatBox.css"
import { useContext, useEffect, useState, useRef } from "react"
import { ChatContext } from "../../context/ChatContext"
import api from "../../api/api"
function ChatBox() {
    const { selectedUser, setSelectedUser } = useContext(ChatContext)
    const [messages, setMessages] = useState([])
    const [text, setText] = useState("")
    const [image, setImage] = useState(null)
    const boxRef = useRef()
    const myUser = JSON.parse(localStorage.getItem("user"))
    const token = localStorage.getItem("token")
    const getMessages = async () => {
        try {
            if (!selectedUser) return
            const { data } = await api.get("/message/" + selectedUser._id, {
                headers: { Authorization: "Bearer " + token }
            })
            setMessages(data)
        } catch (e) {
            console.log(e)
        }
    }
    useEffect(() => {
        getMessages()
        let interval = setInterval(() => {
            getMessages()
        }, 1000)
        return () => clearInterval(interval)
    }, [selectedUser])
    useEffect(() => {
        boxRef.current?.scrollTo({
            top: boxRef.current.scrollHeight,
            behavior: "smooth"
        })
    }, [messages])
    const sendMessage = async () => {
        try {
            if (!text.trim() && !image) return
            let msg = text
            setText("")
            const formData = new FormData()
            formData.append("receiver", selectedUser._id)
            formData.append("text", msg)
            if (image) {
                formData.append("image", image)
            }
            await api.post("/message/send", formData, {
                headers: {
                    Authorization: "Bearer " + token,
                    "Content-Type": "multipart/form-data"
                }
            })
            setImage(null)
            getMessages()
        } catch (e) {
            console.log(e)
        }
    }
    if (!selectedUser) {
        return (
            <div className="chat">
                <h2>Select User To Chat</h2>
            </div>
        )
    }
    return (
        <div className="chat">
            <div className="header">
                <button onClick={() => setSelectedUser(null)}>←</button>
                <div className="chat-user">
                    <img src={selectedUser.avatar || "https://cdn-icons-png.flaticon.com/512/149/149071.png"} />
                    <div>
                        <h3>{selectedUser.name}</h3>
                        <span>🟢 online</span>
                    </div>
                </div>
            </div>
            <div className="messages" ref={boxRef}>
                {messages.map(msg => {
                    let sender = msg.sender?._id || msg.sender
                    return (
                        <div key={msg._id} className={String(sender) === String(myUser._id) ? "msg me" : "msg other"}>
                            {msg.image && <img className="msg-img" src={msg.image} />}
                            {msg.text && <p>{msg.text}</p>}
                            <span className="time">
                                {new Date(msg.createdAt).toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })}
                            </span>
                        </div>
                    )
                })}
            </div>
            <div className="input">
                <label>
                    📎
                    <input hidden type="file" onChange={(e) => setImage(e.target.files[0])} />
                </label>
                <input value={text} onChange={(e) => setText(e.target.value)} onKeyDown={(e) => {
                    if (e.key === "Enter") {
                        sendMessage()
                    }
                }} placeholder="Message" />
                <button onClick={sendMessage}>➤</button>
            </div>
        </div>
    )
}
export default ChatBox