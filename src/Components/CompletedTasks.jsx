import bin from "../Assets/trash-solid-full.svg";

function CompletedTasks({ task, deleteTask, time }) {
  return (
    <>
      <div className="tasksContainer ">
        <div className="taskContainer">
          <pre>
            <h2 className="taskName">
              <del>{task}</del>
            </h2>
          </pre>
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
    </>
  );
}

export default CompletedTasks;
