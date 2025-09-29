import React from "react";
import UserContext from "./UserContext";

const UserContextProvider = ({children}) => {

    const [user, setUser] = React.useState(null)
    // import useState ke place pe hum React.useState likh sakte hai

    return (
        <UserContext.Provider value={{user, setUser}}> 
        {/*  yaha humne value me ek object pass kiya user, setUser or v koi chiz hota to use v pass kar sakte hai */}
        {children}
        </UserContext.Provider>
    )
}

export default UserContextProvider;