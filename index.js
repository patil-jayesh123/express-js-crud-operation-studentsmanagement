const express=require('express')
const app=express()

// ---------------------------------------------------------------
//middeleware
app.use(express.static('public/'))
app.use(express.urlencoded({extended:true}))
app.use(express.json())
app.set("view engine","ejs")

// ---------------------------------------------------------------

const connection=require('./config/db')

const studentschema=require('./model/studentsschema')

// ---------------------------------------------------------------

app.get('/',(req,res)=>{
    res.render('home.ejs')
})
// ---------------------------------------------------------------

app.get('/addstudents',(req,res)=>{
    res.render('addstudents.ejs')
})
// ---------------------------------------------------------------
//insert data
app.post('/addstudents',async(req,res)=>{
  try{
    const result=new studentschema(req.body)

    await result.save()
    console.log('data inserted successfuly');
    res.redirect("/studentsdata")
    
  }catch(err){
    console.log("data inserted failed",err);
    res.status(500).send("internal server error")    
  }
})
// ---------------------------------------------------------------
//read operation
app.get('/studentsdata',async(req,res)=>{
    try{
      const data=await studentschema.find()
      const obj={data:data}
      res.render("studentsdata.ejs",obj)
      console.log('data fetch sucessfully');
    }catch(err){
        console.log('data failed to fetch',err);
    }
})
// ---------------------------------------------------------------
//delete operation
app.get("/delete/:id",async(req,res)=>{
    try{
        const id=req.params.id
        await studentschema.findByIdAndDelete(id)
        //after deleting redirecting student page
        res.redirect("/studentsdata")
    }catch(err){
        console.log("students delete failed",err);
    }
})
// ---------------------------------------------------------------
//edit operation
app.get('/edit/:id', async (req, res) => {
  const id = req.params.id;
  // fetch data from the db of the specific student
  const result = await studentschema.findById(id);
  const obj = { data: result };
  res.render("edit.ejs", obj);
});

//step 2
app.post('/updatestudent/:id',async(req,res)=>{
    try{
        const id=req.params.id
        await studentschema.findByIdAndUpdate(id,req.body)
        res.redirect("/studentsdata")
    }catch(err){
        console.log("update failed",err);
    }
})
// ---------------------------------------------------------------


app.get('/studentsdata',(req,res)=>{
    res.render('studentsdata.ejs')
})
// ---------------------------------------------------------------

const PORT=3000
const HOST='127.0.0.1'

app.listen(PORT,HOST,()=>{
    console.log(`server is running on http://${HOST}:${PORT}`);    
})