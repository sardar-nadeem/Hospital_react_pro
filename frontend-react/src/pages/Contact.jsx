import React, {  useState } from 'react'
import axios from 'axios'


function Contact() {
    const [name ,setName]=useState();
    const [email ,setEmail]=useState();
    const [Message,setMessage]=useState();
    const [subject,setSubject]=useState();
    const [ste,setSte] =useState();
   

    const handleSubmit =async(e)=>{
        e.preventDefault();
        try {
            setSte("sending...")
             await axios.post("http://localhost:4000/contactMail",{
                name:name,
                email:email,
                message:Message,
                subject:subject
            })
            alert("message send it .... email....")
        } catch (error) {
            console.log(error)
            
        }       
    }
  return (
    <>
    <div class="container-fluid pt-5">
        <div class="container">
            <div class="text-center mx-auto mb-5" style={{maxWidth: "500px"}}>
                <h5 class="d-inline-block text-primary text-uppercase border-bottom border-5">Any Questions?</h5>
                <h1 class="display-4">Please Feel Free To Contact Us</h1>
            </div>
            <div class="row g-5 mb-5">
                <div class="col-lg-4">
                    <div class="bg-light rounded d-flex flex-column align-items-center justify-content-center text-center" style={{height: "200px"}}>
                        <div class="d-flex align-items-center justify-content-center bg-primary rounded-circle mb-4" style={{width: "100px" ,height: "70px", transform: "rotate(-15deg)"}}>
                            <i class="fa fa-2x fa-location-arrow text-white" style={{transform: "rotate(15deg)"}}></i>
                        </div>
                        <h6 class="mb-0">15 Street, khairKhana, kabul  , Afghanistan</h6>
                    </div>
                </div>
                <div class="col-lg-4">
                    <div class="bg-light rounded d-flex flex-column align-items-center justify-content-center text-center" style={{height: "200px"}}>
                        <div class="d-flex align-items-center justify-content-center bg-primary rounded-circle mb-4" style={{width: "100px" ,height: "70px", transform: "rotate(-15deg)"}}>
                            <i class="fa fa-2x fa-phone text-white" style={{transform: "rotate(15deg)"}}></i>
                        </div>
                        <h6 class="mb-0">+93-790-584-243</h6>
                    </div>
                </div>
                <div class="col-lg-4">
                    <div class="bg-light rounded d-flex flex-column align-items-center justify-content-center text-center" style={{height: "200px"}}>
                        <div class="d-flex align-items-center justify-content-center bg-primary rounded-circle mb-4" style={{width: "100px" ,height: "70px", transform: "rotate(-15deg)"}}>
                            <i class="fa fa-2x fa-envelope-open text-white" style={{transform: "rotate(15deg)"}}></i>
                        </div>
                        <h6 class="mb-0">sardar1wadan@gmail.com</h6>
                    </div>
                </div>
            </div>
            <div class="row">
                <div class="col-12" style={{height: "500px"}}>
                    <div class="position-relative h-100">
                        <iframe title='idk' class="position-relative w-100 h-100"
                            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3001156.4288297426!2d-78.01371936852176!3d42.72876761954724!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x4ccc4bf0f123a5a9%3A0xddcfc6c1de189567!2sNew%20York%2C%20USA!5e0!3m2!1sen!2sbd!4v1603794290143!5m2!1sen!2sbd"
                            frameborder="0" style={{border:"0"}} allowfullscreen="" aria-hidden="false"
                            tabindex="0"></iframe>
                    </div>
                </div>
            </div>
            <div class="row justify-content-center position-relative" style={{marginTop: "-200px", zIndex: "1"}}>
                <div class="col-lg-8">
                    <div class="bg-white rounded p-5 m-5 mb-0">
                        <form >
                            <div class="row g-3">
                                <div class="col-12 col-sm-6">
                                    <input type="text" class="form-control bg-light border-0" onChange={(e)=>setName(e.target.value)} placeholder="Your Name" style={{height: "55px"}}/>
                                </div>
                                <div class="col-12 col-sm-6">
                                    <input type="email" class="form-control bg-light border-0" onChange={(e)=>setEmail(e.target.value)} placeholder="Your Email" style={{height: "55px"}}/>
                                </div>
                                <div class="col-12">
                                    <input type="text" class="form-control bg-light border-0" onChange={(e)=>setSubject(e.target.value)} placeholder="Subject" style={{height: "55px"}}/>
                                </div>
                                <div class="col-12">
                                    <textarea class="form-control bg-light border-0" rows="5" onChange={(e)=>setMessage(e.target.value)} placeholder="Message"></textarea>
                                </div>
                                <div class="col-12">
                                    <button class="btn btn-primary w-100 py-3" type="submit"  required onClick={handleSubmit}>{ste}Send Message</button>
                                </div>
                            </div>
                        </form>
                    </div>
                </div>
            </div>
        </div>
    </div>


    </>

  )
}

export default Contact