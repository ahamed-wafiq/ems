import React from "react";
import AcceptTask from "./AcceptTask.jsx";
import NewTask from "./NewTask.jsx";
import CompleteTask from "./CompleteTask.jsx";
import FailedTask from "./FailedTask.jsx";
const TaskList = (props) => {
    const data = props.data;
    
  return (
    <div className="p-4 bg-gray-800 h-80 flex flex-row overflow-y-auto space-x-4 text-white shadow-md">
        {data.map((e, idx) => {
          if (e.active) {
            return <AcceptTask value={e} key={idx} />;
          }
          if (e.newTask) {
            return <NewTask value={e} key={idx} />;
          }
          if (e.completed) {
            return <CompleteTask value={e} key={idx} />;
          }
          if (e.failed) {
            return <FailedTask value={e} key={idx} />;
          }
        })}
    </div>
  );
};
export default TaskList;