import mongoose from "mongoose";

const userSchema = new mongoose.Schema({
    username : {
        type:String,
        required:true,
    },
    email : {
        type:String,
        required:true,
    },
    password :{
        type:String,
        required:true,
    },
    avatar: { type: String },
    resetPasswordToken: String,
    resetPasswordExpire: Date
});

export default mongoose.model("Users",userSchema);