import "./Tasks.css";
import bin from "../../Assets/trash-solid-full.svg";
import tick from "../../Assets/circle-check-solid-full.svg";
import alarm from "../../Assets/alarm.svg";

function Tasks({ task, time, deleteTask, completedTaskFun }) {
  return (
    <div className="tasksContainer ">
      <div className="taskContainer">
        <pre>
          <h2 className="taskName">{task}</h2>
          <p>{time}</p>
        </pre>
        <div className="buttons">
          <button className="btn" title="Set Remainder">
            <img src={alarm} className="alarmImg"></img>
          </button>
          <button
            title="Mark Completed"
            className="btn"
            onClick={() => {
              completedTaskFun(task, time);
            }}>
            <img
              src={tick}
              alt="bin"
              className="binImg"
              style={{ color: "var(--white-font)" }}
            />
          </button>
          <button
            title="Delete Task"
            className="btn"
            onClick={() => {
              deleteTask(task, time);
            }}>
            <img
              src={bin}
              alt="bin"
              className="binImg"
              style={{ color: "var(--white-font)" }}
            />
          </button>
        </div>
      </div>
    </div>
  );
}

export default Tasks;
