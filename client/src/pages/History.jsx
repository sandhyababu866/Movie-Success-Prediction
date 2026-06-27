import { useEffect, useState } from "react";

import {
  getHistory,
  deletePrediction,
} from "../services/api";

function History() {
  const [history, setHistory] = useState([]);

  const [filtered, setFiltered] = useState([]);

  useEffect(() => {
    fetchHistory();
  }, []);

  const fetchHistory = async () => {
    const data = await getHistory();

    setHistory(data);

    setFiltered(data);
  };

  // DELETE
  const handleDelete = async (id) => {
    await deletePrediction(id);

    const updated = history.filter(
      (item) => item._id !== id
    );

    setHistory(updated);

    setFiltered(updated);
  };

  // BEST PREDICTION
  const bestPrediction = history.reduce(
    (max, item) =>
      item.probability > (max?.probability || 0)
        ? item
        : max,
    null
  );

  // ANALYTICS
  const total = history.length;

  const hits = history.filter(
    (item) => item.result === "Hit"
  ).length;

  const flops = history.filter(
    (item) => item.result === "Flop"
  ).length;

  return (
    <div style={styles.container}>
      <h1 style={styles.title}>
        📜 Prediction History
      </h1>

      {/* ANALYTICS */}
      <div style={styles.analytics}>
        <div style={styles.analyticsCard}>
          <h3>Total</h3>
          <p>{total}</p>
        </div>

        <div style={styles.analyticsCard}>
          <h3>Hits</h3>
          <p>{hits}</p>
        </div>

        <div style={styles.analyticsCard}>
          <h3>Flops</h3>
          <p>{flops}</p>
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
            Genre: {bestPrediction.genre}
          </p>

          <p>
            Confidence:
            {bestPrediction.probability}%
          </p>
        </div>
      )}

      {/* HISTORY */}
      <div style={styles.grid}>
        {filtered.map((item) => (
          <div
            key={item._id}
            style={styles.card}
          >
            <h2>
              🎬 {item.movieName}
            </h2>

            <p>
              Genre: {item.genre}
            </p>

            <h3
              style={{
                color:
                  item.result === "Hit"
                    ? "#00ff99"
                    : "#ff4d4d",
              }}
            >
              {item.result}
            </h3>

            <p>
              Confidence:
              {item.probability}%
            </p>

            {/* BAR */}
            <div style={styles.progressContainer}>
              <div
                style={{
                  ...styles.progressBar,
                  width: `${item.probability}%`,
                  background:
                    item.result === "Hit"
                      ? "#00ff99"
                      : "#ff4d4d",
                }}
              ></div>
            </div>

            <p style={styles.date}>
              {new Date(
                item.createdAt
              ).toLocaleString()}
            </p>

            <button
              style={styles.deleteBtn}
              onClick={() =>
                handleDelete(item._id)
              }
            >
              Delete
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

const styles = {
  container: {
    minHeight: "100vh",
    background: "#121212",
    padding: "30px",
    color: "white",
  },

  title: {
    textAlign: "center",
    marginBottom: "30px",
    color: "#e50914",
  },

  analytics: {
    display: "flex",
    justifyContent: "center",
    gap: "20px",
    marginBottom: "30px",
    flexWrap: "wrap",
  },

  analyticsCard: {
    background: "#1f1f1f",
    padding: "20px",
    borderRadius: "12px",
    width: "150px",
    textAlign: "center",
  },

  bestCard: {
    background: "#1f1f1f",
    padding: "25px",
    borderRadius: "15px",
    marginBottom: "30px",
    textAlign: "center",
    border: "2px solid gold",
  },

  grid: {
    display: "grid",
    gridTemplateColumns:
      "repeat(auto-fit, minmax(280px, 1fr))",
    gap: "20px",
  },

  card: {
    background: "#1f1f1f",
    padding: "20px",
    borderRadius: "15px",
    transition: "0.3s",
    cursor: "pointer",
  },

  progressContainer: {
    width: "100%",
    height: "15px",
    background: "#333",
    borderRadius: "10px",
    overflow: "hidden",
    marginTop: "10px",
  },

  progressBar: {
    height: "100%",
    transition: "1s",
  },

  deleteBtn: {
    marginTop: "15px",
    width: "100%",
    padding: "10px",
    border: "none",
    borderRadius: "8px",
    background: "#ff4d4d",
    color: "white",
    cursor: "pointer",
  },

  date: {
    marginTop: "10px",
    color: "#aaa",
    fontSize: "14px",
  },
};

export default History;