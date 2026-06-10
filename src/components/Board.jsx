const Board = ({ task, index, setTaskList }) => {
  const handleDelete = () => {
    setTaskList((current) =>
      current.filter((_, i) => i !== index)
    );
  };

  return (
    <div className="task-card">
      <p className="task-text">{task}</p>

      <button className="delete-btn" onClick={handleDelete}>
        Delete
      </button>
    </div>
  );
};

export default Board;