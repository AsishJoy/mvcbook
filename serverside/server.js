import express from "express";
import env from "dotenv";
import connection from  "./connection.js";
import router from "./router.js";

env.config();


const app=express();
app.use(express.json());
app.use(express.urlencoded({extended:true}))
app.use(express.static("../clientside"));
app.use("/",router)

app.use("/my-uploads",express.static("./my-uploads"))  

connection().then(()=>{
    app.listen(process.env.Port,()=>{
        console.log("server running at http://localhost:3000");
    })
}).catch((error)=>{
    console.log(error)
})
