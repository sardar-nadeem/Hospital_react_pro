const express = require('express')

const  {register, login, logout,updateUser,deleteUser,adduser,getUsers} = require("../controller/authController")

const routes  = express.Router()



 routes.post('/register' , register)
 routes.post('/login' , login)
 routes.post('/logout',logout)
 routes.get('/',getUsers)
 routes.post('/',adduser)
 routes.delete('/:id',deleteUser)
 routes.patch('/:id',updateUser)


 


 module.exports = routes;
