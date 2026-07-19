import "./Sidebar.css"
import { useEffect, useState, useContext } from "react"
import { useNavigate } from "react-router-dom"
import api from "../../api/api"
import { ChatContext } from "../../context/ChatContext"
function Sidebar() {
    const navigate = useNavigate()
    const {setSelectedUser,onlineUsers,socket}=useContext(ChatContext)
    //const { setSelectedUser, onlineUsers } = useContext(ChatContext)
    const [profile, setProfile] = useState(null)
    const [users, setUsers] = useState([])
    const [search, setSearch] = useState("")
    const token = {
        headers: {
            Authorization: "Bearer " + localStorage.getItem("token")
        }
    }
    const loadData = async () => {
        try {
            const profileData = await api.get("/user/profile", token)
            setProfile(profileData.data)
            const usersData = await api.get("/user/users", token)
            setUsers(usersData.data)
        } catch (error) {
            console.log(error)
        }
    }
    useEffect(() => {
        loadData()
    }, [])
    const logout = () => {
        if (socket) {
            socket.disconnect()
        }
        localStorage.clear()
        setSelectedUser(null)
        navigate("/login")
    }
    return (
        <div className="sidebar">
            <div className="my-profile" onClick={() => navigate("/profile")}>
                <img src={profile?.avatar || "https://cdn-icons-png.flaticon.com/512/149/149071.png"} />
                <div>
                    <h3>{profile?.name}</h3>
                    <p>{profile?.bio}</p>
                </div>
            </div>
            <button className="logout" onClick={logout}>Logout</button>
            <div className="top">
                <h2>NexTalk</h2>
                <input placeholder="Search user" value={search} onChange={(e) => setSearch(e.target.value)} />
            </div>
            <div className="users">
                {
                    users.filter(user => user.name.toLowerCase().includes(search.toLowerCase())).map(user => (
                        <div className="user" key={user._id} onClick={() => setSelectedUser(user)}>
                            <img className="avatar-img" src={user.avatar || "https://cdn-icons-png.flaticon.com/512/149/149071.png"} />
                            <div>
                                <h3>{user.name}</h3>
                                <p>{onlineUsers.includes(user._id) ? "🟢 Online" : user.bio || "Hey there I am using NexTalk"}</p>
                            </div>
                        </div>
                    ))
                }
            </div>
        </div>
    )
}
export default Sidebar