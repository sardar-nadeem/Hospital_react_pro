import React,{ useState} from 'react'
import Dashbord from './Dashbord'
import axios from 'axios'
import { useLocation } from 'react-router-dom'
import TextField from '@mui/material/TextField'


// import { Context } from 'react'
// import Context from '@mui/base/TabsUnstyled/TabsContext'
function User() {
    const location =useLocation();
    const [users ,setuser]=useState([])
    const [name,setName]=useState("")
    const [email,setEmail]=useState("")
    const [password ,setPassword]=useState("")
    const [password2 ,setPassword2]=useState("")
    const [role,setRole]=useState();
    // const {user} = useContext(Context)
    const [post ,setpost]=useState("")
    const path = location.pathname.split('/')[2]
    // ==========delete user ================

   
    // ==============insert user ==========
    const handleSubmit = async ()=>{
    if(password===password2){
          const newpost ={
              name,
              email,
              password,
              role,
          }
          try {
              const res = await axios.post(`http://localhost:4000/auth`,newpost)
              alert("user created successfuly...")
              // window.location.replace("/post/"+res.data._id)
              
          } catch (error) {
              console.log(error)
          }
  
          
        }
        else{
          alert("please type same password....")
        }
      }



// ========== show post ===========
    const showUser =async ()=>{
        try {
            const res = await axios.get(`http://localhost:4000/auth`)
            setuser(res.data)
        } catch (error) {
            console.log(error)
            
        }
    }
    showUser();

    // console.log(role)
    // ======================update user ===============
    const [upd,setupd] = useState(true)
    const [ us,setUs ] = useState()
    const handleUpdate = async(userId)=>{
      setUs(userId)
      setupd(false)
      // alert(userId)
    }
    const update = async()=>{
      try {
        await axios.patch(`http://localhost:4000/auth/${us}`,{name,email,password,role})
        alert("user Updated Successfuly")
      setupd(false)

    } catch (error) {
        console.log(error)
        
    }
    }
  return (
    <><Dashbord/>
    {upd?
     <form action="" onSubmit={handleSubmit} >
     <div className="container p-4"   >
        <TextField
          id="user"
          label="name"
          variant="standard"
        //   value={}
          onChange={(e)=>setName(e.target.value)}
          
        />
           <TextField
          id="user"
          label="Email"
          variant="standard"
        //   value={}
          onChange={(e)=>setEmail(e.target.value)}
          
        />
           <TextField
          id="user"
          label="password"
          variant="standard"
        //   value={}
        onChange={(e)=>setPassword(e.target.value)}
          
        />
           <TextField
          id="user"
          label="passowrd"
          variant="standard"
        //   value={}
        onChange={(e)=>setPassword2(e.target.value)}

          
        />
        <br />
        
        <select
          labelId="demo-simple-select-standard-label"
          id="demo-simple-select-standard"
          // value={role}
          class="form-control w-25"
          onChange={(e)=>setRole(e.target.value)}
          // label="type"
        >
          <option value="user">Type user</option>
          <option value="Admin">Admin</option>
          <option value="User">User</option>
        </select>

      
      <button className='btn primary' type="submit">publish</button>

     </div>
     </form>
     :
     <form action=""  >
      <h1>User Id : {us}</h1>
     <div className="container p-4"   >
        <TextField
          id="user"
          label="update name"
          variant="standard"
        //   value={}
          onChange={(e)=>setName(e.target.value)}
          
        />
           <TextField
          id="user"
          label="update Email"
          variant="standard"
        //   value={}
          onChange={(e)=>setEmail(e.target.value)}
          
        />
           <TextField
          id="user"
          label="update password"
          variant="standard"
        //   value={}
        onChange={(e)=>setPassword(e.target.value)}
          
        />
           <TextField
          id="user"
          label="try update passowrd"
          variant="standard"
        //   value={}
        onChange={(e)=>setPassword2(e.target.value)}

          
        />
        <br />
        
        <select
          labelId="demo-simple-select-standard-label"
          id="demo-simple-select-standard"
          // value={role}
          class="form-control w-25"
          onChange={(e)=>setRole(e.target.value)}
          // label="type"
        >
          <option value="user">Type user</option>
          <option value="Admin">Admin</option>
          <option value="User">User</option>
        </select>

      
      <button className='btn btn-primary' type="submit" onClick={update}>Update</button>

     </div>
     </form>
    }
    
    <div className="container">
        <div className="container-fluid">
            <div class="table-responsive">
                <table class="table table-striped-columns
                table-hover	
                table-borderless
                table-primary
                align-middle">
                    <thead class="table-light">
                        <caption>Users</caption>
                        <tr>
                            <th>#ID</th>
                            <th>Name</th>
                            <th>Email</th>
                            <th>type</th>
                            <th>Action</th>
                        </tr>
                        </thead>
                        {users.map((item)=>(
                             <tbody class="table-group-divider">
                             <tr class="table-primary" >
                                 <td scope="row">{item.user_id}</td>
                                 <td>{item.name}</td>
                                 <td>{item.email}</td>
                                 <td>{item.role}</td>
                                 <td>
                                    <button className='btn' onClick={()=>handleUpdate(item.user_id)} style={{background:"skyblue"}} >edit</button>
                                    <button className='btn' onClick={async()=>{
                                   try {
                                       await axios.delete(`http://localhost:4000/auth/${item.user_id}`)
                                       alert("User Deleted....")
                                   } catch (error) {
                                 console.log(error) }
                                  }} style={{background:"brown",}} >delete</button>
                               </td>   
                             </tr>
                          
                         </tbody>
                        ))}
                       
                        <tfoot>
                            
                        </tfoot>
                </table>
            </div>
            
        </div>
    </div>
    </>

  )
}

export default User