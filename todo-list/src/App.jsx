import { useState } from "react";
import TodoForm from "./components/TodoForm";
import TodoList from "./components/TodoList";
import "./App.css";

function App() {
  const [tasks, setTasks]=useState([]);

  function addTask(value){
    const newTask={
      id: crypto.randomUUID(),
      text: value
    };
    setTasks((prev) => [...prev, newTask]);
  }

  function deleteTask(id){
    setTasks((prev)=>prev.filter((task)=>task.id!==id));
  }

  return(
    <div className="container">
      <div className="card">

        <h1>My To-Do List</h1>
        <p className="subtitle">Organize your daily tasks</p>

        <div className="count-box">
          <p>Total Tasks</p>
          <h2>{tasks.length}</h2>
        </div>

        <TodoForm onAdd={addTask} />

        <TodoList
          tasks={tasks}
          onDelete={deleteTask}
        />

      </div>
    </div>
  );
}

export default App;
