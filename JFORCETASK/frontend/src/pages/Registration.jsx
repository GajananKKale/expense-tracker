import React, { useState } from 'react'
import { NavLink, useNavigate } from 'react-router-dom'
import axios from "axios"

function Registration() {
    let [user, setUser] = useState({
        username: "",
        password: "",
        email: "",
        fullname: ""
    })
    let navigate = useNavigate()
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
            let res = await axios.post(`http://localhost:8000/api/register`, user)
            alert(res.data.message)
            navigate("/")
        } catch (error) {
            alert(error.response?.data?.message || "Registration failed")
            console.log(error);
            setLoading(false);
        }
    }

    return (
        <div className="d-flex justify-content-center align-items-center" style={{ minHeight: "80vh" }}>
            <div className="card shadow-sm" style={{ width: "100%", maxWidth: "400px" }}>
                <div className="card-body p-4">
                    <h3 className="text-center mb-4">Create Account</h3>
                    {/* {error && <div className="alert alert-danger py-2">{error}</div>} */}
                    <form onSubmit={handleSubmit}>
                        <div className="mb-3">
                            <label className="form-label">Username:</label>
                            <input
                                type="text"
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
                                minLength={6}
                                name="password"
                                value={user.password}
                                onChange={handleChange}
                                required
                            />
                        </div>
                        <div className="mb-3">
                            <label className="form-label">Email:</label>
                            <input
                                type="email"
                                className="form-control"
                                name="email"
                                value={user.email}
                                onChange={handleChange}
                                required
                            />
                        </div>
                        <div className="mb-3">
                            <label className="form-label">Full Name:</label>
                            <input
                                type="text"
                                className="form-control"
                                name="fullname"
                                minLength={6}
                                value={user.fullname}
                                onChange={handleChange}
                                required
                            />
                        </div>
                        <button
                            type="submit"
                            className="btn btn-primary w-100"
                            disabled={loading}
                        >
                            {loading ? "Creating account..." : "Register"}
                        </button>
                    </form>
                    <p className="text-center mt-3 mb-0">
                        Already have an account? <NavLink to="/">Login here</NavLink>
                    </p>
                </div>
            </div>
        </div>
    )
}

export default Registration