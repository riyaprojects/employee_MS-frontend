import React, { createContext, useState } from 'react'


export const editemployeeContext = createContext()
export const addemployeeContext = createContext()

function ContextAPI({ children }) {

    const [editResponse, setEditResponse] = useState({})
    const [addResponse,setAddResponse]=useState({})

    return (
        <>

        <addemployeeContext.Provider value={{addResponse,setAddResponse}}>
            <editemployeeContext.Provider value={{editResponse,setEditResponse}}>
                {children}
            </editemployeeContext.Provider>
    
        </addemployeeContext.Provider>



        </>
    )
}

export default ContextAPI

