import { useState, useEffect } from "react";
import "bootstrap/dist/css/bootstrap.min.css";

function App() {
  const [task, setTask] = useState("");
  const [tasks, setTasks] = useState([]);

 
  const addTask = () => {
    if (!task.trim()) return;
    setTasks([...tasks, { text: task, completed: false }]);
    setTask("");
  };

 
  const toggleTask = (index) => {
    const newTasks = [...tasks];
    newTasks[index].completed = !newTasks[index].completed;
    setTasks(newTasks);
  };

 
  const deleteTask = (index) => {
    setTasks(tasks.filter((_, i) => i !== index));
  };

  
  useEffect(() => {
    const interval = setInterval(() => {
      const pending = tasks.filter((t) => !t.completed);
      if (pending.length > 0) {
        alert(`⏰ You have ${pending.length} pending task(s)!`);
      }
    }, 60000); 

    return () => clearInterval(interval); 
  }, [tasks]);

  return (
    <div style={styles.wrapper}>
      <div className="card p-4 shadow" style={{ width: "350px" }}>
        <h4 className="text-center mb-3">📋 To-Do List</h4>

       
        <div className="input-group mb-3">
          <input
            className="form-control"
            value={task}
            onChange={(e) => setTask(e.target.value)}
            placeholder="Add your task"
          />
          <button className="btn btn-danger" onClick={addTask}>
            ADD
          </button>
        </div>

       
        <ul className="list-group">
          {tasks.map((t, i) => (
            <li
              key={i}
              className="list-group-item d-flex justify-content-between align-items-center"
            >
              <div>
                <input
                  type="checkbox"
                  checked={t.completed}
                  onChange={() => toggleTask(i)}
                />
                <span
                  className="ms-2"
                  style={{
                    textDecoration: t.completed ? "line-through" : "none",
                    color: t.completed ? "gray" : "black"
                  }}
                >
                  {t.text}
                </span>
              </div>

              <button
                className="btn btn-sm btn-outline-danger"
                onClick={() => deleteTask(i)}
              >
                🗑
              </button>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}


const styles = {
  wrapper: {
    minHeight: "100vh",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    background: "linear-gradient(135deg, #0f2027, #203a43, #2c5364)"
  }
};

export default App;