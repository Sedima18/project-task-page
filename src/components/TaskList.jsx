function TaskList({ tasks, setTasks }) {
  const markDone = (id) => {
    setTasks((prev) =>
      prev.map((task) =>
        task.id === id ? { ...task, status: "Done" } : task
      )
    );
  };

  if (!tasks || tasks.length === 0) {
    return <p>No tasks yet. Add a task above!</p>;
  }

  return (
    <div className="task-list">
      {tasks.map((task) => (
        <div key={task.id} className="task-item">
          <span>{task.title || task.text || task.name}</span>
          <span> - {task.status}</span>
          {task.status !== "Done" ? (
            <button onClick={() => markDone(task.id)}>
              Mark as done
            </button>
          ) : (
            <span> ? Done</span>
          )}
        </div>
      ))}
    </div>
  );
}

export default TaskList;function TaskList({ tasks, setTasks }) {
  const markDone = (id) => {
    setTasks((prev) =>
      prev.map((task) =>
        task.id === id ? { ...task, status: "Done" } : task
      )
    );
  };

  if (!tasks || tasks.length === 0) {
    return <p>No tasks yet. Add a task above!</p>;
  }

  return (
    <div className="task-list">
      {tasks.map((task) => (
        <div key={task.id} className="task-item">
          <span>{task.title || task.text || task.name}</span>
          <span> - {task.status}</span>
          {task.status !== "Done" ? (
            <button onClick={() => markDone(task.id)}>
              Mark as done
            </button>
          ) : (
            <span> ? Done</span>
          )}
        </div>
      ))}
    </div>
  );
}

export default TaskList;function TaskList({ tasks, setTasks }) {
  const markDone = (id) => {
    setTasks((prev) =>
      prev.map((task) =>
        task.id === id ? { ...task, status: "Done" } : task
      )
    );
  };

  if (!tasks || tasks.length === 0) {
    return <p>No tasks yet. Add a task above!</p>;
  }

  return (
    <div className="task-list">
      {tasks.map((task) => (
        <div key={task.id} className="task-item">
          <span>{task.title || task.text || task.name}</span>
          <span> - {task.status}</span>
          {task.status !== "Done" ? (
            <button onClick={() => markDone(task.id)}>
              Mark as done
            </button>
          ) : (
            <span> ? Done</span>
          )}
        </div>
      ))}
    </div>
  );
}

export default TaskList;function TaskList({ tasks, setTasks }) {
  const markDone = (id) => {
    setTasks((prev) =>
      prev.map((task) =>
        task.id === id ? { ...task, status: "Done" } : task
      )
    );
  };

  if (!tasks || tasks.length === 0) {
    return <p>No tasks yet. Add a task above!</p>;
  }

  return (
    <div className="task-list">
      {tasks.map((task) => (
        <div key={task.id} className="task-item">
          <span>{task.title || task.text || task.name}</span>
          <span> - {task.status}</span>
          {task.status !== "Done" ? (
            <button onClick={() => markDone(task.id)}>
              Mark as done
            </button>
          ) : (
            <span> ? Done</span>
          )}
        </div>
      ))}
    </div>
  );
}

export default TaskList;
