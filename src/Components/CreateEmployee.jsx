

 import axios from "axios"
import { useFormik} from "formik"
import { useNavigate } from "react-router-dom"
  import { ToastContainer, toast } from 'react-toastify';

const CreateEmployee = () => {
  let navigate= useNavigate()
  let formik = useFormik({
    initialValues: {

      name: "",
      email: "",
      phone: "",
      dob: "",
      designation: "",
      photo: ""

    },
    onSubmit: (details,{resetForm}) => {
      axios.post("http://localhost:3000/employee",details)
      resetForm()
      toast.success("Employee Created Successfully!")
     setTimeout(()=>{
      navigate("/") 
      },4000)
      //  console.log(details);
    }
  })
  // console.log(formik)
  let { name, email, phone, dob, designation } = formik.values
  let { handleChange, handleSubmit } = formik

  let handleImageChange = (e) => {
    let file = e.target.files[0]
    if (file) {
      let reader = new FileReader()
      reader.onload = () => {
        formik.setFieldValue("photo", reader.result)
      }
      reader.readAsDataURL(file)
    }
  }

  return (
    // <div>CreateEmployee</div>
    <>
      <form  className="container" onSubmit={handleSubmit}>
        <br /><br />
       <div className="form-groups">
         <label htmlFor="name" className="form-label">Name : </label>
        <input className="form-input" type="text" name="name" id="name" placeholder="Enter your name" value={name} onChange={handleChange} />
       </div>
        <br /><br />

        <div  className="form-groups">
        <label htmlFor="email" className="form-label">Email : </label>
        <input   className="form-input" type="email" name="email" id="email" placeholder="Enter your email" value={email} onChange={handleChange} />
        </div>
        <br /><br />

        <div  className="form-groups">
        <label htmlFor="phone" className="form-label">Mobile number : </label>
        <input   className="form-input" type="tel" name="phone" id="phone" placeholder="Enter your mobile no." value={phone} onChange={handleChange} />
        </div>
        <br /><br />

         <div  className="form-groups">
        <label htmlFor="dob" className="form-label">Date of Birth : </label>
        <input   className="form-input" type="date" name="dob" id="dob" value={dob} onChange={handleChange} />
         </div>
        <br /><br />

        <div  className="form-groups">
        <label htmlFor="designation" className="form-label">Designation : </label>
        <input   className="form-input" type="text" name="designation" id="designation" placeholder="Enter your designation" value={designation} onChange={handleChange} />
        </div>
        <br /><br />

        <div  className="form-groups">
        <label htmlFor="photo" className="form-label">Photo : </label>
        <input   className="form-file" type="file" name="photo" id="photo" onChange={handleImageChange} />
        </div>
        <br /><br />

        <input   className ="submit-btn" type="submit" value="Create Employee"/>
      </form>
      <ToastContainer />
      <br />
      <button  className="home-btn" onClick={() => nagivate("/")}>Go to home page</button>
    </>
  )
}

export default CreateEmployee
