import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import axios from "axios"

function AddExpense() {
    let [expense, setExpense] = useState({
        name: "",
        amount: "",
        date: "",
        description: ""
    })
    let navigate = useNavigate()
    const [loading, setLoading] = useState(false);

    let handleChange = (e) => {
        let { name, value } = e.target
        setExpense((pre) => ({
            ...pre,
            [name]: value
        }))
    }

    let handleSubmit = async (e) => {
        e.preventDefault()
        setLoading(true);
        try {
            let token = localStorage.getItem("token")
            let res = await axios.post(`http://localhost:8000/api/expenses`, expense, {
                headers: {
                    Authorization: `Bearer ${token}`
                }
            })
            alert(res.data.message)
            navigate("/expense-list")
        } catch (error) {
            alert(error.response?.data?.message || "Failed to add expense")
            console.log(error);
        } finally {
            setLoading(false);
        }
    }

    return (
        <div className="d-flex justify-content-center align-items-center" style={{ minHeight: "80vh" }}>
            <div className="card shadow-sm" style={{ width: "100%", maxWidth: "500px" }}>
                <div className="card-body p-4">
                    <h3 className="text-center mb-4">Add New Expense</h3>
                    <form onSubmit={handleSubmit}>
                        <div className="mb-3">
                            <label className="form-label">Expense Name:</label>
                            <input
                                type="text"
                                className="form-control"
                                name="name"
                                value={expense.name}
                                onChange={handleChange}
                                required
                            />
                        </div>
                        <div className="mb-3">
                            <label className="form-label">Amount:</label>
                            <input
                                type="number"
                                className="form-control"
                                name="amount"
                                min="0"
                                step="0.01"
                                value={expense.amount}
                                onChange={handleChange}
                                required
                            />
                        </div>
                        <div className="mb-3">
                            <label className="form-label">Date:</label>
                            <input
                                type="date"
                                className="form-control"
                                name="date"
                                value={expense.date}
                                onChange={handleChange}
                                required
                            />
                        </div>

                        <div className="mb-3">
                            <label className="form-label">Description:</label>
                            <textarea
                                className="form-control"
                                name="description"
                                rows="3"
                                value={expense.description}
                                onChange={handleChange}
                            />
                        </div>
                        <button
                            type="submit"
                            className="btn btn-success w-100"
                            disabled={loading}
                        >
                            {loading ? "Adding expense..." : "Add Expense"}
                        </button>
                    </form>
                </div>
            </div>
        </div>
    )
}

export default AddExpense