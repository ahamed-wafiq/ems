import React from "react";
const AcceptTask = (e) => {
  return (
    <div className="bg-linear-to-br from-yellow-300 to-yellow-500 h-[90%] shrink-0 mt-4 rounded-xl p-6 shadow-lg max-w-md ">
      {/* Header section */}
      <div className="flex justify-between items-center mb-4">
        <span className="bg-red-500 text-white px-3 py-1 rounded font-medium text-sm">
          High
        </span>
        <span className="text-gray-900 text-sm">{e.value.taskDate}</span>
      </div>
      
      {/* Title */}
      <h2 className="text-gray-800 text-xl font-bold mb-3">
        {e.value.taskTitle}
      </h2>
      <span className="text-gray-900 text-sm">{e.value.taskDate}</span>
      {/* Description */}
      <p className="text-gray-800 text-sm opacity-90 mb-4">
        {e.value.taskDescription}
      </p>
      
      {/* Action button */}
      <div className="flex justify-between mt-6">
      <button className="text-white bg-blue-500 text-sm  px-3 py-1 rounded font-medium hover:opacity-80 transition-opacity">
        Completed
      </button>
      <button className="text-white bg-red-500 text-sm  px-3 py-1 rounded font-medium hover:opacity-80 transition-opacity">
        Failed Task
      </button>
      </div>
    </div>
  );
};

export default AcceptTask;
