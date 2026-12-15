
import { useState } from "react";
import "./App.css";
import AddTask from "./components/AddTask";
import TaskList from "./components/TaskList";
function App() {

  // Shared task list for the entire team
  const [tasks, setTasks] = useState([]);
// Task filter for Katlego
const [filter, setFilter] = useState("All");
  // Calculate total tasks
  const totalTasks = tasks.length;

  // Calculate completed tasks
  const completedTasks = tasks.filter(
    (task) => task.status === "Done"
  ).length;
// Filter tasks
const filteredTasks = tasks.filter((task) => {
  if (filter === "To Do") {
    return task.status === "To Do";
  }

  if (filter === "Done") {
    return task.status === "Done";
  }

  return true;
});
  return (
    <div className="app">

      {/* Project Header */}
      <header className="project-header">
        <p className="welcome-text">
          PROJECT MANAGEMENT
        </p>

        <h1>Project Tasks</h1>

        <p className="project-name">
          Website Development Project
        </p>
      </header>

      {/* Task Summary */}
      <section className="summary-section">

        <div className="summary-card">
          <h3>Total Tasks</h3>
          <h2>{totalTasks}</h2>
          <p>Tasks in this project</p>
        </div>

        <div className="summary-card completed-card">
          <h3>Completed Tasks</h3>
          <h2>{completedTasks}</h2>
          <p>Successfully completed tasks</p>
        </div>

      </section>

      {/* Task Management Section */}
     <main className="task-section">
  <h2>Tasks</h2>

  <AddTask setTasks={setTasks} />

  {/* Task Filters */}
  <div className="filter-buttons">

    <button onClick={() => setFilter("All")}>
      All
    </button>

    <button onClick={() => setFilter("To Do")}>
      To Do
    </button>

    <button onClick={() => setFilter("Done")}>
      Done
    </button>

  </div>

  {/* Display Filtered Tasks */}
  <TaskList
    tasks={filteredTasks}
    setTasks={setTasks}
  />

</main>

    </div>
  );
}

export default App;
