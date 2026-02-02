
import mongoose from "mongoose";


export default async function connection() {
    try{
    let db = await mongoose.connect(process.env.Dburl + process.env.Dbname)
        console.log("database connected succesfully")
        return db ;
    }catch(error){
        console.log(error);
    }    
}