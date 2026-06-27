import { useEffect, useState } from "react";

import {
  getHistory,
} from "../services/api";

import {
  PieChart,
  Pie,
  Cell,
  Tooltip,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  ResponsiveContainer,
} from "recharts";

function Dashboard() {
  const [history, setHistory] = useState([]);

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      const data = await getHistory();

      setHistory(data);

    } catch (err) {
      console.log(err);
    }
  };

  // STATS
  const total = history.length;

  const hits = history.filter(
    (item) => item.result === "Hit"
  ).length;

  const flops = history.filter(
    (item) => item.result === "Flop"
  ).length;

  const accuracy =
    total > 0
      ? ((hits / total) * 100).toFixed(1)
      : 0;

  // PIE DATA
  const pieData = [
    { name: "Hits", value: hits },
    { name: "Flops", value: flops },
  ];

  // BAR DATA
  const barData = history.slice(0, 5).map((item) => ({
    name: item.movieName || "Movie",
    confidence: Number(item.probability),
  }));

  // BEST PREDICTION
  const bestPrediction = history.reduce(
    (max, item) =>
      item.probability > (max?.probability || 0)
        ? item
        : max,
    null
  );

  return (
    <div style={styles.container}>
      <h1 style={styles.title}>
        🎬 AI Dashboard
      </h1>

      {/* STATS */}
      <div style={styles.statsGrid}>
        <div style={styles.card}>
          <h2>{total}</h2>
          <p>Total Predictions</p>
        </div>

        <div style={styles.card}>
          <h2>{hits}</h2>
          <p>Total Hits</p>
        </div>

        <div style={styles.card}>
          <h2>{flops}</h2>
          <p>Total Flops</p>
        </div>

        <div style={styles.card}>
          <h2>{accuracy}%</h2>
          <p>Accuracy</p>
        </div>
      </div>

      {/* CHARTS */}
      <div style={styles.chartGrid}>
        {/* PIE */}
        <div style={styles.chartCard}>
          <h2>🎯 Hit vs Flop</h2>

          <ResponsiveContainer
            width="100%"
            height={300}
          >
            <PieChart>
              <Pie
                data={pieData}
                dataKey="value"
                outerRadius={100}
                label
              >
                <Cell fill="#00ff99" />
                <Cell fill="#ff4d4d" />
              </Pie>

              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        </div>

        {/* BAR */}
        <div style={styles.chartCard}>
          <h2>📊 Confidence Scores</h2>

          <ResponsiveContainer
            width="100%"
            height={300}
          >
            <BarChart data={barData}>
              <XAxis dataKey="name" />

              <YAxis />

              <Tooltip />

              <Bar
                dataKey="confidence"
                fill="#e50914"
              />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* BEST PREDICTION */}
      {bestPrediction && (
        <div style={styles.bestCard}>
          <h2>
            🏆 Best Prediction
          </h2>

          <h3>
            🎬 {bestPrediction.movieName}
          </h3>

          <p>
            Genre:
            {bestPrediction.genre}
          </p>

          <p>
            Result:
            {bestPrediction.result}
          </p>

          <p>
            Confidence:
            {bestPrediction.probability}%
          </p>
        </div>
      )}

      {/* RECENT PREDICTIONS */}
      <div style={styles.recentSection}>
        <h2>
          📜 Recent Predictions
        </h2>

        <div style={styles.recentGrid}>
          {history.slice(0, 3).map((item) => (
            <div
              key={item._id}
              style={styles.recentCard}
            >
              <h3>
                🎥 {item.movieName}
              </h3>

              <p>
                Genre: {item.genre}
              </p>

              <p
                style={{
                  color:
                    item.result === "Hit"
                      ? "#00ff99"
                      : "#ff4d4d",
                }}
              >
                {item.result}
              </p>

              <p>
                {item.probability}%
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* AI INSIGHT */}
      <div style={styles.aiCard}>
        <h2>
          🤖 AI Insight
        </h2>

        <p>
          Movies with stronger marketing
          budgets tend to show higher
          success probabilities.
        </p>
      </div>
    </div>
  );
}

const styles = {
  container: {
    minHeight: "100vh",
    background: "#121212",
    color: "white",
    padding: "30px",
  },

  title: {
    textAlign: "center",
    marginBottom: "40px",
    color: "#e50914",
  },

  statsGrid: {
    display: "grid",
    gridTemplateColumns:
      "repeat(auto-fit, minmax(220px, 1fr))",
    gap: "20px",
    marginBottom: "40px",
  },

  card: {
    background: "#1f1f1f",
    padding: "25px",
    borderRadius: "15px",
    textAlign: "center",
    boxShadow: "0 0 10px rgba(0,0,0,0.4)",
  },

  chartGrid: {
    display: "grid",
    gridTemplateColumns:
      "repeat(auto-fit, minmax(350px, 1fr))",
    gap: "20px",
    marginBottom: "40px",
  },

  chartCard: {
    background: "#1f1f1f",
    padding: "20px",
    borderRadius: "15px",
  },

  bestCard: {
    background: "#1f1f1f",
    padding: "25px",
    borderRadius: "15px",
    marginBottom: "40px",
    border: "2px solid gold",
    textAlign: "center",
  },

  recentSection: {
    marginBottom: "40px",
  },

  recentGrid: {
    display: "grid",
    gridTemplateColumns:
      "repeat(auto-fit, minmax(250px, 1fr))",
    gap: "20px",
    marginTop: "20px",
  },

  recentCard: {
    background: "#1f1f1f",
    padding: "20px",
    borderRadius: "12px",
  },

  aiCard: {
    background:
      "linear-gradient(to right, #141e30, #243b55)",
    padding: "30px",
    borderRadius: "15px",
    textAlign: "center",
  },
};

export default Dashboard;