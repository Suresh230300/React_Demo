import axios from "axios";
import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";


const ViewEmployee = () => {
  let{id}=useParams()
let[Employee,SetEmployee]=useState(null)
let fetchData=async()=>{
let {data}=  await axios.get(`http://localhost:3000/employee/${id}`)
// console.log(data);
SetEmployee(data)
}
useEffect(()=>{
  fetchData()
},[])
  return (
    <div>
          {Employee == null ?"Loading":
          <article>
            <h1>{Employee.name}</h1>
            <p>{Employee.email}</p>
            <p>+91-{Employee.phone}</p>
            <p>{Employee.dob}</p>
            <h2>{Employee.designation}</h2>
            <img src={Employee.photo} alt={Employee.name}  height="200" width="200"/>
            
            </article>}
           </div>
  )
}

export default ViewEmployee