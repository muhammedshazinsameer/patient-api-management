const mongoose = require('mongoose')

const connectDB= async ()=>{
try {
   await mongoose.connect('mongodb://localhost:27017/tasks')
   console.log("Database is connected")
} catch (error) {
    console.log("Error in connection")
}
}

module.exports = connectDB;