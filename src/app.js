const express = require('express')
const app = express();

app.use('/test',(req,res)=>{
    res.send("hii i m test");
})

app.use('/namaste',(req,res)=>{
    res.send('hii i am namaste');
})

app.use('/thank-you',(req,res)=>{
    res.send("thank you soo much my lappi..thank you my keyboard");
})
app.listen(3000,()=>{
    console.log('Server listening on port 3000');
}
)