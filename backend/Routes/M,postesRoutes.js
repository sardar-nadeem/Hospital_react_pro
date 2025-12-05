const express = require('express')
const { getPost , getPosts , addPost , deletePost,updatePost,getCat} = require('../controller/M,postesController')

const routes = express.Router()

// routes.get('/cat/',
// (req,res)=>{
//     res.send('hi message')
// })
routes.get('/cat',getCat)

routes.get('/:id',getPost)
routes.get('/',getPosts)

routes.post('/',addPost)
routes.delete('/:id',deletePost)
routes.patch('/:id',updatePost)

module.exports = routes;

