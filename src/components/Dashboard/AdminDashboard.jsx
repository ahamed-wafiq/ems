import {useContext} from "react";
import Header from "../others/Header";
import { AuthContext } from "../../context/AuthProvider";
import AddTask from "../others/AddTask";
const AdminDashboard = (props) => {
    const [userData,setUserData]= useContext(AuthContext);
    // console.log(Authdata.employees);
    const userdata = userData;
  return (
    <>
      <Header ChangeUser={props.ChangeUser}/>
      <div className="pt-20 px-4 mt-10 bg-gray-900 h-full text-white">
        <AddTask />
        <div className="flex bg-red-500 mt-10 p-4 rounded-md shadow-md justify-between">
          <h2 className="text-xl w-1/5 font-bold mb-4">Employee Name</h2>
          <h2 className="text-xl  w-1/5 font-bold mb-4">New Task</h2>
          <h2 className="text-xl  w-1/5 font-bold mb-4">Active Task</h2>
          <h2 className="text-xl  w-1/5 font-bold mb-4">Completed</h2>
          <h2 className="text-xl  w-1/5 font-bold mb-4">Failed Task</h2>
          
        </div>
        <div  className="AddTask h-60 overflow-x-auto">
        {userdata.map((user, idx) => (
          <div key={idx} className="border-amber-500 border-2  p-3 w-full mt-3 rounded-md flex justify-between shadow-md items-start">
            <h2 className="text-2xl font-bold w-1/5 text-white mb-1">{user.username}</h2>
            <p className="text-white w-1/5 text-2xl">{user.taskNum.newTask}</p>
            <p className="text-white w-1/5 text-2xl">{user.taskNum.active}</p>
            <p className="text-white w-1/5 text-2xl">{user.taskNum.completed}</p>
            <p className="text-white w-1/5 text-2xl">{user.taskNum.failed}</p>
          </div>
          
          
        ))}
        </div>
       
      </div>
      
       
    
    </>
  );
};

export default AdminDashboard;