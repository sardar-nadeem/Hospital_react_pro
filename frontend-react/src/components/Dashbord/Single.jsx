import React, { useContext } from 'react'
import axios from 'axios'
import { useState , } from 'react'
import {  useLocation ,useNavigate,Link } from 'react-router-dom'
import { AuthContext } from '../context/AuthContext'

import Navbar from '../Navbar'
import Footer from '../footer/Footer'





function Single() {
    const navigate = useNavigate()
    const [post , setpost] =useState([])
    const {currentUser}=useContext(AuthContext)

    const location = useLocation()

    const postID = location.pathname.split('/')[2]
    const fetchPost = async()=>{
        try {
            const res = await axios.get(`http://localhost:4000/serv/${postID}`)
            setpost(res.data)   
        } catch (error) {
            console.log(error)
            
        }

    }
    fetchPost()
// },[postID])
    // console.log(post)

    // =========== delete function =======
    const handleDelete = async()=>{
        const postID = location.pathname.split('/')[2]
        try {
            await axios.delete(`http://localhost:4000/serv/${postID}`)
            alert("post Deleted")
            navigate('/')
        } catch (error) {
            console.log(error)
        }
    }

  return (<> <Navbar/>
   <div className='single'>
  

   <div className="row">
    <div className="col-4">
        <img src={'../.././upload/'+post.icon} className="img" id='img'  alt='img'/>
    </div>
    <div className="col-4" id='text'>
        <h1>{post.title}</h1>
        <h3>{post.description}</h3>
        {currentUser? 
        <>
              <Link to={"/edit/"+postID} state={post}>  <button className='btn' herf='edit'  style={{ background :"skyblue"}}>__edit__</button></Link>

<button className='btn'   style={{ background :"brown", margin:"10px"}} onClick={handleDelete} >__delete__</button>
        </>

        :'' }
    </div>
   </div>

   </div>
   <Footer/>
   </>
  )
}

export default Single