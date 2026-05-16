import mongoose from "mongoose";


const connectMongoDb = async () => {
    try {
        await mongoose.connect(process.env.MONGODB_URI);
        console.log("mongodb got connected")
    } catch (error) {
        console.log("connection error", error);
    }
}

export default connectMongoDb;