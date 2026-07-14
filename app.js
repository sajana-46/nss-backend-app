

const express=require("express")
const mongoose=require("mongoose")
const cors=require("cors")


const app=express()

app.use(cors())

app.use(express.json())


mongoose.connect("mongodb://sajana:2504@ac-ltz4eec-shard-00-00.pdwztor.mongodb.net:27017,ac-ltz4eec-shard-00-01.pdwztor.mongodb.net:27017,ac-ltz4eec-shard-00-02.pdwztor.mongodb.net:27017/volunteerdb?ssl=true&replicaSet=atlas-ptliri-shard-0&authSource=admin&appName=Cluster0").then(
    ()=>{
        console.log("db connected")
    }
).catch(
    (error)=>{
        console.log(error)
    }
)


const Volunteer=mongoose.model("volunteer",new mongoose.Schema(
    {
        
        volunteerId: Number,
        fullName: String,
        email: String,
        phone: String,
        dateofBirth: Date,
        gender: String,
        bloodGroup: String,
        department: String,
        yearofStudy: Number,
        campName: String,
        hoursCompleted: Number,
        address: String,
        unitNumber: Number
        
        


    }


    
))


app.post("/add-volunteer",async(req,res)=>{
    await Volunteer.create(req.body)
    res.json({"status":"success"})
    

})

app.post("/view-volunteer",async(req,res)=>{
    const volunteer=await Volunteer.find()
    res.json(volunteer)
})





app.listen(3000,()=>{
    console.log("server started")
})
