import "./App.css";
import Functionality from "./components/functionalities/functionalities";
import Task from "./components/Task/task";
import { useState } from "react";

function App() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [inputValue, setInputValue] = useState("");
  const [tasks, setTasks] = useState([]);
  const [editingIndex, setEditingIndex] = useState(null);
  const [showOnlyActive, setShowOnlyActive] = useState(false);
  const [mode, switchMode] = useState(false);

  const addTask = () => {
    setIsModalOpen(true);
  };

  const closeModal = () => {
    setIsModalOpen(false);
    setInputValue("");
    setEditingIndex(null);
  };

  const handleInputChange = (e) => {
    setInputValue(e.target.value);
  };

  const passValue = (e) => {
    e.preventDefault();
    if (inputValue.trim() === "") return;

    if (editingIndex !== null) {
      const updatedTasks = [...tasks];
      updatedTasks[editingIndex].text = inputValue;
      setTasks(updatedTasks);
      setEditingIndex(null);
    } else {
      setTasks([...tasks, { text: inputValue, active: false }]);
    }

    closeModal();
  };

  const deleteTask = (indexToDelete) => {
    setTasks(tasks.filter((_, index) => index !== indexToDelete));
  };

  const editTask = (index) => {
    setInputValue(tasks[index].text || "");
    setEditingIndex(index);
    setIsModalOpen(true);
  };

  const toggleTaskActive = (index) => {
    setTasks((prev) =>
      prev.map((task, i) => {
        if (i === index) {
          return { ...task, active: !task.active };
        } else {
          return task;
        }
      })
    );
  };

  let filteredTasks;
  if (showOnlyActive) {
    filteredTasks = tasks.filter((task) => task.active);
  } else {
    filteredTasks = tasks;
  }

  const changeMode = () => {
    const newMode = !mode;
    switchMode(newMode);
    if (newMode) {
      document.documentElement.style.setProperty("--background-color", "black");
      document.documentElement.style.setProperty("--color-transparent", "#fff5");
      document.documentElement.style.setProperty("--text-color", "white");
    } else {
      document.documentElement.style.setProperty("--background-color", "white");
      document.documentElement.style.setProperty("--color-transparent", "#0005");
      document.documentElement.style.setProperty("--text-color", "black");
    }
  };

  return (
    <>
      <div className="main">
        <div>
          <Functionality
            name="Add Task"
            logoUrl="images/plus.png"
            onClickFunc={addTask}
          />
        </div>

        <hr className="hr" />
        <div>
          <div className="ui-func">
            <button className="toggle" onClick={changeMode}>
              Switch Mode
            </button>
            <label>
              <input
                type="checkbox"
                checked={showOnlyActive}
                onChange={() => setShowOnlyActive((prev) => !prev)}
              />
              Filter
            </label>
          </div>

          {isModalOpen && (
            <div className="modal-backdrop">
              <form className="modal">
                <div>
                  <input
                    className="input"
                    type="text"
                    id="task-text"
                    placeholder="Write a task..."
                    value={inputValue}
                    onChange={handleInputChange}
                  />
                  <button className="close-modal" onClick={closeModal}>
                    X
                  </button>
                </div>
                <button className="submit-input" onClick={passValue}>
                  Submit
                </button>
              </form>
            </div>
          )}

          <div>
            {filteredTasks.map((task, index) => (
              <Task
                key={index}
                value={task.text}
                checked={task.active}
                onChange={() => toggleTaskActive(index)}
                buttonDeleteFunc={() => deleteTask(index)}
                buttonEditFunc={() => editTask(index)}
              />
            ))}
          </div>
        </div>
      </div>
    </>
  );
}

export default App;
