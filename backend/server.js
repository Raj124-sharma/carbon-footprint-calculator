const express = require("express")
const mongoose = require("mongoose")
const cors = require("cors")
require("dotenv").config()

const app = express()

app.use(cors())
app.use(express.json())

app.use((req,res,next)=>{
console.log("➡️",req.method,req.url)
next()
})

mongoose.connect(process.env.MONGO_URI)
.then(()=>console.log("MongoDB Connected"))
.catch(err=>console.log(err))

app.get("/",(req,res)=>{
res.send("Server running 🚀")
})

app.post("/add-data",(req,res)=>{

console.log("🔥 DATA RECEIVED:",req.body)

res.json({
success:true,
data:req.body
})

})

app.listen(5000,"0.0.0.0",()=>{
console.log("🚀 Server running on port 5000")
})