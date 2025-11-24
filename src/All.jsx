import { useState } from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import "./All.css";

function All() {
  const [tasks, setTasks] = useState([
    { id: Date.now(), name: "", priority: "Medium", assigned: "User A" },
  ]);

  const addTask = () => {
    const newTask = {
      id: Date.now(),
      name: "",
      priority: "Medium",
      assigned: "User A",
    };
    setTasks([...tasks, newTask]);
  };

  const handleChange = (id, field, value) => {
    setTasks(
      tasks.map((task) =>
        task.id === id ? { ...task, [field]: value } : task
      )
    );
  };

  const deleteTask = (id) => {
    setTasks(tasks.filter((task) => task.id !== id));
  };

  const handleSave = () => {
    const existing = JSON.parse(localStorage.getItem("homeTasks")) || [];
    const updated = [...existing, ...tasks];
    localStorage.setItem("homeTasks", JSON.stringify(updated));
  };

  return (
    <div className="container my-5" style={{width:"100%"}}>
      <div className="card shadow p-4">
        <h1 className="text-center text-success mb-4">📝 New Project Tasks</h1>

        <div className="table-responsive">
          <table className="table table-bordered table-striped table-hover align-middle">
            <thead className="table-success text-center">
              <tr>
                <th colSpan={4} className="fs-5">New Row</th>
              </tr>
              <tr>
                <th>Task Name</th>
                <th>Priority</th>
                <th>Assigned To</th>
                <th>Delete</th>
              </tr>
            </thead>

            <tbody>
              {tasks.map((task) => (
                <tr key={task.id} className="text-center">
                  <td>
                    <input
                      type="text"
                      className="form-control"
                      placeholder="Enter task name"
                      value={task.name}
                      onChange={(e) =>
                        handleChange(task.id, "name", e.target.value)
                      }
                    />
                  </td>

                  <td>
                    <select
                      className="form-select"
                      value={task.priority}
                      onChange={(e) =>
                        handleChange(task.id, "priority", e.target.value)
                      }
                    >
                      <option value="High">High 🔴</option>
                      <option value="Medium">Medium 🟠</option>
                      <option value="Low">Low 🟢</option>
                    </select>
                  </td>

                  <td>
                    <select
                      className="form-select"
                      value={task.assigned}
                      onChange={(e) =>
                        handleChange(task.id, "assigned", e.target.value)
                      }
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
                <td colSpan={4} className="text-center">
                  <div className="d-flex justify-content-center gap-3">
                    <button className="btn btn-primary " style={{marginRight:"7 0px"}} onClick={addTask}>
                     Add Row
                    </button>
                    <button className="btn btn-success" onClick={handleSave}>
                       Save Tasks
                    </button>
                  </div>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

export default All;
