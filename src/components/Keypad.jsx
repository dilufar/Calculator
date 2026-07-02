import Button from "./Button";
import "../styles/keypad.css";

const buttons = [
  "7",
  "8",
  "9",
  "DEL",
  "4",
  "5",
  "6",
  "+",
  "1",
  "2",
  "3",
  "-",
  ".",
  "0",
  "/",
  "x",
  "RESET",
  "=",
];

export default function Keypad({ onClick }) {
  return (
    <div className="keypad">
      {buttons.map((btn) => (
        <Button
          key={btn}
          label={btn}
          className={
            btn === "DEL"
              ? "delete"
              : btn === "RESET"
                ? "reset"
                : btn === "="
                  ? "equal"
                  : ""
          }
          onClick={() => onClick(btn)}
        />
      ))}
    </div>
  );
}
