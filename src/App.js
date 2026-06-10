import { useState } from "react";
import Input from "./components/Input";
import Board from "./components/Board";
import "./App.css";
function App() {
  const [taskList, setTaskList] = useState([]);

  return (
    <div className="app-container">
      <h1 className="app-title">To-Do Board</h1>

      <Input taskList={taskList} setTaskList={setTaskList} />

      <div>
        {taskList.map((task, index) => (
          <Board
            key={index}
            index={index}
            task={task}
            setTaskList={setTaskList}
          />
        ))}
      </div>
    </div>
  );
}

export default App;