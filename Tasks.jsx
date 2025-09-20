import React from "react";

function Tasks({ tasks, deleteTask }) {
  return (
    <div id="center">
      <h2>All Tasks</h2>
      {tasks.length === 0 ? (
        <p>No tasks yet!</p>
      ) : (
        <ul>
          {tasks.map((task, i) => (
            <li key={i}>
              <div>
                <strong>{task.name}</strong>: {task.desc}
              </div>
              <button onClick={() => deleteTask(i)}>Delete</button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export default Tasks;
