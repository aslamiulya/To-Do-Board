import { useState } from "react";

const Input = ({ taskList, setTaskList }) => {
  const [input, setInput] = useState("");

  const handleAddTask = (e) => {
    e.preventDefault();

    if (!input.trim()) return;

    setTaskList([...taskList, input]);
    setInput("");
  };

  return (
    <form className="input-form" onSubmit={handleAddTask}>
      <input
        className="input-box"
        value={input}
        onChange={(e) => setInput(e.target.value)}
        placeholder="Add a task..."
      />

      <button className="add-btn" type="submit">
        Add
      </button>
    </form>
  );
};

export default Input;