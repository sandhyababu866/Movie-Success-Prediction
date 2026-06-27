import { useState } from "react";
import { toast } from "react-toastify";

import {
  Link,
  useNavigate,
} from "react-router-dom";

import { registerUser } from "../services/api";

function Register() {
  const [name, setName] =
    useState("");

  const [email, setEmail] =
    useState("");

  const [password, setPassword] =
    useState("");

  const [confirmPassword,
    setConfirmPassword] =
    useState("");

  const [profile,
    setProfile] =
    useState(null);

  const [showPassword,
    setShowPassword] =
    useState(false);

  const [loading,
    setLoading] =
    useState(false);

  const navigate = useNavigate();

  // PASSWORD STRENGTH
  const getStrength = () => {
    if (password.length < 5)
      return "Weak";

    if (password.length < 8)
      return "Medium";

    return "Strong";
  };

  // VALIDATION
  const passwordsMatch =
    password === confirmPassword;

  const handleRegister = async (e) => {
    e.preventDefault();

    if (!passwordsMatch) {
      alert(
        "Passwords do not match"
      );

      return;
    }

    try {
      setLoading(true);

      await registerUser({
        name,
        email,
        password,
      });
      toast.success("Account Created");

      setTimeout(() => {
        navigate("/login");
      }, 1500);

    } catch (err) {

      toast.error("Registration Failed");

      console.log(err);

      setLoading(false);
    }
  };

  return (
    <div style={styles.container}>
      {/* BACKGROUND GLOW */}
      <div style={styles.glow1}></div>

      <div style={styles.glow2}></div>

      {/* LEFT PANEL */}
      <div style={styles.leftPanel}>
        <h1 style={styles.bigTitle}>
          🚀 MovieAI
        </h1>

        <p style={styles.leftText}>
          Join the future of AI-powered
          movie success prediction and
          analytics.
        </p>
      </div>

      {/* REGISTER CARD */}
      <div style={styles.card}>
        <h2 style={styles.title}>
          Create Account ✨
        </h2>

        <p style={styles.subtitle}>
          Start your AI journey today
        </p>

        <form onSubmit={handleRegister}>
          {/* PROFILE */}
          <div style={styles.profileBox}>
            <label
              style={styles.uploadLabel}
            >
              📸 Upload Profile

              <input
                type="file"
                hidden
                onChange={(e) =>
                  setProfile(
                    e.target.files[0]
                  )
                }
              />
            </label>

            {profile && (
              <p style={styles.fileName}>
                {profile.name}
              </p>
            )}
          </div>

          {/* NAME */}
          <div style={styles.inputBox}>
            <span style={styles.icon}>
              👤
            </span>

            <input
              style={styles.input}
              type="text"
              placeholder="Full Name"
              value={name}
              onChange={(e) =>
                setName(e.target.value)
              }
              required
            />
          </div>

          {/* EMAIL */}
          <div style={styles.inputBox}>
            <span style={styles.icon}>
              📧
            </span>

            <input
              style={styles.input}
              type="email"
              placeholder="Email Address"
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
              placeholder="Password"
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

          {/* PASSWORD STRENGTH */}
          <div style={styles.strength}>
            Password Strength:
            <span
              style={{
                color:
                  getStrength() ===
                  "Strong"
                    ? "#00ff99"
                    : getStrength() ===
                      "Medium"
                    ? "#ffaa00"
                    : "#ff4d4d",
                marginLeft: "10px",
              }}
            >
              {getStrength()}
            </span>
          </div>

          {/* CONFIRM PASSWORD */}
          <div style={styles.inputBox}>
            <span style={styles.icon}>
              ✅
            </span>

            <input
              style={styles.input}
              type="password"
              placeholder="Confirm Password"
              value={confirmPassword}
              onChange={(e) =>
                setConfirmPassword(
                  e.target.value
                )
              }
              required
            />
          </div>

          {/* MATCH STATUS */}
          {confirmPassword && (
            <p
              style={{
                color: passwordsMatch
                  ? "#00ff99"
                  : "#ff4d4d",
                marginBottom: "15px",
              }}
            >
              {passwordsMatch
                ? "Passwords Match ✅"
                : "Passwords Do Not Match ❌"}
            </p>
          )}

          {/* BUTTON */}
          <button
            type="submit"
            style={styles.button}
          >
            {loading
              ? "Creating..."
              : "Create Account"}
          </button>
        </form>

        {/* LOGIN */}
        <p style={styles.loginText}>
          Already have an account?
        </p>

        <Link
          to="/login"
          style={styles.loginBtn}
        >
          Login Now
        </Link>
      </div>
    </div>
  );
}

const styles = {
  container: {
    minHeight: "100vh",
    display: "flex",
    flexWrap: "wrap",
    background:
      "linear-gradient(to right, #141e30, #243b55)",
    position: "relative",
    overflow: "hidden",
  },

  glow1: {
    position: "absolute",
    width: "350px",
    height: "350px",
    background: "#e50914",
    filter: "blur(150px)",
    opacity: 0.3,
    top: "-50px",
    left: "-50px",
  },

  glow2: {
    position: "absolute",
    width: "350px",
    height: "350px",
    background: "#00ccff",
    filter: "blur(150px)",
    opacity: 0.3,
    bottom: "-50px",
    right: "-50px",
  },

  leftPanel: {
    flex: 1,
    minWidth: "300px",
    display: "flex",
    flexDirection: "column",
    justifyContent: "center",
    padding: "60px",
    color: "white",
    zIndex: 1,
  },

  bigTitle: {
    fontSize: "65px",
    color: "#e50914",
  },

  leftText: {
    marginTop: "20px",
    fontSize: "22px",
    lineHeight: "1.8",
    color: "#ddd",
    maxWidth: "500px",
  },

  card: {
    width: "430px",
    background:
      "rgba(20,20,20,0.85)",
    backdropFilter: "blur(12px)",
    padding: "45px",
    display: "flex",
    flexDirection: "column",
    justifyContent: "center",
    zIndex: 1,
    boxShadow:
      "0 0 25px rgba(0,0,0,0.5)",
  },

  title: {
    color: "white",
    marginBottom: "10px",
  },

  subtitle: {
    color: "#aaa",
    marginBottom: "30px",
  },

  profileBox: {
    marginBottom: "20px",
    textAlign: "center",
  },

  uploadLabel: {
    background: "#1f1f1f",
    padding: "12px 20px",
    borderRadius: "10px",
    cursor: "pointer",
    display: "inline-block",
  },

  fileName: {
    marginTop: "10px",
    color: "#00ccff",
    fontSize: "14px",
  },

  inputBox: {
    display: "flex",
    alignItems: "center",
    background: "#1f1f1f",
    borderRadius: "10px",
    marginBottom: "18px",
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

  strength: {
    marginBottom: "15px",
    color: "#ccc",
    fontSize: "14px",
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
    fontWeight: "bold",
    cursor: "pointer",
    transition: "0.3s",
  },

  loginText: {
    marginTop: "25px",
    color: "#aaa",
    textAlign: "center",
  },

  loginBtn: {
    textAlign: "center",
    marginTop: "10px",
    color: "#00ccff",
    textDecoration: "none",
    fontWeight: "bold",
  },
};

export default Register;