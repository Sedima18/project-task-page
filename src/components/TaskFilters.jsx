
function TaskFilters({ filter, setFilter }) {
  return (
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
  );
}

export default TaskFilters;
