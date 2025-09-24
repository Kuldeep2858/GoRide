import mongoose from "mongoose";

const ridesSchema = new mongoose.Schema({
    owner :{
        type:String,
        required:true,
    }, 

    from : {
        type:String,
        required:true,
    },
    to : {
        type:String,
        required:true,
    },
    date:{
        type:String,
        required:true,
    },
     seats:{
        type:Number,
        required:true,
    },
     price:{
        type:Number,
        required:true,
    },
})

export default mongoose.model("Rides",ridesSchema);