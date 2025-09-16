import React,{useState,useEffect} from 'react'


function ToDoList(){
  const [tasks,setTasks]=useState([])
  const [newTask,setnewTask]=useState('')
  const [editIndex, setEditIndex] = useState(null);
  const [editText, setEditText] = useState('');
 useEffect(() => {
  const savedTasks = localStorage.getItem('tasks');
  if (savedTasks) {
    setTasks(JSON.parse(savedTasks));
  }
}, []);

  function handelInputChange(event){
      setnewTask(event.target.value)
  }

  function addtask(){
    if(newTask.trim() !== ""){
setTasks(t=>[...t,newTask]);
console.log(tasks)
localStorage.setItem('tasks',JSON.stringify(tasks))
    setnewTask("")
    }
    
  }

  function deletetask(index){
    const updatedTasks=tasks.filter((_,i)=>i !==index)
    setTasks(updatedTasks);
    localStorage.setItem('tasks',JSON.stringify(updatedTasks))

  }

  function moveTaskUp(index){
    if(index >0){
      const updatedTasks=[...tasks];
      [updatedTasks[index],updatedTasks[index-1]]=[updatedTasks[index-1],updatedTasks[index]]
      setTasks(updatedTasks)
       localStorage.setItem('tasks',JSON.stringify(updatedTasks))
    }
  }

  function moveTaskDown(index){
     if(index <tasks.length-1){
      const updatedTasks=[...tasks];
      [updatedTasks[index],updatedTasks[index+1]]=[updatedTasks[index+1],updatedTasks[index]]
      setTasks(updatedTasks)
      localStorage.setItem('tasks',JSON.stringify(updatedTasks))
    }
  }

  function startEdit(index) {
    setEditIndex(index);
    setEditText(tasks[index]);
  }
  
   function saveEdit(index) {
    const updatedTasks = [...tasks];
    updatedTasks[index] = editText;
    setTasks(updatedTasks);
     localStorage.setItem('tasks',JSON.stringify(updatedTasks))
    setEditIndex(null);
    setEditText('');
  }
  // function clearbutton(){
     
  //   setTasks([])
  //    localStorage.setItem('tasks',JSON.stringify(tasks))
  // }

return(<div className='to-do-list'>
<h1> To-Do-List</h1>
<div>
{/* <button onClick={clearbutton}>Clear</button> */}
  <input
     type="text"
     placeholder="Enter a task..."
      value={newTask}
    onChange={handelInputChange} />

    <button className='add-button'
    onClick={addtask}>
      Add
    </button>
</div>


 <ol>
        {tasks.map((task, index) =>
          <li key={index}>
          {editIndex === index ? (
              <>
             <input
                type="text"
                value={editText}
                  onChange={(e) => setEditText(e.target.value)}
              />
                <button className='edit-button' onClick={() => saveEdit(index)}>Save</button>
              </>
            ) : (
             <>
              <span className='text'>{task}</span>
          <button className='delete-button' onClick={() => deletetask(index)}>Delete</button>
        <button className='move-button' onClick={() => moveTaskUp(index)}>Up</button>
            <button className='move-button' onClick={() => moveTaskDown(index)}>Down</button>
            <button className='edit-button' onClick={() => startEdit(index)}>Edit</button>
              </>
            )}
          </li>
        )}
      </ol>
   

</div>)
}
export default ToDoList