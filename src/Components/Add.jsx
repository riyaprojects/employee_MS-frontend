import React from 'react'
import Button from 'react-bootstrap/Button';
import { useState } from 'react';
import Modal from 'react-bootstrap/Modal';




import { ToastContainer, toast } from 'react-toastify';
import { addemployeeAPI } from '../Services/AllAPI';
import { addemployeeContext } from '../ContextAPI/ContextAPI';





function Add() {
    const [show, setShow] = useState(false);
    
    const [employeeData, setemployeeData] = useState({ empId: "", name: "", email: "", position: "" ,department:"",salary:""})
    console.log(employeeData);

    const handleUpload = async () => {
  try {
    const result = await addemployeeAPI(employeeData);
    console.log(result);

    if (result.status === 200) {
      handleClose();
      toast.success("Employee Added Successfully");
    
    } else {
     
      toast.error(result?.response?.data || "Something went wrong!");
    }
  } catch (err) {
    console.error("Upload failed:", err);
    toast.error("Server connection failed!");
  }
};



  const handleClose = () => setShow(false);
  const handleShow = () => setShow(true);

  return (
    <>
      <Button variant="primary" onClick={handleShow}>
       Add Employee
      </Button>

      <Modal show={show} onHide={handleClose}>
        <Modal.Header closeButton>
          <Modal.Title>Employee Details</Modal.Title>
        </Modal.Header>
        <Modal.Body>
        <input onChange={(e) => setemployeeData({ ...employeeData, empId: e.target.value })} className='form-control mt-3' placeholder='empId' type="text" name="" id="" />
         <input onChange={(e) => setemployeeData({ ...employeeData, name: e.target.value })} className='form-control mt-3' placeholder='Name' type="text" name="" id="" />
       <input onChange={(e) => setemployeeData({ ...employeeData, email: e.target.value })} className='form-control mt-3' placeholder='Email' type="text" name="" id="" />
        <input onChange={(e) => setemployeeData({ ...employeeData, position: e.target.value })} className='form-control mt-3' placeholder='position' type="text" name="" id="" />
            <input onChange={(e) => setemployeeData({ ...employeeData, department: e.target.value })} className='form-control mt-3' placeholder='department' type="text" name="" id="" />
             <input onChange={(e) => setemployeeData({ ...employeeData, salary: e.target.value })} className='form-control mt-3' placeholder='salary' type="text" name="" id="" />
                 
        </Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={handleClose}>
            Close
          </Button>
          <Button variant="primary" onClick={handleUpload}>
            Upload
          </Button>
        </Modal.Footer>
      </Modal>
    </>
  );
}

export default Add