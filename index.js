const express = require("express")

const app = express()
app.use(express.json())
const PORT =4000
const db = require("mysql2")

const sql = db.createConnection({
  database:"Theproject",
  user:"root",
  password:"root"
})
sql.connect((err)=>{
  if(err){
    console.log("Unable to connect to db because "+err.message)
  }else{
    console.log("mysql connection established")
  }
})


// create a userr
app.post("/student",async(req,res)=>{
  try {
const query =` insert into Theproject.studentinfo(fullName,email,stack)values(?,?,?)`
const {fullName,email,stack } = req.body


 sql.query(query,[fullName,email,stack],(err,result)=>{
  if(err){
    console.log(err.sqlMessage)
    res.status(400).json({error:err.sqlMessage})
  }else{
    
  return  res.status(200).json({
      message:"new user created",
    })
  }

})
    
  } catch (error) {
    res.status(500).json({
      message:"Internal server error",
      error:error.message
    })
  }
})
app.get("/student",(req,res)=>{
  try {
    console.log(req.params)
    
    const query =` SELECT *  FROM Theproject.studentinfo`
    sql.query(query,(err,result)=>{
      if(err){
        res.status(400).json({message:err.sqlMessage})
      }else{
        res.status(200).json({
          message:"Kindly find below all users",
          data:result
        })
      }
    })
  } catch (error) {
    res.status(500).json({
      message:"Internal server error",
      error:error.message
    })
  }
})
app.get("/student/:studentinfo",(req,res)=>{

  const{userinfo}  = req.params
  const query = `select * from Theproject.studentinfo where id = ${userinfo}`

  sql.query(query,(err,result)=>{
    if(err){
      res.status(400).json({
        message:err.sqlMessage
      })
      
  }else{
    res.status(200).json({
      message:"kindly find below the student with the above id",
      data:result
    })
  }
})

})
app.delete("/student/:id", (req, res) => {
  const { id } = req.params;
  const query = `DELETE FROM Theproject.studentinfo WHERE id = ?`;
  sql.query(query, [id], (err, result) => {
    if (err) {
      return res.status(400).json({ message: err.sqlMessage });
    }
    if (result.affectedRows === 0) {
      return res.status(404).json({ message: "Student not found" });
    }
    res.status(200).json({ message: "Student deleted successfully" });
  });
});

app.put("/student/:id",(req,res)=>{
  try {
    
const query = ` UPDATE Theproject.studentinfo set fullName =?, email = ? WHERE id =${req.params.id}`

console.log(query)
sql.query(query,[req.body.fullName,req.body.email],(err)=>{
  if(err){

    console.log(err.sqlMessage)
   return  res.status(400).json({message:err.sqlMessage})
  }

  res.status(200).json({message:"update succesfully"})
})
  } catch (error) {
      res.status(500).json({
      message:"Internal server error",
      error:error.message
    })
  }

})
app.post("/score/:studentid",(req,res)=>{

    try{
        const query=`INSERT INTO Theproject.studentScore (studentID ,punctuality, assignment,totalScore) VALUES (?,?,?,?)`
        const {puntuality,assignment,} = req.body
        const totalScore = puntuality+assignment
        const {studentid}= req.params
        sql.query(query, [studentid,puntuality,assignment,totalScore], (err) => {
            if(err){
                return res.status(400).json({
                    message:"something went wrong",
                    error:err.sqlMessage
                })
            }
            res.status(200).json({
                message: "Student score successfully created"
            })
        })
    } catch (error) {
      res.status(500).json({
      message:"error",
      error:err .message,
    })
}
})
app.get("/scores/:id",(req,res)=>{
const query = `SELECT p.fullName,p.stack,b.punctuality, b.assignment,b.totalScore 
FROM Theproject.studentinfo p JOIN .studentscore b ON p.id=b.userID Where p.id = ${req.params.id}`
try{
    sql.query(query,(err,result)=>{
    if(err){
return res.status(400).json({
    message:"error",
    error:err.Message,
})
    }else{
       return res.status(200).json({
        message:"kindly find below, student info", 
        data:result
    })
    }
})
    }catch(err){
        return res.status(500).json({
            message:'error',
            error: err.message,
        })
    }
})
app.listen(PORT,()=>{
  console.log(`my app is running on port ${PORT}`)
});