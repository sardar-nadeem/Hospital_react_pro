
import './App.css';

import { Outlet, createBrowserRouter, RouterProvider} from 'react-router-dom';
import Home from "./pages/Home"; 
import Navbar from "./components/Navbar"
import Footer from "./components/footer/Footer"
import About from "./pages/About"
import Service from "./pages/Service"
// import './style.css'
import Index from './components/Index';
import Contact from './pages/Contact';
import BlogGrid from './components/dropDown/BlogGrid';
import Pagedetail from './components/dropDown/Pagedetail';
import Team from './components/dropDown/Team';
import Appointment from './components/dropDown/Appointment';
import SearchRoute from './pages/SearchRoute';
import Dashbord from './components/Dashbord/Dashbord';
import Register from './components/Dashbord/register/Register';
import Login from './components/Dashbord/Login/Login';
import Edit from './components/Dashbord/Edit';
import Single from './components/Dashbord/Single';
import User from './components/Dashbord/User';
import EditDoc from './components/Dashbord/Login/EditDoc';
import BlogPost from './components/Dashbord/BlogPost'
import CatPost from './components/dropDown/CatPost';
import Drsingle from './components/dropDown/Dr.single';
// import './style.scss'


const Layout = ()=>{
  return(<div>
    <Index/>
    <Navbar/>
    <Outlet/>
    <Footer/>
  </div>)
}

const router = createBrowserRouter([

  {
    path: "/",
    element: <Layout/>,
    // element: <Home/>,
    children: [
      {path: '/', 
       element: <Home/>},
      {
        path: "about",
        element: <About/>
      },
      {
        path: 'service',
        element: <Service/>
      },
      
       {
        path: "BlogGrid",
        element: <BlogGrid/>
      },
      {
        path: "detail/:id",
        element: <Pagedetail/>
      },
      {
        path: "Team",
        element: <Team/>
      },
      {
        path: "Appointment",
        element: <Appointment/>
      },
      {
        path: "search",
        element: <SearchRoute/>
      },
      {
        path: "contact",
        element: <Contact/>
      }

    ],
  },
  {
    path: "/register",
   element: <Register/>
  },
  {path: "/login",
 element: <Login/>}
 ,
  {path: "/dash",
 element: <Dashbord/>}
 ,
  {path: "/edit/:id",
 element: <Edit/>}
 ,
  {path: "/post",
 element: <Edit/>}
 ,
 {path: "/single/:id",
element: <Single/>},
{
  path:"/user",
  element:<User/>
},
{
  path:"/postdoc",
  element:<EditDoc/>
},
{
  path:"/editdoc/:id",
  element:<EditDoc/>
}
,
{
  path:"/blogPost",
  element:<BlogPost/>
},
{
  path:"/category",
  element:<CatPost/>
},
{
  path:"/drsingle/:id",
  element:<Drsingle/>
}
])

const  App = ()=> {
  return(
    <div className='app'>

      <RouterProvider router={router}/>

    </div>

         );

}
export default App;