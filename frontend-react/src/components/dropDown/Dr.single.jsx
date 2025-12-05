import React,{useState,useContext,useEffect} from 'react'
import axios from 'axios'
import { useLocation,Link, useNavigate } from 'react-router-dom'
import { AuthContext } from '../context/AuthContext'
import Navbar from '../Navbar'
import Footer from '../footer/Footer'


function Drsingle() {
    const [post , setPost ]=useState([])
    const location = useLocation();
    const Navigate = useNavigate();
    const postID = location.pathname.split('/')[2]
    // console.log(postID)
    const {currentUser} = useContext(AuthContext)


   useEffect(()=>{
    const showpost = async ()=>{
        try {
            const res = await axios.get(`http://localhost:4000/docs/${postID}`)
            setPost(res.data)
        } catch (error) {
            console.log(error) 
        }
    }
       showpost()
   },[postID])
  return ( <>
    <Navbar/>
        <div class="team-item" id='team'>
        <div class="row g-0 bg-light rounded overflow-hidden">
            <div class="col-12 col-sm-5 h-100">
                <img id="image" class="img-fluid h-100" src={"../.././upload/"+post.img} alt='this is img' style={{objectFit: "cover"}}/>
            </div>
            <div class="col-12 col-sm-7 h-100 d-flex flex-column">
                <div class="mt-auto p-4">
                    <h3>{post.name}</h3>
                    <h6 class="fw-normal fst-italic text-primary mb-4">{post.catagory}</h6>
                    <p class="m-0">{post.description}</p>
                     {/* this is del uodate btn */}



                </div>
                     <div className="row">
                        <div className="col-md-4"></div>
                        <div className="col-md-4"></div>
                        {currentUser.role === 'Admin'? 
                        <div className="col-md-4">
                        
                        <Link to={"/editdoc/"+postID}  state={post} >
                        <button className='btn' style={{background:"skyblue "}} >edit</button> </Link>
                        <button className='btn' onClick={async()=>{
                              try {
                                  await axios.delete(`http://localhost:4000/docs/${postID}`)
                                  alert("post deleted successfully")
                                  Navigate('/')
                              } catch (error) { console.log(error)} }
                      } style={{background:"brown"}} >delete</button>
                        </div>
                        : ""}
                     </div>
                <div class="d-flex mt-auto border-top p-4">
                    <a class="btn btn-lg btn-primary btn-lg-square rounded-circle me-3" href="twitter"><i class="fab fa-twitter"></i></a>
                    <a class="btn btn-lg btn-primary btn-lg-square rounded-circle me-3" href="facebook"><i class="fab fa-facebook-f"></i></a>
                    <a class="btn btn-lg btn-primary btn-lg-square rounded-circle" href="linkdin"><i class="fab fa-linkedin-in"></i></a>
                </div>
            </div>
        </div>
    </div>
    {/* ))} */}
    <Footer/>
    </>
  )
}

export default Drsingle