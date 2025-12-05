import React,{useState,useContext} from 'react'
import TextField from '@mui/material/TextField'
import Dashbord from '../Dashbord'
import axios from 'axios'
import { AuthContext } from '../../context/AuthContext'
import { useLocation, useNavigate } from 'react-router-dom'




function EditDoc() {
    const navigate = useNavigate()
    const state = useLocation().state;
    // const postId = state.pathname.split("/")[2]
    // console.log(postId)
    // const {cureentUser} =useContext(AuthContext)
    const [name , setName] =useState(state?.name || '')
    const [catagory , setCat] = useState(state?.catagory ||'')
    const [description , setDesc]= useState(state?.description || '')
    // console.log(state.id)
    
    // ======= upload img ==========
    const [file , setfile]=useState(null)
    const upload = async ()=>{
        try {
            const formData = new FormData();
            formData.append('file',file)
            const res = await axios.post(`http://localhost:4000/upload`,formData)
            navigate('/')
            return res.data
        } catch (error) {
            console.log(error)
        }
    }
    // ============ handle submit from =======
    const handleSubmit = async (e)=>{
        e.preventDefault();
        const imgUrl = await upload();
        try {
            state ? await axios.patch(`http://localhost:4000/docs/${state.id}`,{name, catagory,description,img:file? imgUrl:""}):
             await axios.post(`http://localhost:4000/docs/`,{name:name,catagory:catagory,description:description ,img:file? imgUrl:""})
            navigate('/')
        } catch (error) {
            console.log(error)
            
        }
    }
    // console.log(name)
    // console.log(catagory)
    // console.log(description)

  return (
    <div>
        <> <Dashbord/>
        
            <div className="container">
                <div className="row">
                    <div className="col-md-8">
                        
                <TextField
                  id=""
                  label="enter your name"
                  variant="outlined"
                  value={name}
                  onChange={(e)=>{setName(e.target.value)}}
                style={{width:"600px",margin:"40px",height:"70px"}}
                  
                />
                <TextField id=""   label="spashilist in"  variant="outlined" style={{width:"600px",marginLeft:"40px",height:"150px"}}
                  value={catagory}    onChange={(e)=>setCat(e.target.value)}   
                /> 
                         
       <TextField
         id=""
         label="description"
         value={description}
         onChange={(e)=>setDesc(e.target.value)}
        multiline
        rows={7} 
        style={{width:"600px",margin:"40px",marginTop:"0px"}}
        // variant="textarea"      
       />  
                    </div>
                    <div className="col-md-4">
                    <div> {file && <img className='tepImg2' src={URL.createObjectURL(file)} alt={file} style={{width:'200px',height:'200px'}} />}</div>
<input type="file" name="file" id="file" onChange={(e)=>{setfile(e.target.files[0])}} style={{margin:"40px",width:"200px",height:"200px" }}/>


 <button className='btn' onClick={handleSubmit} style={{marginLeft:"40px",width:"200px", background:"skyblue",text:"dark"}} >publish</button>
         
                    </div>
                </div>
               
       
                <br />   
      
            </div>
    
      

    
       
        </>
    </div>
  )
}

export default EditDoc