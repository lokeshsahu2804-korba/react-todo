function TodoList({ tasks, onDelete }){
  return(
    <div className="todo-list">
      <h3>Your Tasks</h3>
      {tasks.length===0?(
        <p className="empty">No tasks added yet.</p>
      ):(
        tasks.map((task)=>(
          <div className="task-item" key={task.id}>
            <span>{task.text}</span>
            <button onClick={()=>onDelete(task.id)}>Delete</button>
          </div>
        ))
      )}
    </div>
  );
}

export default TodoList;
