import { useState } from "react";
import "./InputHolder.css";
import Tasks from "../Tasks/Tasks";
import alarm from "../../Assets/alarm.svg";
import CompletedTasks from "../CompletedTasks";

function InputHolder() {
  const [newTask, setNewTask] = useState("");
  const [myTasks, setMyTasks] = useState([
    // {
    //   name: "Writing",
    //   time: new Date().toLocaleTimeString(),
    // },
  ]);
  const [completedTasks, setCompletedTasks] = useState([]);

  function inputvalue(e) {
    let task = e.target.value;
    setNewTask(task);
  }

  function addTask() {
    if (newTask.trim() === "") {
      return;
    }
    let now = new Date().toLocaleTimeString();
    let obj = { name: newTask, time: now };

    setMyTasks([...myTasks, obj]);
    setNewTask("");
  }

  function deleteTask(task, time) {
    setMyTasks(
      myTasks.filter((t) => {
        return t.name != task || t.time != time;
      })
    );
  }
  function deleteCompletedTask(task, time) {
    setCompletedTasks(
      completedTasks.filter((t) => {
        return t.name != task || t.time != time;
      })
    );
  }
  console.log(completedTasks);
  function completedTaskFun(task) {
    let completed = myTasks.filter((t) => {
      return t.name === task;
    });
    let afterFiltering = myTasks.filter((t) => {
      return t.name !== task;
    });
    setCompletedTasks((prev) => [...prev, ...completed]);
    setMyTasks(afterFiltering);
  }

  return (
    <>
      <div className="inputContainer">
        <input
          placeholder="Enter task"
          type="text"
          onChange={inputvalue}
          value={newTask}
        />
        <button className="addBtn" title="Add Task" onClick={addTask}>
          ADD
        </button>
        <button className="addBtn" title="Set Remainder">
          <img src={alarm} className="alarmImg"></img>
        </button>
        <button
          className="addBtn"
          title="
        Change Theme">
          Light Mode
        </button>
      </div>

      {myTasks.map((task, i) => (
        <Tasks
          key={i}
          task={task.name}
          time={task.time}
          deleteTask={deleteTask}
          completedTaskFun={completedTaskFun}
        />
      ))}
      {completedTasks.map((task, i) => (
        <CompletedTasks
          key={i}
          time={task.time}
          task={task.name}
          deleteTask={deleteCompletedTask}
        />
      ))}
    </>
  );
}

export default InputHolder;
