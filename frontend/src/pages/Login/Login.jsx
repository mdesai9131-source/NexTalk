import "./Login.css"
import { Link, useNavigate } from "react-router-dom"
import { useState } from "react"
import api from "../../api/api"
import { useContext } from "react"
import { ChatContext } from "../../context/ChatContext"


function Login() {
    
    const { connectSocket } = useContext(ChatContext)
    const navigate = useNavigate()
    
    const [email, setEmail] = useState("")
    const [password, setPassword] = useState("")
    const [error, setError] = useState("")
    const [message, setMessage] = useState("")
    const [loading, setLoading] = useState(false)

    const loginHandler = async (e) => {

        e.preventDefault()

        setError("")
        setMessage("")
        setLoading(true)

        try {

            const { data } = await api.post(
                "/user/login",
                {
                    email,
                    password
                }
            )

            localStorage.setItem(
                "user",
                JSON.stringify(data.user)
            )

            localStorage.setItem(
                "token",
                data.token
            )

            connectSocket()

            //navigate("/")

            navigate("/chat")

        } catch (err) {

            setError(
                err.response?.data?.message ||
                err.message ||
                "Login failed"
            )

        } finally {

            setLoading(false)

        }

    }

    return (
        <div className="auth">

            <form className="auth-box" onSubmit={loginHandler}>

                <h1>NexTalk</h1>

                <h2>Login</h2>

                <p className="auth-copy">
                    Enter your credentials to access your account.
                </p>

                <p className="error">{error}</p>

                <p className="success">{message}</p>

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
                    {loading ? "Please wait..." : "Login"}
                </button>

                <p className="auth-link">
                    New User?
                    <Link to="/signup">
                        Create Account
                    </Link>
                </p>

            </form>

        </div>
    )

}

export default Login
