
import { useState } from "react";

function AddTask({ setTasks }) {
  const [taskTitle, setTaskTitle] = useState("");

  const handleAddTask = (e) => {
    e.preventDefault();

    // 1. Prevent empty tasks
    if (taskTitle.trim() === "") {
      alert("Please enter a task.");
      return;
    }

    // 2. New tasks automatically start with To Do
    const newTask = {
      id: Date.now(),
      title: taskTitle.trim(),
      status: "To Do",
    };

    // Add task to the shared task list
    setTasks((previousTasks) => [
      ...previousTasks,
      newTask,
    ]);

    // Clear input
    setTaskTitle("");
  };

  return (
    <form className="add-task-form" onSubmit={handleAddTask}>
      <input
        type="text"
        placeholder="Enter a task..."
        value={taskTitle}
        onChange={(e) => setTaskTitle(e.target.value)}
      />

      <button type="submit">Add Task</button>
    </form>
  );
}

export default AddTask;