const express= require("express")

const app = express()

app.use("/",(req,res)=>{
    console.log('hii ');
    
})
app.listen(3000,()=>{
    console.log('server is running');
    
})

