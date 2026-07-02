import { useState } from "react";
import Display from "./Display";
import Keypad from "./Keypad";
import ThemeSwitcher from "./ThemeSwitcher";
import "../styles/calculator.css";

export default function Calculator() {
  const [display, setDisplay] = useState("");

  const handleClick = (value) => {
    if (value === "RESET") {
      setDisplay("");
      return;
    }

    if (value === "DEL") {
      setDisplay((prev) => prev.slice(0, -1));
      return;
    }

    if (value === "=") {
      try {
        const expression = display.replace(/x/g, "*");
        const result = Function(`return ${expression}`)();
        setDisplay(result.toString());
      } catch {
        setDisplay("Error");
      }
      return;
    }

    setDisplay((prev) => prev + value);
  };

  return (
    <div className="calculator">
      <div className="header">
        <h2>calc</h2>
        <ThemeSwitcher />
      </div>

      <Display value={display || "0"} />

      <Keypad onClick={handleClick} />
    </div>
  );
}
