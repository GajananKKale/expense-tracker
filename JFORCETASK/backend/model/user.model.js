import mongoose from "mongoose";

const UserSchema = new mongoose.Schema(
    {
        username: {
            type: String,
            required: [true, "Please add a username"],
            trim: true,
            unique: true,
        },
        password: {
            type: String,
            required: [true, "Please add a password"],
            trim: true,
        },
        email: {
            type: String,
            required: [true, "Please add an email"],
            unique: true,
            lowercase: true,
        },
        fullname: {
            type: String,
            required: [true, "Please add a username"],
            trim: true,
        },

    },
    { timestamps: true }
);


const User = mongoose.model("user", UserSchema)

export default User