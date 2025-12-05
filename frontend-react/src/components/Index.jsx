
import React from 'react'
import '../Style.css'
import { Link, useNavigate } from 'react-router-dom';
import axios from 'axios';
import { useContext } from 'react';
import { AuthContext } from './context/AuthContext';


  




function Index() {
    const { logout } = useContext(AuthContext)
    const {currentUser}=useContext(AuthContext)
    const navigate=useNavigate()
    const handlesubmit = async (e)=>{
        e.preventDefault();
        logout()
        try {
            await axios.post("http://localhost:4000/auth/logout")
            // alert("user logout successfully")
            navigate('/register')

            
        } catch (error) {
            console.log(error)
            
        }

    }
  return ( 
<>
<div class="container-fluid py-2 border-bottom d-none d-lg-block" >
        <div class="container">
            <div class="row">
                <div class="col-md-6 text-center text-lg-start mb-2 mb-lg-0">
                    <div class="d-inline-flex align-items-center">
                        <a class="text-decoration-none text-body pe-3" href=""><i class="bi bi-telephone me-2"></i>+012 345 6789</a>
                        <span class="text-body">|</span>
                        
                        <a class="text-decoration-none text-body px-3" href=""><i class="bi bi-envelope me-2"></i>info@example.com</a>
                    </div>
                </div>
                <div class="col-md-4 text-center text-lg-end" >
                    <div class="d-inline-flex align-items-end">
                        <a class="text-body px-2" href="">
                            <i class="fab fa-facebook-f"></i>
                        </a>
                        <a class="text-body px-2" href="">
                            <i class="fab fa-twitter"></i>
                        </a>
                        <a class="text-body px-2" href="">
                            <i class="fab fa-linkedin-in"></i>
                        </a>
                        <a class="text-body px-2" href="">
                            <i class="fab fa-instagram"></i>
                        </a>
                        <a class="text-body ps-2" href="">
                            <i class="fab fa-youtube"></i>  
                        </a>
                    </div>
                     {currentUser?
                    <button onClick={ handlesubmit } className='btn'  >Logout</button>
                     :
                   <Link to="/register">
                     <button className='btn'  >Login</button>
                   </Link>
                     
                     }

                </div>
    <br />
            </div>
        </div>
    </div>
</>




    
  )
}

export default Index

