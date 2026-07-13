import React, { useContext } from "react";
import { Link, NavLink, useNavigate } from "react-router-dom";


const Navbar = () => {
    const user = JSON.parse(localStorage.getItem("user"))
    const token = localStorage.getItem("token")
    const navigate = useNavigate();

    const handleLogout = () => {
        localStorage.clear("token")
        localStorage.clear("user")
        navigate("/");
    };

    return (
        <nav className="navbar navbar-expand-lg navbar-dark bg-primary shadow-sm">
            <div className="container">
                <Link className="navbar-brand fw-bold" to="/">
                    Expense Tracker
                </Link>
                <div className="d-flex align-items-center">
                    {user ? (
                        <>
                            <span className="text-white me-3">Hi, {user.username}</span>
                            <NavLink className="btn btn-light btn-sm me-2" to="/add-expense">
                                Add-expense
                            </NavLink>
                            <NavLink className="btn btn-light btn-sm me-2" to="/expense-list">
                                Expense-list
                            </NavLink>
                            <button className="btn btn-light btn-sm" onClick={handleLogout}>
                                Logout
                            </button>
                        </>
                    ) : (
                        <>
                            <NavLink className="btn btn-light btn-sm me-2" to="/">
                                Login
                            </NavLink>
                            <NavLink className="btn btn-light btn-sm" to="/register">
                                Register
                            </NavLink>
                        </>
                    )}
                </div>
            </div>
        </nav>
    );
};

export default Navbar;
