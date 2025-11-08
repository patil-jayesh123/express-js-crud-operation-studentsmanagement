const mongoose=require('mongoose')

const connection=(async()=>{
    try{
        await mongoose.connect('mongodb://localhost:27017/studentsdb')
        console.log('connection done');
        console.log(mongoose.connection.readyState);      
    }catch(err){
        console.log('connection failed',err);
        console.log(mongoose.connection.readyState);       
    }
})

connection()
module.exports={connection}