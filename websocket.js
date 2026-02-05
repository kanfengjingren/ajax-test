const webSocket = require('ws');
const wss = new webSocket.Server({port:8080});

wss.on('connection',(ws)=>{
    console.log('新用户连接');
    
    ws.on('message',(e)=>{
        console.log(e.toString());
        
        wss.clients.forEach((client)=>{
            client.send(JSON.stringify({
                type:'message',
                message:e.toString()
            }))
        })

    })

    //心跳检测
    let heartTimer = null;
    const heartCheck = ()=>{
        //注意等于open才检测
        if(ws.readyState === ws.OPEN){
            ws.send(JSON.stringify({
                type:'heart',
                message:'心跳检测'
            }));
        }else{
            clearInterval(heartTimer);
        }
    }

    heartTimer = setInterval(heartCheck,5000);
})