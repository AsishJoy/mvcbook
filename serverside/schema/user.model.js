
import mongoose from "mongoose";

const userSchema = new mongoose.Schema({
    title:{type:String},
    author:{type:String},
    price:{type:String},
    img:{type:Object}
})

export default mongoose.model("userdata",userSchema);