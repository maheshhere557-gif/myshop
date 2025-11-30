const express=require("express")
const cors=require("cors")
const mongoose=require("mongoose")
const membersmodel=require('./members/members')


const app=express()
app.use(express.json())
app.use(cors())

mongoose.connect("mongodb://localhost:27017/members")

app.post("/Login",(req,res)=>{
    const{email,password}=req.body

    membersmodel.findOne({email:email})
    .then(name=>{
        if(name){
            if (name.password===password){
                res.json("success")
            }
            else{
                res.json("incorrect password")
            }

        }
        else{
            res.json(" user not found")
        }
    })
})
app.post('/Signup',(req,res)=>{
    membersmodel.create(req.body)
    .then(employees=> res.json(employees))
    .catch(error=>res.json(error))

})

app.listen(3000,()=>{
    console.log("running")
})