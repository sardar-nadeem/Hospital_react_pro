import React,{useState} from 'react'
import axios from 'axios'
import { Link } from 'react-router-dom'

function BlogStart() {
 const [ post ,setpost]=useState([])
 const showpost  = async()=>{
     try {
    const res = await axios.get("http://localhost:4000/posts")
    setpost(res.data)
    
 } catch (error) {
    console.log(error)
    
 }
 }
 showpost()
//  console.log(post)
const [ love,setLove ] = useState(true)
const [num,setNum] = useState(342)
const handleTrue = ()=>{
    setLove(!love)
    if(num){
        setNum(num + 1)
    }else if(!num){
        setNum(num - 1)
    }

}
  return (
    <div class="container-fluid py-5">
        <div class="container">
            <div class="text-center mx-auto mb-5" style={{maxWidth: "500px"}}>
                <h5 class="d-inline-block text-primary text-uppercase border-bottom border-5">Blog Post</h5>
                <h1 class="display-4">Our Latest Medical Blog Posts</h1>
            </div>
            <div class="row g-5">

              {post.map((items)=>(
                  <div class="col-xl-4 col-lg-6">
                    <div class="bg-light rounded overflow-hidden">
                        <img class="img-fluid w-100" src={"../../upload/"+items.img} alt=""/>
                        <div class="p-4">
                            <Link class="h3 d-block mb-3" to={"/detail/"+items.id}>{items.title}</Link>
                            <p class="m-0">{items.description}</p>
                        </div>
                        <div class="d-flex justify-content-between border-top p-4">
                            <div class="d-flex align-items-center">
                                <img class="rounded-circle me-2" src="data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQABAAD/2wCEAAkGBwgHBgkIBwgKCgkLDRYPDQwMDRsUFRAWIB0iIiAdHx8kKDQsJCYxJx8fLT0tMTU3Ojo6Iys/RD84QzQ5OjcBCgoKDQwNGg8PGjclHyU3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3N//AABEIAIkAiQMBIgACEQEDEQH/xAAcAAEAAgMBAQEAAAAAAAAAAAAAAQcEBQYDCAL/xAA9EAABAwMABQcKBAYDAAAAAAABAAIDBAURBhIhMVEHEyJBYXHRFSMyVIGRk6GxwRQzQmJSVXKisvBjc4L/xAAaAQEAAwEBAQAAAAAAAAAAAAAAAgMEAQYF/8QAJBEBAAIBBAEEAwEAAAAAAAAAAAECEQMEEyESQVFhcQUxoUL/2gAMAwEAAhEDEQA/ALxUKUQEREBFCIJRQmUEooRBKKEQSiKEEoihBKKFKAiIggoiICIvzI9sbHPecNaCST1BBoNL9MrPojQme61AErmkw0zDmSXuHDtOxUFpPyw6UXiSRlFOLVSu3R0p6eO2TfnuwuX0yvcukWktwucszpWyzO5kuyMRA9AAdWzC0hQbGbSC9Tv15rvcJHcX1TyfqtjZtOdKLPM2ShvdaAD+XLKZGH/y7IXOIg+keTblcptIpo7XfWRUdyeQ2KRpIjqDw2+i7szt6uCtJfDzC9jg9hLXNOQQcEFfXfJvX3K56FWqsvGqauWAEvDsl7c9Fx7SME/6EHTIiICIiAiIgKFKhAREQFgX/PkK46udb8LLjHHVKz1j3BgkoKljjhronNJPaCgpbkU0boxo3PdayninlrnOiHOMDgImnBbg8XA57gtlfOSXRy4udJR89bpXbfMHWZn+k/QELoNA7f5M0OtFIW6rm04e4fudlx+bit8sdr28pmJb6aVZpETCmpORGoDvNX6It/fSkH/IrKoORKBr83G+SPZ/DBThp95J+ittE5ru8FFXabcnNkt2hVZLZ6VzKukAnM0jy5z2t9IE8MZOwbwrE5JJTLydWNzjkiAt9gcR9lkVVOyrpZ6aVocyaN0bgdxDhg/VRyZ0hoNBrTSuOXRRODu/WOVdpWmY7Z9ekVnMOoREVzOIiICIiAoUqEBERAWBfNbyVUamc6u3HDO1Z6hzQ4EEZB3hcmMw7E4nLnYSDEwgb2hfpe9VTsppdSIaseMtHBeCwzGJw+lS0WjMCBEC4mlZOjWTSSkDDDM4tXjBHz0rY+onb3LdQxMhjbHE0NY0YACv0K+rJuLRjxeiIi0sgiIgIiICKApQQilEBQpRBhXONppnSOIHN9LPYtUttctWWnkgJIMjSCeAXONmko38xVAkD0XjrCza1e8w17e/WJZqLH/G02PzfkV5SVhlcIqNpc92wO4KjEtMy31qY0h8oOTnV7lsVrLPGKSnEDn6ziS4ntK2a3Ur4xh87Ut5WmRFCKSCUREBEUIAUqApQEXnPLHBE+WVwZGxpc5xOAAFW+kOmFVXPfBbnOp6XaNZpw+Ttz1DsClWk2/SNrRDu7lfLbbMisq42OH6AdZ3uG1cPpBykSMkdT2alaMD8+o2n2NH3PsXKk5OSSSd5K1lZBLzr5NXLTtyFdGlEK+SZWtohe3Xu0iWdwNVE7Un2Yyeo47R91tqqmjqojHIO4jeCqo0Ku/km9x867FNUealydg4O9h+RKtqWRsMb5JXarGAlxPUBvVV694WVviMubkop2VIg1MvPokbiOK3tBRMpI8bHSEdJ3guKqtLKqS7NqqfLaaPLWwuPpt689p+XvXbUFbDX0kdTTuyx4694PWD2hcttZ0cWn1U6P5PT3czSnp/WPf7myz2iesdguY3EbT+p53D3/ILk7Dyk1jJI4bvTMnYSAZoug4duNx+S1/KNd/xlzbb4X5hpPTwdhkO/wBw2e0rlqeCV7mPY3oh2dY7tispTMdp2t30vS26R2q4kNp6tgkO6OToO9x3+xbUKjFv7FpVXWt7Y5nuqaXrjeclv9J+yW0vYjU91qosehrIK+ljqaV4fFIMgj6d6yFStEREEBSoClBxnKRcHxUlPQROxz5L5MfwjGB7/oq+XVco79a+Qsz6NM35ud4LlVq04xVnv3IsW4ucIQG7nHaVlEgYz1nC/MjBJG5h3OCmi0pGchXDoVeo7jo0+WpOvUUjTHPnrAGw+0fMFU+5pY4tcNoOFsbJdZbbJUMYfNVcJhlHYdx9n3KrmvlMQXtNaTMezZBoO0tAO/AXcQXaC1aBsrcN5yJpjiaP1SFxA8T3FcTuWvvNzlnp4LcD5ime5+OL3eH3K37usTSPt5n8HaY3FvpqnvdI9z5HFz3kuc47yTtJWdbXO6bcdEfVYA2nC3FNFzMIZ19fesUPTy9EQEFxHWEU3HZ8m9wcyrnt7iebkaZWDg4YB94+isFVPoS/U0nov3a7f7HeCtdZdWMWX6c9JUIirTApUBSgq/lAdraSPGfRhYPqfuubyrtlo6WZ5fLTQved7nRglfjydQ+p0/wm+Curq4jCudPMqMrJAwwnOBzgysnKul1soHb6GmPfE3wU+TqL1On+E3wXeb4c41DXGMbJR3OWDkcQvoc22hOw0VMR/wBTfBfg2q3fy+l+C3wXOX4ONSMNe0W8vc4GRnRxxPUtSXZOSck9a+hPJVu9Qpfgt8FPkq3fy+l+C3wU77mbRETH6ZdvsKbebTX/AFKhbfGHyc4dzd3etlkcVdIttA30aGmHdE3wU+TqH1Kn+E3wUOb4auNRkMgdVzjO4BZOVdItlADkUNNnjzTfBT5OofU6f4TfBd5vg41VaKu1dI7ef+XHvBCt4LHZQ0bHh7KSBrmnIIjAIWSq728pynWuBERQSQFKgKUBERAREQEREBERAREQEREBERAREQf/2Q==" width="25" height="25" alt=""/>
                                <small>{items.name}</small>
                            </div>
                            <div class="d-flex align-items-center"> 
                                <small class="ms-3"><i  class="far fa-eye text-primary me-1"></i>12345</small>
                                <small class="ms-3" onClick={handleTrue}>{love? <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" class="bi bi-heart" viewBox="0 0 16 16">
  <path d="m8 2.748-.717-.737C5.6.281 2.514.878 1.4 3.053c-.523 1.023-.641 2.5.314 4.385.92 1.815 2.834 3.989 6.286 6.357 3.452-2.368 5.365-4.542 6.286-6.357.955-1.886.838-3.362.314-4.385C13.486.878 10.4.28 8.717 2.01L8 2.748zM8 15C-7.333 4.868 3.279-3.04 7.824 1.143c.06.055.119.112.176.171a3.12 3.12 0 0 1 .176-.17C12.72-3.042 23.333 4.867 8 15z"/>
</svg>:<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" class="bi bi-heart-fill" viewBox="0 0 16 16">
  <path fill-rule="evenodd" d="M8 1.314C12.438-3.248 23.534 4.735 8 15-7.534 4.736 3.562-3.248 8 1.314z"/>
</svg>} {num}</small>
                            </div>
                        </div>
                    </div>
                </div>
              ))}
     
            </div>
        </div>
    </div>



  )
}

export default BlogStart