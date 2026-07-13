import mongoose from "mongoose";

const connectDB = async (url) => {
    try {
        await mongoose.connect(url)
        console.log(`connected to database`);
    } catch (error) {
        console.log(error.message);
    }
}

export default connectDB