import React, { useState } from "react";
import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";
import Home from "./Home";
import Tasks from "./Tasks";
import "./App.css";

function App() {
  const [tasks, setTasks] = useState([]);

  const addTask = (name, desc) => {
    setTasks([...tasks, { name, desc }]);
  };

  const deleteTask = (index) => {
    setTasks(tasks.filter((_, i) => i !== index));
  };

  return (
    <div>
      <center>
      <Router>
        <nav id="text">
          <Link to="/">Home || </Link>
          <Link to="/tasks">Tasks</Link>
        </nav>

        <Routes>
          <Route path="/" element={<Home addTask={addTask} />} />
          <Route path="/tasks" element={<Tasks tasks={tasks} deleteTask={deleteTask} />} />
        </Routes>
      </Router>
      </center>
    </div>
  );
}

export default App;
