import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import "bootstrap/dist/css/bootstrap.min.css";
import "./Home.css";

function Home() {
  const [tasks, setTasks] = useState([
    { id: 1, name: "Gather User feedback", priority: "High", done: false, assigned: "User A" },
    { id: 2, name: "Brainstorm ideas", priority: "Medium", done: false, assigned: "User B" },
  ]);

  useEffect(() => {
    const saved = JSON.parse(localStorage.getItem("homeTasks"));
    if (saved && saved.length > 0) {
      setTasks(saved);
    }
  }, []);

  useEffect(() => {
    localStorage.setItem("homeTasks", JSON.stringify(tasks));
  }, [tasks]);

  const toggleDone = (id) => {
    setTasks(
      tasks.map((task) =>
        task.id === id ? { ...task, done: !task.done } : task
      )
    );
  };

  const changePriority = (id, value) => {
    setTasks(
      tasks.map((task) => (task.id === id ? { ...task, priority: value } : task))
    );
  };

  const changeAssigned = (id, value) => {
    setTasks(
      tasks.map((task) =>
        task.id === id ? { ...task, assigned: value } : task
      )
    );
  };

  const deleteTask = (id) => {
    setTasks(tasks.filter((task) => task.id !== id));
  };

  return (
    <div className="container my-5">
      <h1 className="text-success"> Design Feature Dashboard</h1>

      <div className="table-responsive">
        <table className="table table-bordered table-hover align-middle shadow-sm">
          <thead className="table-success text-center">
            <tr className="text-center">
              <th>Task Name</th>
              <th>Priority</th>
              <th>Done</th>
              <th>Assigned To</th>
              <th>Action</th>
            </tr>
          </thead>

          <tbody>
            {tasks.map((task) => (
              <tr key={task.id} className="text-center">
                <td
                  style={{
                    color: task.done ? "gray" : "rgb(50, 100, 50)",
                    fontWeight: "500",
                  }}
                >
                  {task.name}
                </td>

                <td>
                  <select
                    className="form-select"
                    value={task.priority}
                    onChange={(e) => changePriority(task.id, e.target.value)}
                  >
                    <option value="High">High 🔴</option>
                    <option value="Medium">Medium 🟠</option>
                    <option value="Low">Low 🟢</option>
                  </select>
                </td>

                <td>
                  <input
                    type="checkbox"
                    className="form-check-input"
                    checked={task.done}
                    onChange={() => toggleDone(task.id)}
                  />
                </td>

                <td>
                  <select
                    className="form-select"
                    value={task.assigned}
                    onChange={(e) => changeAssigned(task.id, e.target.value)}
                  >
                    <option>User A</option>
                    <option>User B</option>
                    <option>User C</option>
                    <option>User D</option>
                    <option>User E</option>
                    <option>User F</option>
                  </select>
                </td>

                <td>
                  <button
                    className="btn btn-outline-danger btn-sm btn1"
                    onClick={() => deleteTask(task.id)}
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}

            <tr>
              <td colSpan={5} className="text-center">
                <Link to="/all" className="btn btn-success mt-3">
                  ➕ Add New Task
                </Link>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default Home;
