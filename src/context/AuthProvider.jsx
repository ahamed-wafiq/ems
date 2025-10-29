import React, { createContext , useEffect, useState} from "react";
import { getFromLocalStorage, saveToLocalStorage } from "../utils/localStorage.jsx";
export const AuthContext = createContext();
 const AuthProvider = ({ children })=>{

    const [userData, setUserData] = useState();
    useEffect(() => {
        saveToLocalStorage()
        const {employees} = getFromLocalStorage();
        setUserData(employees)
    }, []);
    return(
        <AuthContext.Provider value={[userData,setUserData]}>
            <div>{children}</div>
        </AuthContext.Provider>
    );
 };
export default AuthProvider;