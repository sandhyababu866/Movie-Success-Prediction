function Home() {
  return (
    <div style={styles.container}>
      <div style={styles.overlay}>
        <h1 style={styles.title}>
          🎬 Movie Success Predictor
        </h1>

        <p style={styles.subtitle}>
          Predict whether your movie will become
          a Hit or Flop using Artificial Intelligence
          and Machine Learning.
        </p>

        <div style={styles.buttons}>
          <a href="/login">
            <button style={styles.loginBtn}>
              Login
            </button>
          </a>

          <a href="/register">
            <button style={styles.registerBtn}>
              Register
            </button>
          </a>
        </div>
      </div>
    </div>
  );
}

const styles = {
  container: {
    height: "100vh",
    backgroundImage:
      "url('https://images.unsplash.com/photo-1489599849927-2ee91cede3ba')",
    backgroundSize: "cover",
    backgroundPosition: "center",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
  },

  overlay: {
    background: "rgba(0,0,0,0.75)",
    padding: "50px",
    borderRadius: "15px",
    textAlign: "center",
    width: "80%",
    maxWidth: "700px",
    color: "white",
  },

  title: {
    fontSize: "48px",
    marginBottom: "20px",
    color: "#e50914",
  },

  subtitle: {
    fontSize: "20px",
    lineHeight: "1.6",
    marginBottom: "35px",
  },

  buttons: {
    display: "flex",
    justifyContent: "center",
    gap: "20px",
  },

  loginBtn: {
    padding: "12px 28px",
    background: "#e50914",
    color: "white",
    border: "none",
    borderRadius: "8px",
    fontSize: "16px",
    cursor: "pointer",
  },

  registerBtn: {
    padding: "12px 28px",
    background: "white",
    color: "black",
    border: "none",
    borderRadius: "8px",
    fontSize: "16px",
    cursor: "pointer",
  },
};

export default Home;