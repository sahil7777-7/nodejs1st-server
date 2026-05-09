const mongoose=require('mongoose')

async function connectdb() {
    try{
        await mongoose.connect("mongodb+srv://kumarsahil12k4_db_user:HfswJLY4EnMEEQ4G@cluster1.i8epykx.mongodb.net/project-2")
        console.log("database connect succefully")
    }
    catch(err){
        console.log(err)
    }
    
}
module.exports=connectdb;