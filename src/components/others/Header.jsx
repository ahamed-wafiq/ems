import React, { useState ,useEffect } from 'react';
const Header = (props) => {
    const [Username, setUsername] = useState('Ahamed');
    const handleLogout = () => {
        localStorage.removeItem("loggedInUser");
        props.ChangeUser('');

        
    };
   
    useEffect(() => {
    if (props.user && props.user.username) {
      setUsername(props.user.username);
    } else {
      setUsername("Ahamed");
    }
  }, [props.user]);

    return (
        <header className="fixed top-0 left-0 right-0  flex justify-between items-center bg-gray-800 p-4 shadow-md">
            <h1 className="text-2xl text-white">
                Hello <br /><span className="font-bold">{Username}</span>
            </h1>
            <button onClick={handleLogout} className="px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600">
                Logout  
            </button>
        </header>
    );
};

export default Header;