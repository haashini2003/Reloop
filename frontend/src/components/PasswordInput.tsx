import { useState } from "react";

type Props = {
  label?: string;
  value: string;
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  error?: string;
  placeholder?: string;
};

export default function PasswordInput({
  label = "Password",
  value,
  onChange,
  error,
  placeholder = "Enter password",
}: Props) {
  const [show, setShow] = useState(false);

  return (
    <div style={{ marginBottom: "15px" }}>
      {label && <label>{label}</label>}

      <div style={{ position: "relative" }}>
        <input
          type={show ? "text" : "password"}
          value={value}
          onChange={onChange}
          placeholder={placeholder}
          required
          style={{
            width: "100%",
            padding: "10px",
            borderRadius: "8px",
            border: error ? "1px solid red" : "1px solid #ccc",
          }}
        />

        <span
          onClick={() => setShow(!show)}
          style={{
            position: "absolute",
            right: "10px",
            top: "10px",
            cursor: "pointer",
            fontSize: "12px",
          }}
        >
          {show ? "Hide" : "Show"}
        </span>
      </div>

      {error && (
        <small style={{ color: "red" }}>
          {error}
        </small>
      )}
    </div>
  );
}