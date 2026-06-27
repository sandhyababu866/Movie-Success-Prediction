function Input({ placeholder, value, onChange }) {
  return (
    <input
      type="number"
      placeholder={placeholder}
      value={value}
      onChange={onChange}
      style={{ padding: "10px", margin: "10px", width: "200px" }}
    />
  );
}

export default Input;