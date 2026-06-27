import { useState } from "react";

import { toast } from "react-toastify";

import { motion } from "framer-motion";

import {
  useNavigate,
  Link,
} from "react-router-dom";

import { loginUser } from "../services/api";

function Login() {
  const [email, setEmail] =
    useState("");

  const [password, setPassword] =
    useState("");

  const [showPassword,
    setShowPassword] =
    useState(false);

  const [loading,
    setLoading] =
    useState(false);

  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();

    try {
      setLoading(true);

      const res = await loginUser({
        email,
        password,
      });

      localStorage.setItem(
        "token",
        res.token
      );

      toast.success(
        "Login Successful"
      );

      setTimeout(() => {
        navigate("/dashboard");
      }, 1500);

    } catch (err) {

      toast.error(
        "Invalid credentials"
      );

      console.log(err);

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
      {/* LEFT PANEL */}
      <div style={styles.leftPanel}>
        <h1 style={styles.bigTitle}>
          🎬 MovieAI
        </h1>

        <p style={styles.leftText}>
          Predict movie success using
          Artificial Intelligence and
          advanced analytics.
        </p>

        <div style={styles.glow}></div>
      </div>

      {/* LOGIN CARD */}
      <div style={styles.card}>
        <h2 style={styles.title}>
          Welcome Back 👋
        </h2>

        <p style={styles.subtitle}>
          Login to continue
        </p>

        <form onSubmit={handleLogin}>
          {/* EMAIL */}
          <div style={styles.inputBox}>
            <span style={styles.icon}>
              📧
            </span>

            <input
              style={styles.input}
              type="email"
              placeholder="Enter Email"
              value={email}
              onChange={(e) =>
                setEmail(e.target.value)
              }
              required
            />
          </div>

          {/* PASSWORD */}
          <div style={styles.inputBox}>
            <span style={styles.icon}>
              🔒
            </span>

            <input
              style={styles.input}
              type={
                showPassword
                  ? "text"
                  : "password"
              }
              placeholder="Enter Password"
              value={password}
              onChange={(e) =>
                setPassword(e.target.value)
              }
              required
            />

            <span
              style={styles.show}
              onClick={() =>
                setShowPassword(
                  !showPassword
                )
              }
            >
              {showPassword
                ? "🙈"
                : "👁"}
            </span>
          </div>

          {/* OPTIONS */}
          <div style={styles.options}>
            <label>
              <input type="checkbox" />
              Remember Me
            </label>

            <a
              href="/forgot-password"
              style={styles.forgot}
            >
              Forgot Password?
            </a>
          </div>

          {/* BUTTON */}
          <button
            type="submit"
            style={styles.button}
          >
            {loading
              ? "Logging in..."
              : "Login"}
          </button>
        </form>

        {/* REGISTER */}
        <p style={styles.registerText}>
          Don't have an account?
        </p>

        <Link
          to="/register"
          style={styles.registerBtn}
        >
          Create Account
        </Link>
      </div>
    </motion.div>
  );
}

const styles = {
  container: {
    minHeight: "100vh",
    display: "flex",
    flexWrap: "wrap",
    background:
      "linear-gradient(to right, #141e30, #243b55)",
  },

  leftPanel: {
    flex: 1,
    minWidth: "300px",
    display: "flex",
    flexDirection: "column",
    justifyContent: "center",
    padding: "60px",
    color: "white",
    position: "relative",
    overflow: "hidden",
  },

  bigTitle: {
    fontSize: "60px",
    color: "#e50914",
    zIndex: 1,
  },

  leftText: {
    marginTop: "20px",
    fontSize: "20px",
    lineHeight: "1.8",
    color: "#ddd",
    maxWidth: "500px",
    zIndex: 1,
  },

  glow: {
    position: "absolute",
    width: "300px",
    height: "300px",
    background: "#e50914",
    filter: "blur(120px)",
    opacity: 0.3,
    top: "20%",
    left: "20%",
  },

  card: {
    width: "420px",
    background:
      "rgba(20,20,20,0.95)",
    padding: "50px",
    display: "flex",
    flexDirection: "column",
    justifyContent: "center",
    backdropFilter: "blur(10px)",
  },

  title: {
    color: "white",
    marginBottom: "10px",
  },

  subtitle: {
    color: "#aaa",
    marginBottom: "30px",
  },

  inputBox: {
    display: "flex",
    alignItems: "center",
    background: "#1f1f1f",
    borderRadius: "10px",
    marginBottom: "20px",
    padding: "0 15px",
  },

  icon: {
    fontSize: "18px",
  },

  input: {
    flex: 1,
    padding: "15px",
    background: "transparent",
    border: "none",
    outline: "none",
    color: "white",
    fontSize: "16px",
  },

  show: {
    cursor: "pointer",
  },

  options: {
    display: "flex",
    justifyContent: "space-between",
    color: "#aaa",
    fontSize: "14px",
    marginBottom: "25px",
  },

  forgot: {
    color: "#00ccff",
    textDecoration: "none",
  },

  button: {
    width: "100%",
    padding: "15px",
    background: "#e50914",
    color: "white",
    border: "none",
    borderRadius: "10px",
    fontSize: "17px",
    fontWeight: "bold",
    cursor: "pointer",
  },

  registerText: {
    marginTop: "25px",
    color: "#aaa",
    textAlign: "center",
  },

  registerBtn: {
    textAlign: "center",
    marginTop: "10px",
    color: "#00ccff",
    textDecoration: "none",
    fontWeight: "bold",
  },
};

export default Login;