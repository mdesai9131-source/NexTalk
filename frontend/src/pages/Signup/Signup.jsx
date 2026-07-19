import "../Login/Login.css"
import { Link, useNavigate } from "react-router-dom"
import { useState } from "react"
import api from "../../api/api"

function Signup() {
    const navigate = useNavigate()

    const [name, setName] = useState("")
    const [email, setEmail] = useState("")
    const [password, setPassword] = useState("")
    const [error, setError] = useState("")
    const [message, setMessage] = useState("")
    const [loading, setLoading] = useState(false)

    const submitHandler = async (e) => {

        e.preventDefault()

        setError("")
        setMessage("")
        setLoading(true)

        try {

            const { data } = await api.post(
                "/user/signup",
                {
                    name,
                    email,
                    password
                }
            )

            localStorage.setItem(
                "token",
                data.token
            )

            localStorage.setItem(
                "user",
                JSON.stringify(data.user)
            )

            navigate("/chat")

        } catch (err) {

            setError(
                err.response?.data?.message ||
                err.message ||
                "Signup failed"
            )

        } finally {

            setLoading(false)

        }

    }

    return (
        <div className="auth">

            <form className="auth-box" onSubmit={submitHandler}>

                <h1>NexTalk</h1>

                <h2>Create Account</h2>

                <p className="auth-copy">
                    Join NexTalk today by creating a new account.
                </p>

                <p className="error">{error}</p>

                <p className="success">{message}</p>

                <input
                    placeholder="Name"
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    required
                />

                <input
                    placeholder="Email Address"
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                />

                <input
                    placeholder="Password"
                    type="password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required
                />

                <button disabled={loading}>
                    {loading ? "Please wait..." : "Sign Up"}
                </button>

                <p className="auth-link">
                    Already have an account?
                    <Link to="/">
                        Login
                    </Link>
                </p>

            </form>

        </div>
    )

}

export default Signup
