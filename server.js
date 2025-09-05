const express = require('express');
const app = express();

app.get('/',(req,res)=>{
  res.status(200).sendFile(__dirname+'/mypages/index.html')
});

app.get('/about',(req,res)=>{
  res.status(200).sendFile(__dirname+'/mypages/about.html')
});

app.get('/contact',(req,res)=>{
  res.status(200).sendFile(__dirname+'/mypages/contact-me.html')
});

app.use((req,res)=>{
  res.sendFile(__dirname+'/mypages/404.html')
})

app.listen(8000,error=>{
  if (error) throw error;
  console.log('listening to port 8000: ');
})