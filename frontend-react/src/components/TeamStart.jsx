import React, {useState} from 'react'
import axios from 'axios'
import { Link, useLocation } from 'react-router-dom'

import "react-responsive-carousel/lib/styles/carousel.min.css";  

function TeamStart() {
    const [post , setPost ]=useState([])
    const location = useLocation();
    const postID = location.pathname.split('/')[2]


    const showpost = async ()=>{
        try {
            const res = await axios.get(`http://localhost:4000/docs/?${postID}`)
            setPost(res.data)
        } catch (error) {
            console.log(error) 
        }
    }
    showpost()
    // console.log(post)
    




  return (

    <div class="container-fluid py-5">
    <div class="container">
        <div class="row g-5">
          {post.map((item)=>(
            <div class="col-lg-6 team-item">
                <div class="row g-0 bg-light rounded overflow-hidden">
                    <div class="col-12 col-sm-5 h-100">
                        <img class="img-fluid h-100" src={"../.././upload/"+item.img} alt='img' style={{objectFit: "cover"}}/>
                    </div>
                    <div class="col-12 col-sm-7 h-100 d-flex flex-column">
                        <div class="mt-auto p-4">
                        <Link to={'/drsingle/'+item.id} >
                           <h3>{item.name}</h3>
                            </Link>
                            <h6 class="fw-normal fst-italic text-primary mb-4">{item.catagory}</h6>
                            {/* <p class="m-0">Dolor lorem eos dolor duo eirmod sea. Dolor sit magna rebum clita rebum dolor</p>
                        </div> */}
                        <div class="d-flex mt-auto border-top p-4">
                            <a class="btn btn-lg btn-primary btn-lg-square rounded-circle me-3" href="/"><i class="fab fa-twitter"></i></a>
                            <a class="btn btn-lg btn-primary btn-lg-square rounded-circle me-3" href="/"><i class="fab fa-facebook-f"></i></a>
                            <a class="btn btn-lg btn-primary btn-lg-square rounded-circle" href="/"><i class="fab fa-linkedin-in"></i></a>
                        </div>
                    </div>
                </div>
           
            {/* <div class="col-12 text-center">
                <button class="btn btn-primary py-3 px-5">Load More</button>
            </div> */}
        </div>
    </div>
        ))}
</div>
        </div>
        </div>


    
  )
}

export default TeamStart