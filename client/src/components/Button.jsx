function Button({ text, onClick }) {
  return (
    <button
      onClick={onClick}
      style={{
        padding: "10px 20px",
        background: "red",
        color: "#fff",
        border: "none",
        cursor: "pointer",
      }}
    >
      {text}
    </button>
  );
}

export default Button;