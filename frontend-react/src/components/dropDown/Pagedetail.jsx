import React ,{useState , useContext} from 'react'
import axios from 'axios'
import {  useLocation, useNavigate, Link } from 'react-router-dom'
import { AuthContext } from '../context/AuthContext';

function Pagedetail() {
    const navigate = useNavigate();
    // show user =========
    const {currentUser} = useContext(AuthContext)
    const [post ,setPost ]=useState([])
    // to comment section ============
    const [name , setName]=useState();
    const [email, setEmail ]=useState();
    const [message,setMessage ]=useState();
    const [website,setWebsite]=useState();
    const [statte,setStatte]=useState();
    // email section ===========
    const handleSubmit =async(e)=>{
        e.preventDefault();
        try {
            setStatte("sending...")
            await axios.post("http://localhost:4000/contactMail",{
                name:name,
                email:email,
                message:message,
                website:website
            })
            alert("commesnt send to the website...")
        } catch (error) {
            console.log(error)
        }
    }

    // to get ppost id
    const location = useLocation()
    // console.log(location)
    const  postID = location.pathname.split('/')[2]
    // console.log(postID)
    const fetchPost = async ()=>{
        try {
            const res = await axios.get(`http://localhost:4000/posts/${postID}`)
            setPost(res.data)        
        } catch (error) {   
            console.log(error)
        }
    }
    fetchPost()

    const handleDelete = async()=>{
        // const Postid = location.pathname.split('/')[2]
        try {
            await axios.delete(`http://localhost:4000/posts/${postID}`)
            // alert("postdelted successfully")
            navigate('/')
        } catch (error) {
            console.log(error)
            
        }
        
        

    }
  return (
    <div class="container py-5">
    <div class="row g-5">
        <div class="col-lg-8">
            {/* <!-- Blog Detail Start --> */}
            
            <div class="mb-5">
                <img class="img-fluid w-100 rounded mb-5" src={"../.././upload/"+post.img} alt=""/>
                <h1 class="mb-4">{post.title}</h1>
               
                 <div className="row">
                    <div className="col-md-4"></div>
                    <div className="col-md-4"></div>
                    <div className="col-md-4">
                    {currentUser.user_id === 20 || currentUser.user_id===post.user_id ? 
                          <button className='btn' onClick={handleDelete} style={{background:"brown" ,float:'inline-end'}} >delete</button>

                          :""}
                        {currentUser.role==="Admin"?
                        <Link to="/BlogPost"><button className='btn' style={{background:"skyblue"}}>Post</button></Link>
                            :null    
                            }
                          </div>
                </div>
                <p>{post.description}</p>
                <p>{post.description}</p>
                <p>{post.description}</p>
                <div class="d-flex justify-content-between bg-light rounded p-4 mt-4 mb-4">
                    <div class="d-flex align-items-center">
                        <img class="rounded-circle me-2" src="data:image/jpeg;base64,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" width="40" height="40" alt=""/>
                        
                        <span>{post.name}</span>
                    </div>
                    <div class="d-flex align-items-center">
                        <span class="ms-3"><i class="far fa-eye text-primary me-1"></i>12345</span>
                        <span class="ms-3"><i class="far fa-comment text-primary me-1"></i>123</span>
                    </div>
                </div>
            </div>
            {/* <!-- Blog Detail End --> */}

            {/* <!-- Comment Form Start --> */}
            <div class="bg-light rounded p-5">
                <h4 class="d-inline-block text-primary text-uppercase border-bottom border-5 border-white mb-4">Leave a comment</h4>
                <form>
                    <div class="row g-3">
                        <div class="col-12 col-sm-6">
                            <input type="text" class="form-control bg-white border-0" onChange={(e)=>setName(e.target.value)} placeholder="Your Name" style={{height: "55px"}}/>
                        </div>
                        <div class="col-12 col-sm-6">
                            <input type="email" class="form-control bg-white border-0" onChange={(e)=>setEmail(e.target.value)} placeholder="Your Email" style={{height: "55px"}}/>
                        </div>
                        <div class="col-12">
                            <input type="text" class="form-control bg-white border-0" onChange={(e)=>setWebsite(e.target.value)} placeholder="Website" style={{height: "55px"}}/>
                        </div>
                        <div class="col-12">
                            <textarea class="form-control bg-white border-0" rows="5" onChange={(e)=>setMessage(e.target.value)} placeholder="Comment"></textarea>
                        </div>
                        <div class="col-12">
                            <button class="btn btn-primary w-100 py-3" onClick={handleSubmit} type="submit">{statte}Leave Your Comment</button>
                        </div>
                    </div>
                </form>
            </div>
            {/* <!-- Comment Form End --> */}
        </div>

        {/* <!-- Sidebar Start --> */}
        <div class="col-lg-4">
            {/* <!-- Search Form Start --> */}
            <div class="mb-5">
                <div class="input-group">
                    <input type="text" class="form-control p-3" placeholder="Keyword"/>
                    <button class="btn btn-primary px-3"><i class="fa fa-search"></i></button>
                </div>
            </div>
            {/* <!-- Search Form End --> */}

            {/* <!-- Category Start --> */}
            <div class="mb-5">
                <h4 class="d-inline-block text-primary text-uppercase border-bottom border-5 mb-4">Categories</h4>
                <div class="d-flex flex-column justify-content-start">
                    <a class="h5 bg-light rounded py-2 px-3 mb-2" href="/category/?postCat=doctors"><i class="fa fa-angle-right me-2"></i>doctors</a>
                    <a class="h5 bg-light rounded py-2 px-3 mb-2" href="/category/?postCat=people"><i class="fa fa-angle-right me-2"></i>people</a>
                    <a class="h5 bg-light rounded py-2 px-3 mb-2" href="/category?postCat=idk"><i class="fa fa-angle-right me-2"></i>idk</a>
                    <a class="h5 bg-light rounded py-2 px-3 mb-2" href="/category?postCat=machom"><i class="fa fa-angle-right me-2"></i>machom</a>
                    <a class="h5 bg-light rounded py-2 px-3 mb-2" href="/category?postCat=wow"><i class="fa fa-angle-right me-2"></i>wow</a>
                </div>
            </div>
            {/* <!-- Category End --> */}

            {/* <!-- Recent Post Start --> */}
            <div class="mb-5">
                <h4 class="d-inline-block text-primary text-uppercase border-bottom border-5 mb-4">Recent Post</h4>
                <div class="d-flex rounded overflow-hidden mb-3">
                    <img class="img-fluid" src={"../.././upload/"+post.img} style={{width: "100px", height: "100px" ,objectFit: "cover" }} alt=""/>
                    <a href='/' class="h5 d-flex align-items-center bg-light px-3 mb-0">{post.title}                    </a>
                </div>
            </div>
            {/* <!-- Recent Post End --> */}

            {/* <!-- Image Start --> */}
            <div class="mb-5">
                <img src="img/blog-1.jpg" alt="" class="img-fluid rounded"/>
            </div>
            {/* <!-- Image End --> */}

            {/* <!-- Tags Start --> */}
            <div class="mb-5">
                <h4 class="d-inline-block text-primary text-uppercase border-bottom border-5 mb-4">Tag Cloud</h4>
                <div class="d-flex flex-wrap m-n1">
                    <a href="disagn" class="btn btn-primary m-1">Design</a>
                    <a href="develop" class="btn btn-primary m-1">Development</a>
                    <a href="market" class="btn btn-primary m-1">Marketing</a>
                    <a href="seo" class="btn btn-primary m-1">SEO</a>
                    <a href="writng" class="btn btn-primary m-1">Writing</a>
                    <a href="consoling" class="btn btn-primary m-1">Consulting</a>
                    
                </div>
            {/* </div>
            <!-- Tags End --> */}

            {/* <!-- Plain Text Start --> */}
            <div>
                <h4 class="d-inline-block text-primary text-uppercase border-bottom border-5 mb-4">Plain Text</h4>
                <div class="bg-light rounded text-center" style={{padding: "30px"}}>
                    <p>Vero sea et accusam justo dolor accusam lorem consetetur, dolores sit amet sit dolor clita kasd justo, diam accusam no sea ut tempor magna takimata, amet sit et diam dolor ipsum amet diam</p>
                    <a href="readmore" class="btn btn-primary py-2 px-4">Read More</a>
                </div>
            </div>
            {/* <!-- Plain Text End --> */}
        </div>
        {/* // Sidebar End  */}
    </div>
</div>
</div>

  )
}

export default Pagedetail