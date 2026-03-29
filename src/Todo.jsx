import {useState} from 'react';
import {v4 as uuidv4} from 'uuid';
function Todo(){
    let [task,setTask]=useState([{task:"",id:uuidv4(),isDone:false}]);
    let [newTask,setnewTask]=useState("");

    let addNewTask=()=>{
        setTask((prevTask)=>{
            return[...prevTask,{task:newTask,id:uuidv4(),isDone:false}]
        })
 
         setnewTask("");
    }

    let deleteTodo = (id) => {
        setTask((prevTask) => prevTask.filter((todo) => todo.id !== id));
    }
    let markDone=(id)=>{
        setTask((prevTask) =>
            prevTask.map((t) => {
                if (id === t.id) {
                    return { ...t, isDone: true };
                } else {
                    return t;
                }
            })
        );
    }

     

    
    return(


        <>
            <div>
                <h1> welcome to Todo application</h1>
                <input placeholder="enter task" value={newTask} onChange={(e)=>setnewTask(e.target.value)}></input>
                <button onClick={addNewTask}>add</button>
                <br></br>
                <br></br>
                <br></br>
                <hr></hr>
                <h4> Tasks Todo</h4>
                <ul>
                   {task.map((t)=>(
                    <li style={t.isDone ? {textDecoration:"line-through"} : {}} key={t.id}>
                        {t.task}
                        <button onClick={() => deleteTodo(t.id)}>delete</button>
                        <button onClick={()=>markDone(t.id)}>mark done</button>
                        {/* <button onClick={() => updateTodo(t.id)}>update</button> */}
                    </li>
                   ))} 
                </ul>
            </div>
        </>
    )
}
export default Todo;