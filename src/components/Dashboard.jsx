import React from "react";
import { Pie, Bar } from "react-chartjs-2";
import {
  Chart as ChartJS,
  ArcElement,
  BarElement,
  CategoryScale,
  LinearScale,
  Tooltip,
  Legend,
} from "chart.js";

ChartJS.register(ArcElement, BarElement, CategoryScale, LinearScale, Tooltip, Legend);

function Dashboard({ feedbacks }) {
  const promoters = feedbacks.filter((f) => f.nps >= 9).length;
  const passives = feedbacks.filter((f) => f.nps >= 7 && f.nps <= 8).length;
  const detractors = feedbacks.filter((f) => f.nps <= 6).length;

  const npsScore =
    ((promoters - detractors) / (feedbacks.length || 1)) * 100;

  const products = [...new Set(feedbacks.map((f) => f.product))];
  const productCounts = products.map(
    (p) => feedbacks.filter((f) => f.product === p).length
  );

  const npsData = {
    labels: ["Promoters", "Passives", "Detractors"],
    datasets: [
      {
        data: [promoters, passives, detractors],
        backgroundColor: ["#4caf50", "#ffeb3b", "#f44336"],
      },
    ],
  };

  const productData = {
    labels: products,
    datasets: [
      {
        label: "Reviews per Product",
        data: productCounts,
        backgroundColor: "rgba(54,162,235,0.6)",
      },
    ],
  };

  return (
    <div>
      <h2>📈 Dashboard</h2>
      <p><strong>NPS Score:</strong> {npsScore.toFixed(1)}</p>

      <div className="dashboard-charts">
        <div className="dashboard-chart">
          <h3>NPS Distribution</h3>
          <Pie data={npsData} />
        </div>
        <div className="dashboard-bar">
          <h3>Product Reviews</h3>
          <Bar data={productData} />
        </div>
      </div>

      <h3>Latest Feedback</h3>
      {feedbacks.length === 0 ? (
        <p>No feedback yet.</p>
      ) : (
        <ul className="feedback-list">
          {feedbacks.map((f, i) => (
            <li key={i} className="feedback-list-item">
              <strong>{f.name}</strong> (NPS {f.nps}) → {f.product}: {f.review}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export default Dashboard;