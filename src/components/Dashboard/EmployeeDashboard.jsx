import React from 'react';
import Header from '../others/Header';
import TaskNum from '../others/TaskNum';
import TaskList from '../TaskList/TaskList.jsx';
const EmployeeDashboard = (props) => {
    return (
        <div className="h-screen w-screen items-center gap-2 bg-gray-900">
            <Header ChangeUser={props.ChangeUser} user={props.user} />
            <TaskNum taskNum={props.user.taskNum} />
            <TaskList data={props.user.tasks} />
        </div>
    );
};

export default EmployeeDashboard;
    