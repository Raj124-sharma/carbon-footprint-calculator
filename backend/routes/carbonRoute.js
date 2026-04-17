const express = require("express")
const router = express.Router()

const Carbon = require("../models/carbonModel")

router.post("/save", async (req,res)=>{

try{

const data = new Carbon(req.body)

await data.save()

res.json({message:"Data saved"})

}catch(err){

res.status(500).json(err)

}

})

router.get("/all", async (req,res)=>{

const data = await Carbon.find()

res.json(data)

})

module.exports = router