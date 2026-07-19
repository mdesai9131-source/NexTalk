import { Routes, Route } from "react-router-dom"
import { useContext, useEffect } from "react"
import Login from "./pages/Login/Login"
import Signup from "./pages/Signup/Signup"
import Home from "./pages/Home/Home"
import Profile from "./pages/Profile/Profile"
import ProtectedRoute from "./components/ProtectedRoute"
import { ChatContext } from "./context/ChatContext"

function App() {

    const { connectSocket } = useContext(ChatContext)

    // useEffect(() => {

    //     const user = localStorage.getItem("user")

    //     if (user) {

    //         connectSocket()

    //     }

    // }, [])


    return (

        <Routes>

            <Route
                path="/"
                element={<Login />}
            />

            <Route
                path="/login"
                element={<Login />}
            />

            <Route
                path="/signup"
                element={<Signup />}
            />

            <Route
                path="/chat"
                element={
                    <ProtectedRoute>
                        <Home />
                    </ProtectedRoute>
                }
            />

            <Route
                path="/profile"
                element={
                    <ProtectedRoute>
                        <Profile />
                    </ProtectedRoute>
                }
            />

        </Routes>

    )

}

export default App