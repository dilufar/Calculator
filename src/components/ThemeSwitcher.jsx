import "../styles/theme.css";

export default function ThemeSwitcher() {
  return (
    <div className="theme">
      <div className="numbers">
        <span>1</span>
        <span>2</span>
        <span>3</span>
      </div>

      <div className="toggle">
        <div className="circle"></div>
      </div>
    </div>
  );
}
