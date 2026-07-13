import React from "react";
import { NavLink, useNavigate } from "react-router-dom";



function ExpenseTrackerHome() {
    let navigate = useNavigate()
    let handlelist = () => {
        navigate("/expense-list")
    }
    let handleaddexpense = () => {
        navigate("/add-expense")
    }
    return (
        <div className="bg-light min-vh-100 d-flex align-items-start justify-content-center py-4 py-md-5 px-3">
            <div className="container" style={{ maxWidth: "900px" }}>
                <div className="card border-0 shadow-sm rounded-3">
                    <div className="card-body p-4 p-md-5 text-center text-md-start text-sm-center">
                        {/* Title */}
                        <h1 className="fw-bold mb-3 mb-md-4 text-center fs-2 fs-md-1">
                            Welcome to Expense Tracker
                        </h1>

                        {/* Nav links */}
                        <nav className="mb-3 mb-md-4">
                            <ul className="nav justify-content-center gap-3 gap-md-4 flex-wrap">
                                <li className="nav-item">
                                    <NavLink

                                        className="nav-link text-success fw-medium p-0"
                                        onClick={handleaddexpense}
                                    >
                                        Add Expense
                                    </NavLink>
                                </li>
                                <li className="nav-item">
                                    <button

                                        className="nav-link text-success fw-medium p-0"
                                        onClick={handlelist}
                                    >
                                        Expense List
                                    </button>
                                </li>
                            </ul>
                        </nav>

                        {/* Description */}
                        <p className="text-black text-center mb-0 small px-2 px-md-0">
                            Track and manage your expenses effectively. Use the navigation
                            links to add new expenses or view your expense history.
                        </p>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default ExpenseTrackerHome