import "./functionalities.css";

export default function Functionality({ name, logoUrl, onClickFunc }) {
    return (
      <button className="functionality" onClick={onClickFunc}>
        <img src={logoUrl} alt={name} width="20px" height="20px" />
        <div className="func-name">{name}</div>
      </button>
    );
  }
