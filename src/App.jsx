import { useEffect, useState } from "react";
import axios from "axios";

const API_URL = "https://revenueiq-ai-tnbx.onrender.com";

function App() {
  const [dashboard, setDashboard] = useState(null);
  const [brief, setBrief] = useState(null);
  const [region, setRegion] = useState(null);
  const [leadResult, setLeadResult] = useState(null);

  const [leadForm, setLeadForm] = useState({
    company_name: "",
    company_size: 100,
    industry: "",
    job_title: "",
    pricing_page_views: 1,
    email_opens: 1,
    estimated_deal_value: 1000,
    sales_stage: "Qualified",
    region: "Victoria"
  });

  const loadDashboardData = async () => {
    try {
      const dashboardResponse = await axios.get(`${API_URL}/dashboard`);
      const briefResponse = await axios.get(`${API_URL}/executive-brief`);
      const regionResponse = await axios.get(`${API_URL}/regional-analysis`);

      setDashboard(dashboardResponse.data);
      setBrief(briefResponse.data);
      setRegion(regionResponse.data);
    } catch (error) {
      console.error(error);
    }
  };

  const analyzeLead = async () => {
    try {
      const response = await axios.post(
        `${API_URL}/leads`,
        leadForm
      );

      setLeadResult(response.data);

      await loadDashboardData();
    } catch (error) {
      console.error(error);
      alert("Failed to analyze lead");
    }
  };

  useEffect(() => {
    loadDashboardData();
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
          border: "1px solid #ccc",
          padding: "20px",
          borderRadius: "10px",
          marginBottom: "30px"
        }}
      >
        <h2>🎯 Lead Analyzer</h2>

        <input
          placeholder="Company Name"
          value={leadForm.company_name}
          onChange={(e) =>
            setLeadForm({
              ...leadForm,
              company_name: e.target.value
            })
          }
        />

        <br /><br />

        <input
          placeholder="Industry"
          value={leadForm.industry}
          onChange={(e) =>
            setLeadForm({
              ...leadForm,
              industry: e.target.value
            })
          }
        />

        <br /><br />

        <input
          type="number"
          placeholder="Company Size"
          value={leadForm.company_size}
          onChange={(e) =>
            setLeadForm({
              ...leadForm,
              company_size: Number(e.target.value)
            })
          }
        />

        <br /><br />

        <input
          type="number"
          placeholder="Pricing Page Views"
          value={leadForm.pricing_page_views}
          onChange={(e) =>
            setLeadForm({
              ...leadForm,
              pricing_page_views: Number(e.target.value)
            })
          }
        />

        <br /><br />

        <input
          type="number"
          placeholder="Email Opens"
          value={leadForm.email_opens}
          onChange={(e) =>
            setLeadForm({
              ...leadForm,
              email_opens: Number(e.target.value)
            })
          }
        />

        <br /><br />

        <input
          type="number"
          placeholder="Deal Value"
          value={leadForm.estimated_deal_value}
          onChange={(e) =>
            setLeadForm({
              ...leadForm,
              estimated_deal_value: Number(e.target.value)
            })
          }
        />

        <br /><br />

        <button onClick={analyzeLead}>
          Analyze Lead
        </button>

        {leadResult && (
          <div style={{ marginTop: "20px" }}>
            <h3>🔥 Score: {leadResult.score}</h3>
            <h3>🏆 Tier: {leadResult.tier}</h3>
          </div>
        )}
      </div>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(4,1fr)",
          gap: "20px"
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
            <strong>Best Region:</strong>{" "}
            {region.best_region || "N/A"}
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