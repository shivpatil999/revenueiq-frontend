
import { useEffect, useState } from "react";
import axios from "axios";

function App() {

  const [dashboard, setDashboard] = useState(null);
  const [brief, setBrief] = useState(null);
  const [region, setRegion] = useState(null);

  useEffect(() => {

    axios
      .get("https://revenueiq-ai-tnbx.onrender.com/dashboard")
      .then((response) => {
        setDashboard(response.data);
      });

    axios
      .get("https://revenueiq-ai-tnbx.onrender.com/executive-brief")
      .then((response) => {
        setBrief(response.data);
      });

    axios
      .get("https://revenueiq-ai-tnbx.onrender.com/regional-analysis")
      .then((response) => {
        setRegion(response.data);
      });

  }, []);

  if (!dashboard) {
    return <h1>Loading...</h1>;
  }

  return (
    <div
      style={{
        padding: "40px",
        maxWidth: "1200px",
        margin: "0 auto",
        fontFamily: "Arial"
      }}
    >
      <h1>🚀 RevenueIQ Dashboard</h1>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(4,1fr)",
          gap: "20px",
          marginTop: "20px"
        }}
      >
        <div
          style={{
            border: "1px solid #ccc",
            padding: "20px",
            borderRadius: "10px"
          }}
        >
          <h3>💰 Pipeline Value</h3>
          <h2>${dashboard.pipeline_value.toLocaleString()}</h2>
        </div>

        <div
          style={{
            border: "1px solid #ccc",
            padding: "20px",
            borderRadius: "10px"
          }}
        >
          <h3>📈 Forecast Revenue</h3>
          <h2>${dashboard.forecast_revenue.toLocaleString()}</h2>
        </div>

        <div
          style={{
            border: "1px solid #ccc",
            padding: "20px",
            borderRadius: "10px"
          }}
        >
          <h3>🔥 HOT Leads</h3>
          <h2>{dashboard.hot_leads}</h2>
        </div>

        <div
          style={{
            border: "1px solid #ccc",
            padding: "20px",
            borderRadius: "10px"
          }}
        >
          <h3>📊 Total Leads</h3>
          <h2>{dashboard.total_leads}</h2>
        </div>
      </div>

      {brief && (
        <div
          style={{
            border: "1px solid #ccc",
            padding: "20px",
            marginTop: "30px",
            borderRadius: "10px"
          }}
        >
          <h2>📋 Executive Brief</h2>

          <p>
            <strong>Summary:</strong> {brief.summary}
          </p>

          <h3>Opportunities</h3>

          <ul>
            {brief.opportunities.map((item, index) => (
              <li key={index}>{item}</li>
            ))}
          </ul>

          <h3>Recommended Actions</h3>

          <ul>
            {brief.recommended_actions.map((item, index) => (
              <li key={index}>{item}</li>
            ))}
          </ul>
        </div>
      )}

      {region && (
        <div
          style={{
            border: "1px solid #ccc",
            padding: "20px",
            marginTop: "20px",
            borderRadius: "10px"
          }}
        >
          <h2>🏆 Regional Analysis</h2>

          <p>
            <strong>Best Region:</strong> {region?.best_region || "N/A"}
          </p>

          <p>
            <strong>Pipeline Value:</strong> $
            {region.pipeline_value
            ? region.pipeline_value.toLocaleString()
            : 0}
          </p>

          <p>{region.recommendation}</p>
        </div>
      )}
    </div>
  );
}

export default App;
