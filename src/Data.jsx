import "bootstrap/dist/css/bootstrap.min.css";
import { useState } from "react";

function Data() {
  const [data, setData] = useState([
    { id: 1, category: "User Feedback", insights: "Positive Sentiment 78%", trend: "Rising", score: 78 },
    { id: 2, category: "Feature Usage", insights: "High engagement with UI updates", trend: "Stable", score: 85 },
    { id: 3, category: "Bug Reports", insights: "Decrease by 30% this month", trend: "Falling", score: 70 },
    { id: 4, category: "Conversion Rate", insights: "Improved after redesign", trend: "Rising", score: 90 },
  ]);

  return (
    <div className="container my-5">
      <h1 className="text-center text-success mb-4">📊 Data Analysis Dashboard</h1>

      <div className="row text-center mb-4">
        <div className="col-md-3 mb-3">
          <div className="card shadow-sm border-0">
            <div className="card-body">
              <h5 className="text-secondary">Total Categories</h5>
              <h2 className="text-primary fw-bold">{data.length}</h2>
            </div>
          </div>
        </div>

        <div className="col-md-3 mb-3">
          <div className="card shadow-sm border-0">
            <div className="card-body">
              <h5 className="text-secondary">Avg Score</h5>
              <h2 className="text-success fw-bold">
                {Math.round(
                  data.reduce((a, c) => a + c.score, 0) / data.length
                )}
              </h2>
            </div>
          </div>
        </div>

        <div className="col-md-3 mb-3">
          <div className="card shadow-sm border-0">
            <div className="card-body">
              <h5 className="text-secondary">Top Trend</h5>
              <h2 className="text-info fw-bold">Rising 🔼</h2>
            </div>
          </div>
        </div>

        <div className="col-md-3 mb-3">
          <div className="card shadow-sm border-0">
            <div className="card-body">
              <h5 className="text-secondary">Low Trend</h5>
              <h2 className="text-danger fw-bold">Falling 🔽</h2>
            </div>
          </div>
        </div>
      </div>

      <div className="table-responsive mb-5">
        <table className="table table-striped table-hover table-bordered align-middle shadow-sm">
          <thead className="table-success text-center">
            <tr>
              <th>ID</th>
              <th>Category</th>
              <th>Insights</th>
              <th>Trend</th>
              <th>Score</th>
            </tr>
          </thead>

          <tbody>
            {data.map((item) => (
              <tr key={item.id}>
                <td className="text-center fw-bold">{item.id}</td>
                <td>{item.category}</td>
                <td>{item.insights}</td>
                <td
                  className={
                    item.trend === "Rising"
                      ? "text-success fw-semibold"
                      : item.trend === "Falling"
                      ? "text-danger fw-semibold"
                      : "text-warning fw-semibold"
                  }
                >
                  {item.trend}
                </td>
                <td>
                  <div className="progress" style={{ height: "20px" }}>
                    <div
                      className={`progress-bar ${
                        item.score >= 80
                          ? "bg-success"
                          : item.score >= 70
                          ? "bg-info"
                          : "bg-warning"
                      }`}
                      role="progressbar"
                      style={{ width: `${item.score}%` }}
                      aria-valuenow={item.score}
                      aria-valuemin="0"
                      aria-valuemax="100"
                    >
                      {item.score}%
                    </div>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="card shadow-sm p-4 border-0">
        <h4 className="text-secondary mb-3">📈 Summary Insights</h4>
        <ul className="list-group list-group-flush">
          <li className="list-group-item">
            ✅ User satisfaction increased significantly after UI improvements.
          </li>
          <li className="list-group-item">
            ⚙️ Feature engagement remains consistent — consider adding tutorials.
          </li>
          <li className="list-group-item">
            🐞 Bug reports are trending down — great progress from QA team.
          </li>
          <li className="list-group-item">
            💰 Conversion rates show strong correlation with design updates.
          </li>
        </ul>
      </div>
    </div>
  );
}

export default Data;
