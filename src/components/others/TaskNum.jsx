import React from 'react';

const TaskNum = (props) => {
    return (
        <div className="w-full px-4 pt-16 pb-8 mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 bg-gray-900">
            {/* Smaller cards with titles + centered content */}
            <div className="bg-yellow-600 p-3 rounded-md shadow-md h-28 flex flex-col justify-center items-start">
                <h2 className="text-sm font-bold text-white mb-1">New Tasks</h2>
                <p className="text-white text-xl">{props.taskNum.newTask} tasks waiting</p>
            </div>
            <div className="bg-pink-600 p-3 rounded-md shadow-md h-28 flex flex-col justify-center items-start">
                <h2 className="text-sm font-bold text-white mb-1">Accepted Tasks</h2>
                <p className="text-white text-xl">{props.taskNum.active} tasks active</p>
            </div>
            <div className="bg-blue-600 p-3 rounded-md shadow-md h-28 flex flex-col justify-center items-start">
                <h2 className="text-sm font-bold text-white mb-1">Completed Tasks</h2>
                <p className="text-white text-xl">{props.taskNum.completed} tasks done</p>
            </div>
            <div className="bg-red-600 p-3 rounded-md shadow-md h-28 flex flex-col justify-center items-start">
                <h2 className="text-sm font-bold text-white mb-1">Failed Tasks</h2>
                <p className="text-white text-xl">{props.taskNum.failed}</p>
            </div>
        </div>
    );
};

export default TaskNum;