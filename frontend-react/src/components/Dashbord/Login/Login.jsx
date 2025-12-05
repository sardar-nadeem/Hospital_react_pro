import React from 'react'
import './Login.css'
import axios from 'axios'
import { useState , useContext  } from 'react'
import { Link , useNavigate  } from 'react-router-dom'
import { AuthContext } from '../../context/AuthContext'

function Login() {
    const navigate = useNavigate()
    const [inputs , setInputs] = useState({name:"", password:""})
    const {login} = useContext(AuthContext)

    const handleChange = (e)=>{
        setInputs((prev)=>({...prev,[e.target.name]: e.target.value}))
    }
    console.log(inputs)
        // ======================login.jsx===============
        const handle = async (e)=>{
            e.preventDefault();
            try {
                await login(inputs)
                await axios.post("http://localhost:4000/auth/login",inputs)
                // console.log(inputs)
                alert("welcome "+ inputs.name)
                navigate('/')
                
            } catch (error) {
                alert(error)
                
            }
        
        
    }
    return (
        <div id='style' > 
    <div id='dashbord' class="container-fluid justify-content-center  pt-5 ">
    <center>   <h1>Login</h1> </center>
        <div class="mb-3">
          <label for="" class="form-label">Name</label>
          <input type="text" name="name" id="" class="form-control " onChange={handleChange} placeholder="enter your Name" required/>
        </div>

        <div class="mb-3">
          <label for="" class="form-label">password</label>
          <input type="password" name="password" id="" class="form-control"  onChange={handleChange} placeholder="enter your password" required/>
        </div>

        <center><button id='btn'  className='form-control' onClick={handle} >submit</button> </center> 

       <div style={{display:"flex",gap:"10px",color:"black"}} > Register first 
       <Link className='link' to='/register'>Register</Link>
         </div>

    </div>
</div>
    
  )
}

export default Login