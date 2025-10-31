import React, {  useContext, useEffect, useState } from 'react'
import Add from '../Components/Add'
import Edit from '../Components/Edit'
import { deleteemployeeAPI, getAllemployeeAPI } from '../Services/AllAPI';
import { toast, ToastContainer } from 'react-toastify';
import { addemployeeContext, editemployeeContext } from '../ContextAPI/ContextAPI';




function Home() {
     const [employeeDetails, setemployeeDetails] = useState([])
    console.log(employeeDetails);
    const [deleteResponse,setDeleteResponse]=useState()

    const {editResponse}=useContext(editemployeeContext)
    const {addResponse}=useContext(addemployeeContext)


    const getAllemployee = async () => {
        try {
            const result = await getAllemployeeAPI()
            console.log(result);
            if (result.status == 200) {
                setemployeeDetails(result.data)
            }
        }
        catch(err){
            console.log(err);
            
        }

    }

    const handleDelete=async(id)=>{
        const result=await deleteemployeeAPI(id)
        console.log(result);
        if(result.status==200){
            toast.success("Deleted Successfully")
            setDeleteResponse(result)


        }
        

    }

    useEffect(() => {
        getAllemployee()

    }, [editResponse,deleteResponse,addResponse])



    return (
        <>

            <div className='container'>
                <div className='text-center m-5'></div>
                <h1 className='text-center'>employee Details</h1>
                <table className='table'>

                    <thead>
                        <tr>
                            <th>empId</th>
                            <th>Name</th>
                            <th>Email</th>
                            <th>Position</th>
                            <th>Department</th>
                            <th>salary</th>
                            <th>Edit</th>
                            <th>Delete</th>

                        </tr>
                    </thead>
                    <tbody>
                        {
                            employeeDetails.map(pro => (
                                <tr>
                                    <td>{pro.empId}</td>
                                    <td>{pro.name}</td>
                                    <td>{pro.email}</td>
                                    
                                    <td>{pro.position}</td>
                                    <td>{pro.department}</td>
                                    <td>{pro.salary}</td>
                                    <td><Edit pro={pro}></Edit></td>
                                    <td><button onClick={()=>handleDelete(pro.empId)} className='btn btn-danger'>Delete</button></td>
                                </tr>
                            ))
                        }

                    </tbody>


                </table>



           <div className='text-center m-5'><Add /></div>
            </div>


        </>
    )
}

export default Home