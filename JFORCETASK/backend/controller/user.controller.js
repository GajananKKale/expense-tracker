import User from "../model/user.model.js";
import jwt from "jsonwebtoken"
import bcrypt from "bcryptjs"
let passwordHash = async (password) => {
    let passhash = await bcrypt.hash(password, 10)
    return passhash
}

const generateToken = (id) => {
    return jwt.sign({ id }, process.env.SECRET_KEY, {
        expiresIn: process.env.JWT_EXPIRE || "7d",
    });
};
const registerUser = async (req, res) => {
    try {
        const { username, email, password, fullname } = req.body;

        if (!username || !email || !password || !fullname) {
            return res.status(400).json({ message: "Please fill in all fields" });
        }

        const userExists = await User.findOne({ email });
        if (userExists) {
            return res.status(400).json({ message: "User already exists" });
        }
        let hashedpassword = await passwordHash(password)

        const user = await User.create({ username, email, password: hashedpassword, fullname });

        res.status(201).json({
            _id: user._id,
            name: user.name,
            email: user.email,
            token: generateToken(user._id),
            message: "your are registred successfully"
        });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};


const loginUser = async (req, res) => {
    try {
        const { username, password } = req.body;

        if (!username || !password) {
            return res.status(400).json({ message: "Please provide username and password" });
        }

        const user = await User.findOne({ username }).select("+password");

        if (!user) {
            return res.status(401).json({ message: "Invalid username or password" });
        }

        let hashpass = await bcrypt.compare(password, user.password)
        if (!hashpass) {
            return res.status(401).json({ message: "Invalid username or password" });
        }

        const token = generateToken(user._id)   // <-- generate ONCE, store in a variable

        res.status(200).json({
            user: user,
            token: token,   // <-- reuse the same variable here
            message: "you are logged In successfully"
        });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};


export {
    registerUser, loginUser
}