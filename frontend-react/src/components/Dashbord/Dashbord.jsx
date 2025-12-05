import React from 'react'
import { useContext } from 'react'
import { AuthContext } from '../context/AuthContext'
import Login from './Login/Login'

function Dashbord() {
  const { currentUser } = useContext(AuthContext)

  return ( 
    

    <>
        {currentUser?.role ==='Admin'?

        <div>
            <nav class="navbar navbar-expand-sm navbar-light bg-light">
                  <div class="container-fluid " style={{marginLeft:"50px"}}>
                 <a href="/">  <h4> <b> HOME</b>  </h4> </a> 
                    <div class="collapse navbar-collapse" id="collapsibleNavId">
                        <ul class="navbar-nav me-auto mt-2 mt-lg-0">
                          
                            <li class="nav-item">
                                <a class="nav-link" href="user">user</a>
                            </li>

                            <li class="nav-item">
                                <a class="nav-link" href="/post">post</a>
                            </li>
                            <li class="nav-item">
                                <a class="nav-link" href="/postdoc">postDoc</a>
                            </li>
                            <li class="nav-item">
                                <a class="nav-link" href="blogPost">BlogPost</a>
                            </li>
                            <li class="nav-item">
                                <a class="nav-link" href="login">login</a>
                            </li>
                            <li class="nav-item">
                                <a class="nav-link" href="register">register</a>
                            </li>
                        </ul>
                    
                    </div>
              </div>
            </nav>
            
        </div>
        :
        <Login/>
         
        }
    </>  
  )
}

export default Dashbord