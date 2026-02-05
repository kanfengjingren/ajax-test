const express = require('express')
const fs = require('fs')
const app = express()
const port = 3000



app.get('/api/get', (req, res) => {
  res.setHeader('Access-Control-Allow-Origin', '*')
  let str = fs.readFileSync('./resource/a.txt')
  res.send(str);
})

app.post('/api/post', (req, res) => {
  console.log(req);

  res.setHeader('Access-Control-Allow-Origin', '*')
  const obj = {
    id:3,
    name:'kfjr'
  }

  res.send(JSON.stringify(obj));
})

app.get('/api/sse',(req,res)=>{
  res.setHeader('Access-Control-Allow-Origin', '*')
  //设置流式传输请求头
  res.writeHead(200,{
    'content-type':'text/event-stream'
  })
  let str = fs.readFileSync('./resource/a.txt','utf-8');
  let arr = str.split('');
  let current = 0;
  let timer = setInterval(()=>{
    if(current<arr.length){
      res.write(`event:cne\n`);
      res.write(`data:${arr[current]}\n\n`);
      current++;
    }else{
      clearTimeout(timer);
      res.end();
    }
  },300)
})


app.get('/api/get1', (req, res) => {
  res.setHeader('Access-Control-Allow-Origin', '*')
  let str = fs.readFileSync('./resource/a.txt')
  res.send(str);
})
app.get('/api/get2', (req, res) => {
  res.setHeader('Access-Control-Allow-Origin', '*')
  let str = fs.readFileSync('./resource/b.txt')
  res.send(str);
})
app.get('/api/get3', (req, res) => {
  res.setHeader('Access-Control-Allow-Origin', '*')
  let str = fs.readFileSync('./resource/c.txt')
  res.send(str);
})
app.get('/api/get4', (req, res) => {
  res.setHeader('Access-Control-Allow-Origin', '*')
  let str = fs.readFileSync('./resource/d.txt')
  res.send(str);
})


app.listen(port, () => {
  console.log(`Example app listening on port ${port}`)
})
