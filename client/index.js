const socket=io('http://localhost:8000/todo')
const todoiteminput=document.getElementById('todoiteminput')
const addtodo=document.getElementById('addtodo')
const todolist=document.getElementById('todolist')
socket.on('update',(todoitems)=>{
  todolist.innerHTML=''
  todoitems.forEach(element => {
    const li=document.createElement('li')
    li.innerHTML=element.value
    const edit=document.createElement('button')
    const deletes=document.createElement('button')
    edit.innerHTML='Update'
    deletes.innerHTML='Delete'
    edit.onclick=()=>{
        updateitem(element)
    }
    deletes.onclick=()=>{
        deleteitem(element.id)
    }
    todolist.appendChild(deletes)
    todolist.appendChild(edit)
    todolist.appendChild(li)
  });
})
addtodo.onclick=additem;
function additem(){
   const input=todoiteminput.value ;
   if(input){
    socket.emit('newItem',input)
    todoiteminput.value=''
   }
}
function updateitem(item){
 const newval=prompt("update todo",item.value)
 if(newval){
    socket.emit('updateItem',{id:item.id,value:newval})
 }
}
function deleteitem(id){
    socket.emit('deleteItem',id)
}