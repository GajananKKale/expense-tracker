import expenses from "../model/expenses.model.js"

const addexpenses = async (req, res) => {
    let { name, amount, date, description } = req.body
    // console.log(req.body);

    let { id } = req.user
    try {
        let addexp = await expenses.create({
            name, amount, date, description, user: id
        })
        res.status(201).json({ addexp: addexp, message: "expenses added succeessfully" })

    } catch (error) {
        res.status(500).json({ message: error.message });
    }
}

const getallexpenses = async (req, res) => {
    try {
        let allexplist = await expenses.find()
        res.status(200).json({
            allexplist: allexplist
        })
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
}

const updateexpenses = async (req, res) => {
    let { name, amount, date, description } = req.body
    let { id } = req.params
    try {
        let updatedexp = await expenses.findOneAndUpdate(
            { _id: id },
            { name, amount, date, description },
            { new: true, runValidators: true }
        )

        if (!updatedexp) {
            return res.status(404).json({ message: "Expense not found" })
        }

        res.status(200).json({ updatedexp: updatedexp, message: "expense updated successfully" })

    } catch (error) {
        res.status(500).json({ message: error.message });
    }
}
const getsingleexpense = async (req, res) => {
    let { id } = req.params
    try {
        let singleExp = await expenses.findOne({ _id: id })
        res.status(200).json({
            singleExp: singleExp
        })
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
}



export {
    addexpenses, getallexpenses, updateexpenses, getsingleexpense
}