import { useState } from "react";

function TodoForm({ onAdd }){
  const [task, setTask]=useState("");
  function handleSubmit(e){
    e.preventDefault();
    const value=task.trim();
    if(value === ""){
      return;
    }
    onAdd(value);
    setTask("");
  }

  return(
    <form onSubmit={handleSubmit} className="todo-form">
      <input
        type="text"
        placeholder="Enter a new task"
        value={task}
        onChange={(e)=>setTask(e.target.value)}
      />

      <button type="submit">Add Task</button>
    </form>
  );
}

export default TodoForm;
