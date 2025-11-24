import "bootstrap/dist/css/bootstrap.min.css";
import { useState } from "react";

function Ad() {
  const [campaigns] = useState([
    { id: 1, name: "Summer Sale", platform: "Facebook", reach: "12,500", clicks: 980, conversions: 120, budget: 500 },
    { id: 2, name: "Holiday Offers", platform: "Instagram", reach: "9,800", clicks: 860, conversions: 95, budget: 400 },
    { id: 3, name: "New Launch", platform: "Google Ads", reach: "15,200", clicks: 1100, conversions: 150, budget: 600 },
    { id: 4, name: "Email Retargeting", platform: "Mailchimp", reach: "6,400", clicks: 430, conversions: 70, budget: 200 },
  ]);

  const totalClicks = campaigns.reduce((a, c) => a + c.clicks, 0);
  const totalConversions = campaigns.reduce((a, c) => a + c.conversions, 0);
  const totalBudget = campaigns.reduce((a, c) => a + c.budget, 0);

  return (
    <div className="container my-5">
      <h1 className="text-center text-success fw-bold mb-4">📢 Ad Campaign Dashboard</h1>

      <div className="row text-center mb-5">
        <div className="col-md-4 mb-3">
          <div className="card border-0 shadow-sm">
            <div className="card-body">
              <h5 className="text-secondary">Total Clicks</h5>
              <h2 className="text-primary fw-bold">{totalClicks.toLocaleString()}</h2>
            </div>
          </div>
        </div>

        <div className="col-md-4 mb-3">
          <div className="card border-0 shadow-sm">
            <div className="card-body">
              <h5 className="text-secondary">Total Conversions</h5>
              <h2 className="text-success fw-bold">{totalConversions.toLocaleString()}</h2>
            </div>
          </div>
        </div>

        <div className="col-md-4 mb-3">
          <div className="card border-0 shadow-sm">
            <div className="card-body">
              <h5 className="text-secondary">Total Budget</h5>
              <h2 className="text-warning fw-bold">${totalBudget}</h2>
            </div>
          </div>
        </div>
      </div>

      <div className="table-responsive mb-5">
        <table className="table table-hover table-striped table-bordered align-middle shadow-sm">
          <thead className="table-success text-center">
            <tr>
              <th>ID</th>
              <th>Campaign Name</th>
              <th>Platform</th>
              <th>Reach</th>
              <th>Clicks</th>
              <th>Conversions</th>
              <th>Budget ($)</th>
              <th>Performance</th>
            </tr>
          </thead>
          <tbody>
            {campaigns.map((ad) => {
              const conversionRate = ((ad.conversions / ad.clicks) * 100).toFixed(1);
              const performanceColor =
                conversionRate >= 15
                  ? "bg-success"
                  : conversionRate >= 10
                  ? "bg-info"
                  : "bg-warning";

              return (
                <tr key={ad.id}>
                  <td className="text-center fw-bold">{ad.id}</td>
                  <td>{ad.name}</td>
                  <td>{ad.platform}</td>
                  <td>{ad.reach}</td>
                  <td>{ad.clicks}</td>
                  <td>{ad.conversions}</td>
                  <td>${ad.budget}</td>
                  <td>
                    <div className="progress" style={{ height: "20px" }}>
                      <div
                        className={`progress-bar ${performanceColor}`}
                        role="progressbar"
                        style={{ width: `${conversionRate}%` }}
                        aria-valuenow={conversionRate}
                        aria-valuemin="0"
                        aria-valuemax="100"
                      >
                        {conversionRate}%
                      </div>
                    </div>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      <div className="card border-0 shadow-sm p-4">
        <h4 className="text-secondary mb-3">📈 Campaign Insights</h4>
        <ul className="list-group list-group-flush">
          <li className="list-group-item">
            🔥 <strong>Google Ads</strong> leads with the highest conversions and engagement.
          </li>
          <li className="list-group-item">
            💡 <strong>Facebook</strong> campaigns show the best ROI for their budget size.
          </li>
          <li className="list-group-item">
            📩 Email campaigns have a smaller reach but strong conversion rate.
          </li>
          <li className="list-group-item">
            🚀 Suggestion: Increase budget on top-performing platforms and A/B test new creatives.
          </li>
        </ul>
      </div>
    </div>
  );
}

export default Ad;
