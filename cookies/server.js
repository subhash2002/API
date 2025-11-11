const express=require('express')
const cookieParser = require('cookie-parser');
const app=express()
// app.use(cookieParser())

app.get('/',(req,res)=>{
    // const mycookie='name=subhash;'
    // res.setHeader('set-cookie',mycookie)

    res.cookie('session-id','1234-abc',{
        httpOnly:true,
       secure:true,
        path:'/admin'
    })
    res.send('hello')
})

app.get('/admin/dashboard',(req,res)=>{
     const cookie = req.headers.cookie;
    console.log('cookie: ',cookie);
    
    if(cookie){
         return  res.send(`hello mf, your cookies: ${cookie}`);
    }
   
    if (!cookie || !cookie.includes('session-id')) {
        // 👇 Redirect to '/' if no cookie
        return res.redirect('/');
    }
})

app.listen(3000,()=>{
    console.log('server is running on  http://localhost:3000');
    
})