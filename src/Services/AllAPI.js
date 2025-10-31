import commonAPI from "./CommonAPI";


const serverURL = "http://localhost:3000/api";

// Add employee
export const addemployeeAPI=async(reqBody)=>{
    return await commonAPI('POST',`${serverURL}/employee/register`,reqBody)
}

// Get All employee
export const getAllemployeeAPI=async()=>{
    return await commonAPI('GET',`${serverURL}/employee/getall`)
}

// Update employee Details
export const updateemployeeAPI=async(pid,reqBody)=>{
    return await commonAPI('PUT',`${serverURL}/employee/editemployee/${pid}`,reqBody)
}

// Delete employee
export const deleteemployeeAPI = async(pid)=>{
    return await commonAPI('DELETE',`${serverURL}/employee/deleteemployee/${pid}`)
}