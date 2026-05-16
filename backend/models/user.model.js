import mongoose from "mongoose";
import bcrypt from "bcrypt"

const UserSchema = new mongoose.Schema({
    name:{
        type: String
    },
    username:{
        type : String,
        required : true,
        unique: true
    },
    email: {
        type : String,
        required: true,
        unique: true
    },
    password:{
        type : String,
        required: true,
    },
    contact:{
        type: Number
    },
    image:{
        type : String,
        default : ""
    }
}, {timestamps: true});

UserSchema.methods.comparePassword = async function(UserPassword){
    return await bcrypt.compare(UserPassword, this.password);
}

const UserModel = mongoose.model("User", UserSchema);


export default UserModel;