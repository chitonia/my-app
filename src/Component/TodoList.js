import React, {useState} from "react";

function TodoList() {
  const [tasks, setTask]=
  useState([]);
  const[newTask, setNewTask] =
  useState("");

  const addTask =() => {
    if(newTask.trim() !=="") {
        setTask([...tasks, newTask]);
        setNewTask("");
    }
    };
    return(
        <div style={{textAlign: "center",
     marginTop: "50px"}}>
             <h1>TodoList</h1>

             <input
             type= "text"
             value ={newTask}
             onChange={(e) =>
     setNewTask(e.target.value)}
             placeholder="Enter a task"
             stlye={{padding: "8px", width:
     "200px", marginRight: "10px" }}
             />
             <button onClick={addTask}
             style={{ padding: "8px 15px"}}>
                Add
             </button>
             <ul style={{ marginTop: "20px",
                listStyleType:"none", padding: 0 }}>
                    {tasks.map((task, index)=>(
                        <li key ={index}
                        style={{ margin:"5px 0", fontSize:
                            "18px"}}>
                                {task}
                            </li>
                    ))}
             </ul>
        </div>
    );
  }

export default TodoList
