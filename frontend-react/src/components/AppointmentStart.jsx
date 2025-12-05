import React,{useState} from 'react'
import axios from 'axios'
const doctors =["sardar","Noori","Azizi"]

function AppointmentStart() {
    const [name , setName]=useState();
    const [email , setEmail]=useState();
    const [message , setMessage]=useState();
    const [doctor , setDoctor]=useState();
    const [Department ,setDepartment ]=useState();
    const [sattue , setSattue]=useState();
    // console.log(doctor)
    // console.log(name)
    const handleSubmit = async (e)=>{
        e.preventDefault();
        try {
            setSattue("sending....")
            let res = await axios.post("http://localhost:4000/contactMail",{
                doctor:doctor,
                name:name,
                email:email,
                message:message,
                Department:Department
            })
        } catch (error) {
            console.log(error)
            
        }
    }
    // console.log(doctor)
  return (
    <div class="container-fluid bg-primary my-5 py-5">
        <div class="container py-5">
            <div class="row gx-5">
                <div class="col-lg-6 mb-5 mb-lg-0">
                    <div class="mb-4">
                        <h5 class="d-inline-block text-white text-uppercase border-bottom border-5">Appointment</h5>
                        <h1 class="display-4">Make An Appointment For Your Family</h1>
                    </div>
                    <p class="text-white mb-5">Eirmod sed tempor lorem ut dolores. Aliquyam sit sadipscing kasd ipsum. Dolor ea et dolore et at sea ea at dolor, justo ipsum duo rebum sea invidunt voluptua. Eos vero eos vero ea et dolore eirmod et. Dolores diam duo invidunt lorem. Elitr ut dolores magna sit. Sea dolore sanctus sed et. Takimata takimata sanctus sed.</p>
                    <a class="btn btn-dark rounded-pill py-3 px-5 me-3" href="">Find Doctor</a>
                    <a class="btn btn-outline-dark rounded-pill py-3 px-5" href="">Read More</a>
                </div>
                <div class="col-lg-6">
                    <div class="bg-white text-center rounded p-5">
                        <h1 class="mb-4">Book An Appointment</h1>
                        <form onSubmit={handleSubmit} >
                            <div class="row g-3">
                                <div class="col-12 col-sm-6">
                                    <select class="form-select bg-light border-0"  onChange={(e)=>setDepartment(e.target.value)} style={{height: "55px"}}>
                                       ma
                                        <option selected>Choose Department</option>
                                        <option value="1">Department 1</option>
                                        <option value="2">Department 2</option>
                                        <option value="3">Department 3</option>
                                    </select>
                                </div>
                                <div class="col-12 col-sm-6">
                                    <select class="form-select bg-light border-0" onChange={ (e)=>setDoctor(e.target.value) } style={{height: "55px"}}>
                                        <option selected>Select Doctor</option>
                                        {doctors.map((item)=>(
                                            <option value={item}>{item}</option>

                                        ))}
                                    </select>
                                </div>
                                
                                <div class="col-12 col-sm-6">
                                    <input type="text" class="form-control bg-light border-0" name='name' onChange={(e)=>setName(e.target.value)} placeholder="Your Name" style={{height: "55px"}}/>
                                </div>
                                <div class="col-12 col-sm-6">
                                    <input type="email" class="form-control bg-light border-0" name='email' onChange={(e)=>setEmail(e.target.value)} placeholder="Your Email" style={{height: "55px"}}/>
                                </div>
                                <div class="col-12 col-sm-6">
                                    <div class="date" id="date" data-target-input="nearest">
                                        <input type="text"
                                            class="form-control bg-light border-0 datetimepicker-input"
                                            placeholder="Date" data-target="#date" name='message' onChange={(e)=>setMessage(e.target.value)} data-toggle="datetimepicker" style={{height: "55px"}} />
                                    </div>
                                </div>
                                <div class="col-12 col-sm-6">
                                    <div class="time" id="time" data-target-input="nearest">
                                        <input type="text"
                                            class="form-control bg-light border-0 datetimepicker-input"
                                            placeholder="Time" data-target="#time" data-toggle="datetimepicker" style={{height: "55px"}}/>
                                    </div>
                                </div>
                                <div class="col-12">
                                    <button class="btn btn-primary w-100 py-3" type="submit"  required > {sattue} Make An Appointment</button>
                                </div>
                            </div>
                        </form>
                    </div>
                </div>
            </div>
        </div>
    </div>
  )
}

export default AppointmentStart