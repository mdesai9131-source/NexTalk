import "./Profile.css"
import { useEffect, useState } from "react"
import api from "../../api/api"
import { useNavigate } from "react-router-dom"

function Profile() {
    const navigate = useNavigate()
    const [name, setName] = useState("")
    const [bio, setBio] = useState("")
    const [avatar, setAvatar] = useState("")
    const [file, setFile] = useState(null)

    const getProfile = async () => {
        const { data } = await api.get("/user/profile", {
            headers: {
                Authorization: "Bearer " + localStorage.getItem("token")
            }
        })
        setName(data.name)
        setBio(data.bio)
        setAvatar(data.avatar)
    }

    useEffect(() => {
        getProfile()
    }, [])

    const updateProfile = async (e) => {
        e.preventDefault()

        const formData = new FormData()

        formData.append("name", name)
        formData.append("bio", bio)

        if (file) {
            formData.append("avatar", file)
        }

        await api.put(
            "/user/profile",
            formData,
            {
                headers: {
                    Authorization: "Bearer " + localStorage.getItem("token")
                }
            }
        )

        navigate("/chat")
    }

    return (
        <div className="profile">

            <form onSubmit={updateProfile}>

                <h2>Edit Profile</h2>

                <label>

                    <img
                        src={
                            file ?
                                URL.createObjectURL(file) :
                                avatar || "https://cdn-icons-png.flaticon.com/512/149/149071.png"
                        }
                    />

                    <input
                        type="file"
                        hidden
                        onChange={(e) => setFile(e.target.files[0])}
                    />

                </label>

                <input
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Name"
                />

                <textarea
                    value={bio}
                    onChange={(e) => setBio(e.target.value)}
                    placeholder="Bio"
                />

                <button>
                    Save Profile
                </button>

            </form>

        </div>
    )

}

export default Profile