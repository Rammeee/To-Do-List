import React, { useState } from "react";

function Home({ addTask }) {
  const [name, setName] = useState("");
  const [desc, setDesc] = useState("");

  const handleAdd = () => {
    if (name.trim() && desc.trim()) {
      addTask(name, desc);
      setName("");
      setDesc("");
      alert("Task Added!");
    }
  };

  return (
    <div>
      <center>
      <h2>Add Task</h2>
      <input
        type="text"
        placeholder="Task Name"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />
      <br />
      <br />
      <input
        type="text"
        placeholder="Task Description"
        value={desc}
        onChange={(e) => setDesc(e.target.value)}
      />
      <br />
      <br />
      <button id="button" onClick={handleAdd}>Add</button>
      </center>
    </div>
  );
}

export default Home;
