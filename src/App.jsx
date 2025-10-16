import React,{useState} from "react";

function App() {
 
  let [task,setTask]=useState([]);




  let handleSubmit=(event)=>{
    event.preventDefault();
    let task=event.target.task.value;
if(!task.includes(task)){
let finaltodolist=[...task,task];
setTask(finaltodolist);
    console.log("Form submitted");
  }
  else{
    alert("Task already exists");
  }
}

  return (
    <>
      <h1> Todo App </h1>
      <form onSubmit={handleSubmit}>
   <input type="text" name="task" placeholder="Add a new task" />
      <button type="submit">Add</button>

    </form >
    </>
  )
}

export default App
