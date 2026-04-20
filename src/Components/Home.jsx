
import axios from 'axios'
import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'

const Home = () => {
    let navigate=useNavigate()
    let[details,setDetails]=useState(null)
    let fetchData=async()=>{
      let {data}=await axios.get("http://localhost:3000/employee")
      setDetails(data)
    }
    useEffect(()=>{
      fetchData()
    },[])

    let handleDelete=(id)=>{ 
      axios.delete(`http://localhost:3000/employee/${id}`)
      location.reload()
    
    }
      return (
    <section id="Home_Page">
       <nav>
        <h2>Employee Registration</h2>
        <button onClick={()=>navigate("/create-employee")}>CreateEmployee</button>
       </nav>
       <main>
        {details==null ? "Loading...": details.map((employee)=>{
          return <article key={employee.id}>

             <img src={employee.photo} alt={employee.name}  height="200" width="200"/>
            <h1>{employee.name}</h1>
            <p>{employee.email}</p>
            <p>+91-{employee.phone}</p>
            <p>{employee.dob}</p>
            <h2>{employee.designation}</h2>
           
            <button onClick={()=>navigate(`/view-employee/${employee.id}`)}>view</button>
            <button onClick={()=>navigate(`/update-employee/${employee.id}`)}>update</button>
            <button onClick={()=>handleDelete(employee.id)}>Delete</button>
          </article>
        })}
       </main>
    </section>
  )
}

export default Home