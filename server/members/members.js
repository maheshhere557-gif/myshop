const mongoose=require('mongoose')

const employeeschema=new mongoose.Schema({
    name:String,
    email:String,
    password:String
})

const employeemodel=mongoose.model("members",employeeschema)
module.exports=employeemodel