// import React from 'react'
import './Register.css'
import React, {useState} from 'react'
import { Link , useNavigate } from 'react-router-dom'
import axios from 'axios'

function Register() {
  const [inputs, setInputs] = useState({
    name:"",
    email:"",
    password:""
  })

  const navigate = useNavigate()

const handleChange = (e)=>{
  setInputs((prev)=>({...prev,[e.target.name]: e.target.value }))
}

const handleSubmit = async (e)=>{
  e.preventDefault()
  try{
   await axios.post("http://localhost:4000/auth/register",inputs)
   console.log({success:"User Registerd Successfully"});
   alert("welcome: "+ inputs.name)
   navigate('/login')
  }catch(error){
    console.log({error:"user Alredy Exist!"})

  }

}




 console.log(inputs)
  return (
    <div id='style' >
                    <div id='dashbord' class="container-fluid justify-content-center  pt-5 ">
                      <center> <h1>register</h1> </center>
                        <div class="mb-3">
                          <label for="" class="form-label">Name</label>
                          <input type="text" name="name" id="name" class="form-control " onChange={ handleChange} placeholder="enter your Name" required/>
                        </div>

                        <div class="mb-3">
                          <label for="" class="form-label">Email</label>
                          <input type="email" name="email" id="" class="form-control" onChange={ handleChange} placeholder="enter your email" />
                        </div>

                        <div class="mb-3">
                          <label for="" class="form-label">password</label>
                          <input type="password" name="password" id="" class="form-control" onChange={ handleChange} placeholder="enter your password" />
                        </div>

                        {/* <div class="mb-3">
                            <label for="" class="form-label">gender</label>
                            <select class="form-select form-select-lg" name="" id="">
                                <option value="">Male</option>
                                <option value="">Female</option>
                                <option value=""> Don't want to share </option>
                            </select>
                        </div>  */}
                        <center> <button onClick={ handleSubmit } id='btn' className='form-control' >Submit</button>   </center>              
                        <div style={{display:"flex",gap:'10px'}}> <h6>Already have an account</h6>
                        <Link className='link' to='/login' style={{color:"black"}}>login...</Link>

                        </div>
                    </div>
    </div>
  )
}

export default Register