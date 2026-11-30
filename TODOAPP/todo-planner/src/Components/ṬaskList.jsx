import { useState } from "react";
import "./task.css";

const tasks = [
  {
    id: "01",
    name: "10 pushups",
    checkList: false,
  },
  {
    id: "02",
    name: "10mins of yoga",
    checkList: false,
  },
  {
    id: "03",
    name: "Meal preparation 45mins",
    checkList: false,
  },
];
const TaskList = () => {
  console.log(tasks[0]);
  const [tasklist, setTaskList] = useState(tasks);

  const [openTaskForm, setOpenTaskForm] = useState(false);
  const [newTask, setNewTask] = useState("");

  const addingNewTask = (e) => {
    e.preventDefault();
    const { value } = e.target;
    setTaskList((prev) => ({
      ...prev,
      id: prev.id + 1,
      name: value,
      checkList: true,
    }));
  };

  const updateCheckList = (e, id) => {
    const { checked } = e.target;
    console.log(checked);
    setTaskList((prev) => ({
      ...prev,
      id,
      checkList: checked,
    }));
  };

  return (
    <>
      <div className="tasklistwrapper">
        <h2>Task List</h2>
        <button onClick={() => setOpenTaskForm(true)}>Add Task</button>

        <table>
          <thead>
            <tr>
              <th>S.no</th>
              <th>Check</th>
              <th>Name</th>
            </tr>
          </thead>
          <tbody>
            {tasklist?.map((task) => (
              <tr key={task?.id}>
                <td>{task?.id}</td>
                <td>
                  <input
                    type={"checkbox"}
                    onChange={(e) => updateCheckList(e, task?.id)}
                    value={task.checkList}
                  ></input>
                </td>
                <td>{task.name}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {openTaskForm && (
        <form onSubmit={addingNewTask} style={{ border: "1px solid red" }}>
          <h5>Add your new task </h5>
          <input
            type="text"
            value={newTask}
            onChange={(e) => setNewTask(e.target.value)}
          />
          <button type="submit">Add</button>
          <button onClick={() => setOpenTaskForm(false)}>close</button>
        </form>
      )}
    </>
  );
};

export default TaskList;
