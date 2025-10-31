import React, { useContext } from 'react'
import { useState } from 'react';
import Button from 'react-bootstrap/Button';
import Modal from 'react-bootstrap/Modal';
import { ToastContainer, toast } from 'react-toastify';
import { updateemployeeAPI } from '../Services/AllAPI';
import { editemployeeContext } from '../ContextAPI/ContextAPI';






function Edit({ pro }) {

    const [show, setShow] = useState(false);
    const handleClose = () => setShow(false);
    const handleShow = () => setShow(true);
    const [employeeData, setemployeeData] = useState({empId: pro.empId, name: pro.name, email: pro.email, position: pro.position, department: pro.department,salary: pro.salary })
    console.log(employeeData);

    const { setEditResponse } = useContext(editemployeeContext)

    const handleUpdate = async () => {
        const result = await updateemployeeAPI(employeeData.empId, employeeData)
        console.log(result);
        if (result.status == 200) {
            toast.success("employee Updated Succesfully")
            setEditResponse(result)
            handleClose()

        }
        else {

            toast.error("Unable to upload")

        }


    }



    return (
        <>
            <Button className='' variant="primary" onClick={handleShow}>
                Edit employee
            </Button>

            <Modal
                show={show}
                onHide={handleClose}
                backdrop="static"
                keyboard={false}
            >
                <Modal.Header closeButton>
                    <Modal.Title>Edit employee Details</Modal.Title>
                </Modal.Header>
                <Modal.Body>
                    <input value={employeeData.empId} onChange={(e) => setemployeeData({ ...employeeData, empId: e.target.value })} className='form-control mt-3' placeholder='empId' type="text" name="" id="" />
                    <input value={employeeData.name} onChange={(e) => setemployeeData({ ...employeeData, name: e.target.value })} className='form-control mt-3' placeholder='Name' type="text" name="" id="" />
                    <input value={employeeData.email} onChange={(e) => setemployeeData({ ...employeeData, email: e.target.value })} className='form-control mt-3' placeholder='Email' type="text" name="" id="" />
                    <input value={employeeData.position} onChange={(e) => setemployeeData({ ...employeeData, position: e.target.value })} className='form-control mt-3' placeholder='position' type="text" name="" id="" />
                    <input value={employeeData.department} onChange={(e) => setemployeeData({ ...employeeData, department: e.target.value })} className='form-control mt-3' placeholder='department' type="text" name="" id="" />
                    <input value={employeeData.salary} onChange={(e) => setemployeeData({ ...employeeData, salary: e.target.value })} className='form-control mt-3' placeholder='salary' type="text" name="" id="" />
               
                
                </Modal.Body>


                <Modal.Footer>
                    <Button variant="secondary" onClick={handleClose}>
                        Close
                    </Button>
                    <Button onClick={handleUpdate} variant="primary">Update</Button>
                </Modal.Footer>
            </Modal>
        </>
    )
}

export default Edit