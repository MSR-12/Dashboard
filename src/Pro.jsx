import "bootstrap/dist/css/bootstrap.min.css";
import { useState } from "react";

function Pro() {
  const [filter, setFilter] = useState("All");

  const projects = [
    {
      id: 1,
      name: "Design Feature",
      owner: "User A",
      status: "Active",
      progress: 70,
      deadline: "2025-11-15",
    },
    {
      id: 2,
      name: "User Interviews",
      owner: "User B",
      status: "Completed",
      progress: 100,
      deadline: "2025-10-25",
    },
    {
      id: 3,
      name: "Data Analysis",
      owner: "User C",
      status: "Active",
      progress: 60,
      deadline: "2025-11-20",
    },
    {
      id: 4,
      name: "Ad Campaign",
      owner: "User D",
      status: "On Hold",
      progress: 35,
      deadline: "2025-12-05",
    },
  ];

  const filteredProjects =
    filter === "All"
      ? projects
      : projects.filter((p) => p.status === filter);

  const totalProjects = projects.length;
  const activeProjects = projects.filter((p) => p.status === "Active").length;
  const completedProjects = projects.filter((p) => p.status === "Completed").length;

  return (
    <div className="container my-5">
      <h1 className="text-center text-success fw-bold mb-4">📂 All Projects</h1>

      <div className="row text-center mb-5">
        <div className="col-md-4 mb-3">
          <div className="card border-0 shadow-sm">
            <div className="card-body">
              <h6 className="text-secondary">Total Projects</h6>
              <h3 className="fw-bold text-primary">{totalProjects}</h3>
            </div>
          </div>
        </div>
        <div className="col-md-4 mb-3">
          <div className="card border-0 shadow-sm">
            <div className="card-body">
              <h6 className="text-secondary">Active Projects</h6>
              <h3 className="fw-bold text-success">{activeProjects}</h3>
            </div>
          </div>
        </div>
        <div className="col-md-4 mb-3">
          <div className="card border-0 shadow-sm">
            <div className="card-body">
              <h6 className="text-secondary">Completed Projects</h6>
              <h3 className="fw-bold text-info">{completedProjects}</h3>
            </div>
          </div>
        </div>
      </div>

      <div className="text-center mb-4">
        <button
          className={`btn btn-outline-primary mx-2 ${filter === "All" ? "active" : ""}`}
          onClick={() => setFilter("All")}
        >
          All
        </button>
        <button
          className={`btn btn-outline-success mx-2 ${filter === "Active" ? "active" : ""}`}
          onClick={() => setFilter("Active")}
        >
          Active
        </button>
        <button
          className={`btn btn-outline-info mx-2 ${filter === "Completed" ? "active" : ""}`}
          onClick={() => setFilter("Completed")}
        >
          Completed
        </button>
        <button
          className={`btn btn-outline-warning mx-2 ${filter === "On Hold" ? "active" : ""}`}
          onClick={() => setFilter("On Hold")}
        >
          On Hold
        </button>
      </div>

      <div className="row g-4">
        {filteredProjects.map((project) => (
          <div className="col-md-6 col-lg-4" key={project.id}>
            <div className="card h-100 border-0 shadow-sm">
              <div className="card-body">
                <h5 className="card-title text-success">{project.name}</h5>
                <p className="card-text text-muted mb-1">
                  <strong>Owner:</strong> {project.owner}
                </p>
                <p className="card-text text-muted mb-1">
                  <strong>Deadline:</strong> {project.deadline}
                </p>
                <p>
                  <strong>Status: </strong>
                  <span
                    className={`badge ${
                      project.status === "Completed"
                        ? "bg-info"
                        : project.status === "Active"
                        ? "bg-success"
                        : "bg-warning text-dark"
                    }`}
                  >
                    {project.status}
                  </span>
                </p>

                <div className="progress mb-3" style={{ height: "20px" }}>
                  <div
                    className="progress-bar progress-bar-striped"
                    role="progressbar"
                    style={{
                      width: `${project.progress}%`,
                      backgroundColor:
                        project.status === "Completed"
                          ? "#0dcaf0"
                          : project.status === "Active"
                          ? "#198754"
                          : "#ffc107",
                    }}
                  >
                    {project.progress}%
                  </div>
                </div>
              </div>

              <div className="card-footer bg-transparent border-0 text-end">
                <button className="btn btn-outline-success btn-sm">
                  📊 View Details
                </button>
              </div>
            </div>
          </div>
        ))}

        {filteredProjects.length === 0 && (
          <p className="text-center text-muted mt-4">No projects found for this filter.</p>
        )}
      </div>
    </div>
  );
}

export default Pro;
