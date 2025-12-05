import React, { useContext } from 'react'
import { AuthContext } from './context/AuthContext'
import { Link,useLocation } from 'react-router-dom'
import { useState } from 'react';
// import {  } from 'react-router-dom'
  

function Navbar() {
    const {currentUser}=useContext(AuthContext)
    const location = useLocation();
    // console.log(currentUser.role)
    // const [ show,setShow ] = useState(false)
    // if(currentUser.role){
    //     setShow(true)
    // }
    // // var show = currentUser.role
    // else{setShow(false)}
  return (
    // <!-- Navbar Start -->
    <div class="container-fluid sticky-top bg-white shadow-sm" >
        <div class="container">
            <nav class="navbar navbar-expand-lg bg-white navbar-light py-3 py-lg-0">
                <a href="/" class="navbar-brand">
                    <h1 class="m-0 text-uppercase text-primary"><i class="fa fa-clinic-medical me-2"></i>Medinova</h1>
                </a>
                <button class="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarCollapse">
                    <span class="navbar-toggler-icon"></span> 
                </button>
                <div class="collapse navbar-collapse justify-content-end"  id="navbarCollapse">
                    <div class="navbar-nav ms-auto py-0 ">
                        <Link to="/" class={location.pathname  === '/'? "nav-item nav-link active" :'nav-item nav-link ' }>Home</Link>
                        <Link to="/about" class={location.pathname === '/about' ? "nav-item nav-link active" : "nav-item nav-link" }  >About</Link>
                        <Link to="/service" class={location.pathname === '/service'? "nav-item nav-link active" : "nav-item nav-link"}>Service</Link>
                        {currentUser? 
                        <Link to="/dash " class={location.pathname === '/dash' ? "nav-item nav-link active" : "nav-item nav-link"}>Dashbord</Link>
                        : ''}
                        <div class="nav-item  dropdown">
                            <Link to="#" class="nav-link dropdown-toggle"  data-bs-toggle="dropdown">Pages</Link>
                            <div class="dropdown-menu m-0">
                                <Link to="BlogGrid" class="dropdown-item">BlogGrid</Link>
                                <Link to="detail/:id" class="dropdown-item">Blog Detail</Link>
                                <Link to="team" class="dropdown-item">The Team</Link>
                                <Link to="appointment" class="dropdown-item">Appointment</Link>
                                <Link to="search" class="dropdown-item">Search</Link>
                            
                            
                            </div>
                        </div>
                        <Link to="contact" class={location.pathname ===  '/contact'? "nav-item nav-link active" : "nav-item nav-link"}>Contact</Link>
                    </div>
                </div>
            </nav>
        </div>
    </div>
    // <!-- Navbar End -->


  )
}

export default Navbar