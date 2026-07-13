import React, { useEffect, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import axios from "axios"

function UpdateExpense() {
    let { id } = useParams()
    let navigate = useNavigate()

    let [expense, setExpense] = useState({
        name: "",
        amount: "",
        date: "",
        description: ""
    })
    const [loading, setLoading] = useState(false);
    const [fetching, setFetching] = useState(true);

    useEffect(() => {
        const fetchExpense = async () => {
            try {
                let token = localStorage.getItem("token")
                let res = await axios.get(`http://localhost:8000/api/expenses/${id}`, {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                })
                let data = res.data.singleExp
                setExpense({
                    name: data.name || "",
                    amount: data.amount || "",
                    date: data.date ? data.date.slice(0, 10) : "",
                    description: data.description || ""
                })
            } catch (error) {
                alert(error.response?.data?.message || "Failed to load expense")
                console.log(error);
            } finally {
                setFetching(false)
            }
        }
        fetchExpense()
    }, [id])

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
            let res = await axios.put(`http://localhost:8000/api/expenses/${id}`, expense, {
                headers: {
                    Authorization: `Bearer ${token}`
                }
            })
            alert(res.data.message)
            navigate("/expense-list")
        } catch (error) {
            alert(error.response?.data?.message || "Failed to update expense")
            console.log(error);
        } finally {
            setLoading(false);
        }
    }

    if (fetching) {
        return (
            <div className="d-flex justify-content-center align-items-center" style={{ minHeight: "80vh" }}>
                <p>Loading expense...</p>
            </div>
        )
    }

    return (
        <div className="d-flex justify-content-center align-items-center" style={{ minHeight: "80vh" }}>
            <div className="card shadow-sm" style={{ width: "100%", maxWidth: "500px" }}>
                <div className="card-body p-4">
                    <h3 className="text-center mb-4">Update Expense</h3>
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
                            {loading ? "Updating expense..." : "Update Expense"}
                        </button>
                    </form>
                </div>
            </div>
        </div>
    )
}

export default UpdateExpense