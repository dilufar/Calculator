import "../styles/button.css";

export default function Button({ label, className, onClick }) {
  return (
    <button className={`btn ${className}`} onClick={onClick}>
      {label}
    </button>
  );
}
