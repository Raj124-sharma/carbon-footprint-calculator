const mongoose = require("mongoose")

const carbonSchema = new mongoose.Schema({

country:String,
state:String,
city:String,
total:Number

})

module.exports = mongoose.model("Carbon",carbonSchema)