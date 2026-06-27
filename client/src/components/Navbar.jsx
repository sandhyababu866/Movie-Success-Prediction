import { Link } from "react-router-dom";

function Navbar() {
  return (
    <nav style={styles.nav}>
      <h2 style={styles.logo}>
        🎬 MovieAI
      </h2>

      <div style={styles.links}>
        <Link style={styles.link} to="/">
          Home
        </Link>

        <Link style={styles.link} to="/dashboard">
          Dashboard
        </Link>

        <Link style={styles.link} to="/predict">
          Predict
        </Link>

        <Link style={styles.link} to="/history">
          History
        </Link>

        <Link style={styles.link} to="/login">
          Login
        </Link>
      </div>
    </nav>
  );
}

const styles = {
  nav: {
    background: "#111",
    padding: "15px 40px",
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    boxShadow: "0 2px 10px rgba(0,0,0,0.5)",
  },

  logo: {
    color: "#e50914",
    margin: 0,
    fontSize: "28px",
  },

  links: {
    display: "flex",
    gap: "25px",
  },

  link: {
    color: "white",
    textDecoration: "none",
    fontSize: "17px",
    fontWeight: "500",
  },
};

export default Navbar;