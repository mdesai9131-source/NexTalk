import "./Home.css"
import Sidebar from "../../components/Sidebar/Sidebar"
import ChatBox from "../../components/ChatBox/ChatBox"
import { useContext } from "react"
import { ChatContext } from "../../context/ChatContext"

function Home() {

    const { selectedUser } = useContext(ChatContext)

    return (
        <div className="home">

            <div className={
                selectedUser ?
                    "side-wrap hide-mobile" :
                    "side-wrap"
            }>
                <Sidebar />
            </div>

            <div className={
                selectedUser ?
                    "chat-wrap" :
                    "chat-wrap hide-mobile"
            }>
                <ChatBox />
            </div>

        </div>
    )

}

export default Home