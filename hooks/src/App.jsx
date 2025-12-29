import { useState,useEffect } from 'react'
import './App.css'

function App() {
  
  const [task,setTask]=useState("");
  const[ tasks,setTasks]=useState([]);
  useEffect(()=>{
    if(tasks.length>0){
    localStorage.setItem("tasks",JSON.stringify(tasks));
    }
  },[tasks]);
  useEffect(()=>{
    const savedTasks=JSON.parse(localStorage.getItem("tasks"));
    if(Array.isArray(savedTasks)){
    setTasks(savedTasks);
    }
    
  },[]);
  

  const handletasks=()=>{
    if(task.trim()!=""){
      setTasks([...tasks,task]);
      setTask("");
    }
  }
const handledelete=(index)=>{
  setTasks(tasks.filter((_,i)=>i!=index));
}
  
  
 
 
  return(
    <div className="App">
      <h1>To-Do List</h1>
      <div className="add-task">
      <input type="text" placeholder='Enter a task' value={task} onChange={(e)=>setTask(e.target.value)}/>
      <button onClick={handletasks}>Add Tasks</button>
    </div>
    <div className="view-tasks">
      <h2>Tasks:</h2>
      <table>
        <thead>
          <tr>
        <th>ID</th>
        <th>Tasks</th>
        <th>Delete</th>
        </tr>
        </thead>
        <tbody>
      {tasks.map((task,index)=>(
        <tr key={index}>
        <td>{index+1}</td>
        <td>{task}</td>
        <td><button onClick={()=>handledelete(index)}>delete</button></td>
        </tr>
      ))
        
      }
        </tbody>
      </table>

    </div>
    </div>
    
  )
}

export default App
