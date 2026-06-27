import { useState } from "react";

function ForgotPassword() {
  const [email, setEmail] =
    useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    alert(
      "Password reset link sent to " +
        email
    );
  };

  return (
    <div style={styles.container}>
      <div style={styles.card}>
        <h1 style={styles.title}>
          🔑 Forgot Password
        </h1>

        <p style={styles.subtitle}>
          Enter your email to receive
          reset link
        </p>

        <form onSubmit={handleSubmit}>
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

          <button
            type="submit"
            style={styles.button}
          >
            Send Reset Link
          </button>
        </form>
      </div>
    </div>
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
  },

  card: {
    background:
      "rgba(20,20,20,0.9)",
    padding: "40px",
    borderRadius: "15px",
    width: "400px",
    textAlign: "center",
    color: "white",
  },

  title: {
    marginBottom: "10px",
    color: "#e50914",
  },

  subtitle: {
    color: "#aaa",
    marginBottom: "25px",
  },

  input: {
    width: "100%",
    padding: "15px",
    marginBottom: "20px",
    borderRadius: "10px",
    border: "none",
    background: "#1f1f1f",
    color: "white",
  },

  button: {
    width: "100%",
    padding: "15px",
    background: "#e50914",
    border: "none",
    color: "white",
    borderRadius: "10px",
    cursor: "pointer",
    fontSize: "16px",
  },
};

export default ForgotPassword;