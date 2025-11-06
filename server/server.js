
const express=require('express')
const http=require('http')
const {Server}=require('socket.io')
const app=express()
//app.use(express)
const server=http.createServer(app)
const socketIO=new Server(server,{
    cors:{
        origin:"http://127.0.0.1:5500",
        methods:["GET","POST"]
    }
})
let todoList=[]
let val=0
const todoListNameSpace=socketIO.of('/todo')
todoListNameSpace.on("connection",(socket)=>{
    console.log("New client");
    socket.emit('update',todoList)
    socket.on('newItem',(item)=>{
      const todoitem={id:val++,value:item}
      todoList.push(todoitem)
      todoListNameSpace.emit('update',todoList)
    })

    socket.on('updateItem',(itemObj)=>{
        const index=todoList.findIndex((item)=>
            item.id===itemObj.id
        )
        if(index!==-1){
            todoList[index].value=itemObj.value;
           todoListNameSpace.emit('update',todoList)         
        }
    })
    socket.on('deleteItem',(id)=>{
        todoList=todoList.filter(x=>x.id!==id)
       todoListNameSpace.emit('update',todoList)
    })

    socket.on("disconnect",()=>{
        console.log('Client discon');
        
    })
})

server.listen(8000,()=>{
    console.log("connected");
    
})