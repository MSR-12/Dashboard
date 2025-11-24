import { useState } from "react";
import "bootstrap/dist/css/bootstrap.min.css";

function User() {
  const [interviews, setInterviews] = useState([
    {
      id: 1,
      name: "John Doe",
      role: "UX Designer",
      feedback: "Great design understanding and attention to detail.",
      date: "2025-11-01",
    },
    {
      id: 2,
      name: "Sarah Lee",
      role: "Product Manager",
      feedback: "Valuable insights on feature prioritization and user flow.",
      date: "2025-11-03",
    },
  ]);

  const [newInterview, setNewInterview] = useState({
    name: "",
    role: "",
    feedback: "",
    date: "",
  });

  const handleChange = (e) => {
    setNewInterview({ ...newInterview, [e.target.name]: e.target.value });
  };

  const addInterview = () => {
    if (!newInterview.name || !newInterview.role || !newInterview.date) {
      alert("⚠️ Please fill all required fields!");
      return;
    }
    setInterviews([
      ...interviews,
      { id: Date.now(), ...newInterview },
    ]);
    setNewInterview({ name: "", role: "", feedback: "", date: "" });
  };

  const deleteInterview = (id) => {
    setInterviews(interviews.filter((i) => i.id !== id));
  };

  return (
    <div className="container my-5">
      <h1 className="text-center text-success mb-4">👥 User Interviews</h1>

      <div className="card shadow-sm p-4 mb-4">
        <h5 className="text-success mb-3">Add New Interview</h5>
        <div className="row g-3">
          <div className="col-md-3">
            <input
              type="text"
              className="form-control"
              name="name"
              placeholder="Name"
              value={newInterview.name}
              onChange={handleChange}
            />
          </div>

          <div className="col-md-3">
            <input
              type="text"
              className="form-control"
              name="role"
              placeholder="Role"
              value={newInterview.role}
              onChange={handleChange}
            />
          </div>

          <div className="col-md-3">
            <input
              type="date"
              className="form-control"
              name="date"
              value={newInterview.date}
              onChange={handleChange}
            />
          </div>

          <div className="col-md-12">
            <textarea
              className="form-control"
              rows="2"
              name="feedback"
              placeholder="Feedback / Notes"
              value={newInterview.feedback}
              onChange={handleChange}
            ></textarea>
          </div>

          <div className="col-md-12 text-end">
            <button className="btn btn-success mt-2" onClick={addInterview}>
              ➕ Add Interview
            </button>
          </div>
        </div>
      </div>

      <div className="table-responsive">
        <table className="table table-hover table-bordered align-middle shadow-sm">
          <thead className="table-success text-center">
            <tr>
              <th>Name</th>
              <th>Role</th>
              <th>Date</th>
              <th>Feedback</th>
              <th>Action</th>
            </tr>
          </thead>

          <tbody>
            {interviews.map((interview) => (
              <tr key={interview.id}>
                <td>{interview.name}</td>
                <td>{interview.role}</td>
                <td>{interview.date}</td>
                <td>{interview.feedback}</td>
                <td className="text-center">
                  <button
                    className="btn btn-outline-danger btn-sm"
                    onClick={() => deleteInterview(interview.id)}
                  >
                    🗑️ Delete
                  </button>
                </td>
              </tr>
            ))}

            {interviews.length === 0 && (
              <tr>
                <td colSpan={5} className="text-center text-muted">
                  No interviews recorded yet.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default User;
