
import { useState } from "react";
import "./App.css";
import AddTask from "./components/AddTask";

function App() {

  // Shared task list for the entire team
  const [tasks, setTasks] = useState([]);

  // Calculate total tasks
  const totalTasks = tasks.length;

  // Calculate completed tasks
  const completedTasks = tasks.filter(
    (task) => task.status === "Done"
  ).length;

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
        <h2>Project Task List</h2>
        <p>Manage your project tasks below.</p>
        <AddTask setTasks={setTasks} />
      </main>

    </div>
  );
}

export default App;
