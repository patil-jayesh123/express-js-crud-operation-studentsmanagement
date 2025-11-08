const mongoose=require('mongoose')

const studentschema=new mongoose.Schema({
    rollNo:String,
    studentName:String,
    course:String,
    email:String
})

module.exports=mongoose.model('students',studentschema,'students')