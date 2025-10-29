import React from "react";
const FailedTask = (e) => {
    return (
        <div className="bg-linear-to-br from-red-300 to-red-500 h-[90%] shrink-0  mt-4 rounded-xl p-6 shadow-lg max-w-md ">
      {/* Header section */}
      <div className="flex justify-between items-center mb-4">
        <span className="bg-red-500 text-white px-3 py-1 rounded font-medium text-sm">
          High
        </span>
        <span className="text-white text-sm">{e.value.taskDate}</span>
      </div>
      
      {/* Title */}
      <h2 className="text-white text-xl font-bold mb-3">
        {e.value.taskTitle}
      </h2>
      
      {/* Description */}
      <p className="text-white text-sm opacity-90 mb-4">
        {e.value.taskDescription}
      </p>
      
      {/* Action button */}
      {/* <div className="flex justify-between mt-6">
      <button className="text-white bg-blue-500 text-sm  px-3 py-1 rounded font-medium hover:opacity-80 transition-opacity">
        Completed
      </button>
      <button className="text-white bg-red-500 text-sm  px-3 py-1 rounded font-medium hover:opacity-80 transition-opacity">
        Failed Task
      </button>
      </div> */}
    </div>
    );
};

export default FailedTask;