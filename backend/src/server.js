const express=require("express");
const dotenv =require("dotenv");
dotenv.config();

const port=process.env.PORT
const app=express();

app.listen(port,()=>{
    console.log(`listening on port ${port}`);

})

app.get("/",(req,res)=>{
    
    res.status(200).json({
        message:"success"

    })
})