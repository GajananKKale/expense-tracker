import axios from 'axios'
import React, { useState } from 'react'
import { NavLink, useNavigate } from 'react-router-dom'

function Login() {
    let navigate = useNavigate()

    let [user, setUser] = useState({
        username: "",
        password: ""
    })
    const [loading, setLoading] = useState(false);
    let handleChange = (e) => {
        let { name, value } = e.target
        setUser((pre) => ({
            ...pre,
            [name]: value
        }))
    }

    let handleSubmit = async (e) => {
        e.preventDefault()
        setLoading(true);
        try {
            let res = await axios.post(`http://localhost:8000/api/login`, user)
            localStorage.setItem("user", JSON.stringify(res.data.user))
            localStorage.setItem("token", res.data.token)
            alert(res.data.message)
            navigate("/home")
        } catch (error) {
            alert(error.response.data.message)
            setLoading(false);
        }
    }
    return (
        <div className="d-flex justify-content-center align-items-center" style={{ minHeight: "80vh" }}>
            <div className="card shadow-sm" style={{ width: "100%", maxWidth: "400px" }}>
                <div className="card-body p-4">
                    <h3 className="text-center mb-4">Login</h3>
                    {/* {error && <div className="alert alert-danger py-2">{error}</div>} */}
                    <form onSubmit={handleSubmit}>
                        <div className="mb-3">
                            <label className="form-label">Username:</label>
                            <input
                                type="username"
                                className="form-control"
                                name="username"
                                value={user.username}
                                onChange={handleChange}
                                required
                            />
                        </div>
                        <div className="mb-3">
                            <label className="form-label">Password:</label>
                            <input
                                type="password"
                                className="form-control"
                                name="password"
                                value={user.password}
                                onChange={handleChange}
                                required
                            />
                        </div>
                        <button
                            type="submit"
                            className="btn btn-success w-100"
                            disabled={loading}
                        >
                            {loading ? "Logging in..." : "Login"}
                        </button>
                    </form>
                    <p className="text-center mt-3 mb-0">
                        New user? <NavLink to="/register">Register here</NavLink>
                    </p>
                </div>
            </div>
        </div>
    )
}

export default Login