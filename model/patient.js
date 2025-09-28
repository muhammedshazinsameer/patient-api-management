const mongoose = require('mongoose')

const NewSchema = new mongoose.Schema({
    name:{
        type:String,
        required:true
    },
    age:{
        type:Number,
        required:true
    },
    contact:{
        type:String,
    },
    medicalHistory:{
        type:[String]
    }
})

module.exports=mongoose.model('patient',NewSchema)