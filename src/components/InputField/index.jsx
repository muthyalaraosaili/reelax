import "./index.css";

function InputField({ label, placeholder, value, onChange, error, disabled }) {
  return (
    <div className="input-group">
      <label>{label}</label>

      <input
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        disabled={disabled}
        className={error ? "input-field input-error" : "input-field"}
      />

      {error && <p className="error-text">{error}</p>}
    </div>
  );
}

export default InputField;