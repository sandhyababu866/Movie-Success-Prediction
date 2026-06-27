import { useState } from "react";
import { predictMovie } from "../services/api";
import { toast } from "react-toastify";
import { motion } from "framer-motion";

function Predict() {
  const [movieName, setMovieName] =
    useState("");

  const [genre, setGenre] =
    useState("Action");

  const [budget, setBudget] =
    useState("");

  const [marketing, setMarketing] =
    useState("");

  const [result, setResult] =
    useState("");

  const [prob, setProb] =
    useState("");

  const [loading, setLoading] =
    useState(false);

  const handlePredict = async () => {
    if (
      !movieName ||
      !budget ||
      !marketing
    ) {
      toast.error(
        "Please fill all fields"
      );

      return;
    }

    try {
      setLoading(true);

      const res = await predictMovie({
        movieName,
        genre,
        budget: Number(budget),
        marketing: Number(marketing),
      });

      setResult(res.result);

      setProb(res.probability);

      // ✅ SUCCESS TOAST
      toast.success(
        "Prediction Completed"
      );

      setLoading(false);

    } catch (err) {

      console.log(err);

      toast.error(
        "Prediction Failed"
      );

      setLoading(false);
    }
  };

  return (
    <motion.div
      style={styles.container}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 1 }}
    >
      <motion.div
        style={styles.card}
        initial={{ y: 50 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.8 }}
      >
        <h1 style={styles.title}>
          🎬 AI Movie Success Predictor
        </h1>

        <p style={styles.subtitle}>
          Predict your movie success
          using Machine Learning
        </p>

        {/* MOVIE NAME */}
        <input
          style={styles.input}
          type="text"
          placeholder="Movie Name"
          value={movieName}
          onChange={(e) =>
            setMovieName(
              e.target.value
            )
          }
        />

        {/* GENRE */}
        <select
          style={styles.input}
          value={genre}
          onChange={(e) =>
            setGenre(e.target.value)
          }
        >
          <option>Action</option>

          <option>Comedy</option>

          <option>Drama</option>

          <option>Romance</option>

          <option>Horror</option>

          <option>Sci-Fi</option>
        </select>

        {/* BUDGET */}
        <input
          style={styles.input}
          type="number"
          placeholder="Movie Budget"
          value={budget}
          onChange={(e) =>
            setBudget(
              e.target.value
            )
          }
        />

        {/* MARKETING */}
        <input
          style={styles.input}
          type="number"
          placeholder="Marketing Cost"
          value={marketing}
          onChange={(e) =>
            setMarketing(
              e.target.value
            )
          }
        />

        {/* BUTTON */}
        <motion.button
          whileHover={{ scale: 1.03 }}
          whileTap={{ scale: 0.95 }}
          style={styles.button}
          onClick={handlePredict}
        >
          Predict Now
        </motion.button>

        {/* LOADING */}
        {loading && (
          <motion.div
            style={styles.loading}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
          >
            🤖 AI Analyzing Movie
            Data...
          </motion.div>
        )}

        {/* RESULT */}
        {result && !loading && (
          <motion.div
            style={{
              ...styles.resultCard,
              border:
                result === "Hit"
                  ? "2px solid #00ff99"
                  : "2px solid #ff4d4d",
            }}
            initial={{
              opacity: 0,
              scale: 0.8,
            }}
            animate={{
              opacity: 1,
              scale: 1,
            }}
          >
            <h2>
              🎥 {movieName}
            </h2>

            <p>
              Genre:
              <b> {genre}</b>
            </p>

            <h1
              style={{
                color:
                  result === "Hit"
                    ? "#00ff99"
                    : "#ff4d4d",
                fontSize: "42px",
              }}
            >
              {result}
            </h1>

            <p>
              Confidence:
              <b> {prob}%</b>
            </p>

            {/* PROGRESS BAR */}
            <div
              style={
                styles.progressContainer
              }
            >
              <motion.div
                style={{
                  ...styles.progressBar,
                  background:
                    result === "Hit"
                      ? "#00ff99"
                      : "#ff4d4d",
                }}
                initial={{ width: 0 }}
                animate={{
                  width: `${prob}%`,
                }}
                transition={{
                  duration: 1,
                }}
              ></motion.div>
            </div>

            {/* AI INSIGHT */}
            <div style={styles.aiBox}>
              💡 AI Insight:
              {result === "Hit"
                ? " Strong audience engagement and marketing potential detected."
                : " Improve promotion strategy and audience targeting for better success chances."}
            </div>
          </motion.div>
        )}
      </motion.div>
    </motion.div>
  );
}

const styles = {
  container: {
    minHeight: "100vh",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    background:
      "linear-gradient(to right, #141e30, #243b55)",
    padding: "20px",
  },

  card: {
    background:
      "rgba(20,20,20,0.92)",
    backdropFilter: "blur(10px)",
    padding: "40px",
    borderRadius: "20px",
    width: "100%",
    maxWidth: "520px",
    textAlign: "center",
    boxShadow:
      "0 0 30px rgba(0,0,0,0.5)",
  },

  title: {
    color: "#e50914",
    marginBottom: "10px",
    fontSize: "32px",
  },

  subtitle: {
    color: "#ccc",
    marginBottom: "30px",
    lineHeight: "1.6",
  },

  input: {
    width: "100%",
    padding: "15px",
    marginBottom: "18px",
    borderRadius: "10px",
    border: "none",
    outline: "none",
    background: "#2a2a2a",
    color: "white",
    fontSize: "16px",
  },

  button: {
    width: "100%",
    padding: "15px",
    background:
      "linear-gradient(to right, #e50914, #ff4d4d)",
    color: "white",
    border: "none",
    borderRadius: "10px",
    fontSize: "17px",
    cursor: "pointer",
    fontWeight: "bold",
    marginTop: "10px",
  },

  loading: {
    marginTop: "25px",
    color: "#00ccff",
    fontSize: "18px",
  },

  resultCard: {
    marginTop: "30px",
    background: "#111",
    padding: "25px",
    borderRadius: "15px",
    color: "white",
  },

  progressContainer: {
    width: "100%",
    height: "18px",
    background: "#333",
    borderRadius: "10px",
    overflow: "hidden",
    marginTop: "15px",
  },

  progressBar: {
    height: "100%",
    borderRadius: "10px",
  },

  aiBox: {
    marginTop: "20px",
    background: "#1f1f1f",
    padding: "15px",
    borderRadius: "10px",
    color: "#ccc",
    lineHeight: "1.7",
  },
};

export default Predict;