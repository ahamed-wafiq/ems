import { useContext, useState} from 'react';
import { AuthContext } from '../../context/AuthProvider';
// const AddTask = () => {
//   const [userData,setUserData] = useContext(AuthContext)
//   const [taskTitle, setTitle] = useState("");
//   const [taskDate, setDate] = useState("");
//   const [AssignTo, setAssignTo] = useState("");
//   const [Category, setCategory] = useState("");
//   const [taskDescription, setDescription] = useState("");
//   const [NewTasks, setNewTasks] = useState([]);
//   const handleSubmit = (e) => {
//     e.preventDefault();
//     setNewTasks({
//       taskTitle,
//       taskDate,
//       AssignTo,
//       Category,
//       taskDescription,
//       active: false,
//       completed: false,
//       failed: false,
//       newTask: true,
//     })
//     const data = userData
//     data.forEach(function(task){
//       if(task.username == AssignTo){
//        task.tasks.push(NewTasks);
//        task.taskNum.newTask=task.taskNum.newTask+1;
       
//     }});
//     setUserData(data);
//     console.log(data)
//     setAssignTo("");
//     setCategory("");
//     setDate("");
//     setDescription("");
//     setTitle("");
//     // Handle form submission logic here

//   };
const AddTask = () => {
  const [userData, setUserData] = useContext(AuthContext);
  const [taskTitle, setTitle] = useState("");
  const [taskDate, setDate] = useState("");
  const [assignTo, setAssignTo] = useState(""); // lowercase for consistency
  const [category, setCategory] = useState("");
  const [taskDescription, setDescription] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    
    // Create the new task object
    const newTask = {
      taskTitle,
      taskDate,
      assignTo,
      category,
      taskDescription,
      active: false,
      completed: false,
      failed: false,
      newTask: true,
    };
    
    // Update userData immutably
    setUserData(userData => {
      return userData.map(user => {
        if (user.username === assignTo) {
          return {
            ...user,
            tasks: [...user.tasks, newTask], // Add new task to tasks array
            taskNum: {
              ...user.taskNum,
              newTask: user.taskNum.newTask + 1 // Increment newTask counter
            }
          };
        }
        return user; // Return unchanged user if username doesn't match
      });
    });

    // Reset form fields
    setAssignTo("");
    setCategory("");
    setDate("");
    setDescription("");
    setTitle("");
  };

  // Rest of your component..

  return (
    <div className="mb-6 w-full bg-gray-700 p-6 rounded-lg">
      <form
        onSubmit={(e) => handleSubmit(e)}
        className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* LEFT COLUMN - Input Fields */}
            <div className="space-y-4">
              {/* Task Title */}
              <div>
                <label className="block text-sm font-medium mb-1">Task Title</label>
                <input 
                  value={taskTitle}
                  onChange={(e) => setTitle(e.target.value)}
                  type="text"
                  placeholder="Make a UI design"
                  className="px-4 py-2 rounded w-full  placeholder:text-gray-600 bg-gray-800 border border-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>

              {/* Date */}
              <div>
                <label className="block text-sm font-medium mb-1">Date</label>
                <input
                  value={taskDate}
                  onChange={(e) => setDate(e.target.value)}
                  type="date"
                  className="px-4 py-2 rounded w-full  bg-gray-800 border border-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>

              {/* Assign to */}
              <div>
                <label className="block text-sm font-medium mb-1">Assign to</label>
                <input
                  value={assignTo}
                  onChange={(e) => setAssignTo(e.target.value)}
                  type="text"
                  placeholder="employee name"
                  className="px-4 py-2 rounded w-full placeholder:text-gray-600 bg-gray-800 border border-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>

              {/* Category */}
              <div>
                <label className="block text-sm font-medium mb-1">Category</label>
                <input
                  value={category}
                  onChange={(e) => setCategory(e.target.value)}
                  type="text"
                  placeholder="design, dev, etc"
                  className="px-4 py-2 rounded w-full  placeholder:text-gray-600 bg-gray-800 border border-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>
            </div>

            {/* RIGHT COLUMN - Description + Button */}
            <div className="space-y-4">
              {/* Description */}
              <div>
                <label className="block text-sm font-medium mb-1">Description</label>
                <textarea
                  value={taskDescription}
                  onChange={(e) => setDescription(e.target.value)}
                  placeholder="Task Description"
                  rows="6"
                  className="px-4 py-2 rounded w-full  placeholder:text-gray-600 bg-gray-800 border border-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>

              {/* Create Task Button */}
              <button
                type="submit"
                className="px-4 py-2 rounded bg-green-600 hover:bg-green-700 focus:outline-none focus:ring-2 focus:ring-green-500 w-full"
              >
                Create Task
              </button>
            </div>
          </form>
        </div>
    );
};
export default AddTask;