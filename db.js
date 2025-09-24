import mongoose from "mongoose";

const connectdb = async()=>{
    try{
        await mongoose.connect(`${process.env.MONGO_URL}/blabla`);
        console.log("db connected");
    }
    catch{
        console.log("error in connection"); 
    }
}

export default connectdb;