import axios from 'axios'
import React from 'react'
import { useState } from "react"
import { Link } from 'react-router-dom'

function SarvicesStart() {
    const [ post,setPost ]= useState([])
     
    // ------show user----------

   
    const ShowPost = async()=>{
        try{
           const res = await axios.get("http://localhost:4000/serv") 
            setPost(res.data)
        }catch(error){
            console.log(error)
        }
    }
    ShowPost()
    // console.log(post)
  return (
    <div class="container-fluid py-5">
        <div class="container">
            <div class="text-center mx-auto mb-5" style={{maxWidth: "500px"}}>
                <h5 class="d-inline-block text-primary text-uppercase border-bottom border-5">Services</h5>
                <h1 class="display-4">Excellent Medical Services</h1>
            </div>
            <div class="row g-5">
                {post.map((items)=>(
                <div class="col-lg-4 col-md-6">
                    <div class="service-item bg-light rounded d-flex flex-column align-items-center justify-content-center text-center">
                        <div class=" mb-4" >
                            <img src={"../.././upload/"+items.icon} alt='img' style={{width:"100px",borderRadius:"20px"}}/>
                        </div>
                        <h4 class="mb-3">{items.title}</h4>
                        <p class="m-0">{items.description}</p>
                         
                        <Link class="btn btn-lg btn-primary rounded-pill" to={"/single/"+items.id}>
                            <i class="bi bi-arrow-right"></i>
                        </Link>
                        
                    </div>
                </div>
                ))}
                
            </div>
        </div>
    </div>
  )
}

export default SarvicesStart