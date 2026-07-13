import React, { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import axios from "axios"

function ExpenseList() {
    let navigate = useNavigate()
    const [expenses, setExpenses] = useState([])
    const [loading, setLoading] = useState(true)

    useEffect(() => {
        const fetchExpenses = async () => {
            try {
                let token = localStorage.getItem("token")
                let res = await axios.get(`http://localhost:8000/api/expenses`, {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                })
                setExpenses(res.data.allexplist || res.data)
            } catch (error) {
                alert(error.response?.data?.message || "Failed to load expenses")
                console.log(error);
            } finally {
                setLoading(false)
            }
        }
        fetchExpenses()
    }, [])

    let handleUpdate = (id) => {
        navigate(`/update-expense/${id}`)
    }

    return (
        <div className="d-flex justify-content-center align-items-start" style={{ minHeight: "80vh" }}>
            <div className="card shadow-sm mt-4" style={{ width: "100%", maxWidth: "600px" }}>
                <div className="card-body p-4">
                    <h3 className="text-center mb-4">Expense List</h3>

                    {loading ? (
                        <p className="text-center">Loading expenses...</p>
                    ) : expenses.length === 0 ? (
                        <p className="text-center text-muted">No expenses found.</p>
                    ) : (
                        expenses.map((exp, index) => (
                            <div className='d-flex justify-content-between'>
                                <div key={exp._id || index}>
                                    <h5 className="text-success mb-2">{exp.name}</h5>
                                    <p className="mb-1"><strong>Amount:</strong>  ₹{Number(exp.amount).toFixed(2)}</p>
                                    <p className="mb-3">
                                        <strong>Date:</strong> {exp.date ? exp.date.slice(0, 10) : ""}
                                    </p>
                                    {index < expenses.length - 1 && <hr />}
                                </div>
                                <div className='d-flex justify-content-center align-items-center'>
                                    <button onClick={() => handleUpdate(exp._id)} className='btn btn-danger'>Update</button>
                                </div>
                            </div>

                        ))
                    )}

                    <button
                        type="button"
                        className="btn btn-secondary w-100 mt-3"
                        onClick={() => navigate(-1)}
                    >
                        Back
                    </button>
                </div>
            </div>
        </div>
    )
}

export default ExpenseList