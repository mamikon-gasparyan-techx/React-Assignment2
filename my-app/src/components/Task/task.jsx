import "./task.css";

export default function Task({ value, buttonEditFunc, buttonDeleteFunc, checked, onChange }) {
  return (
    <div className="task">
      <input type="checkbox" checked={checked} onChange={onChange}/>
      <span className="input">{value}</span>
      <div className="extensions">
        <button onClick={buttonEditFunc}>Edit</button>
        <button className="delete" onClick={buttonDeleteFunc}>
          <img src="images/trash.png" alt="delete" width="20px" height="20px" />
        </button>
      </div>
    </div>
  );
}
