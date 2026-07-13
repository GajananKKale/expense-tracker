
import mongoose from "mongoose"

const expenseSchema = new mongoose.Schema(
    {
        // name, amount, date, description
        name: {
            type: String,
            required: [true, "Expense name is required"],
            trim: true
        },
        amount: {
            type: Number,
            required: [true, "Amount is required"],
            min: [0, "Amount cannot be negative"]
        },
        date: {
            type: Date,
            required: [true, "Date is required"]
        },
        description: {
            type: String,
            trim: true,
            default: ""
        },
        user: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "user"
        }
    },
    { timestamps: true }
)

let expenses = mongoose.model("expense", expenseSchema)

export default expenses