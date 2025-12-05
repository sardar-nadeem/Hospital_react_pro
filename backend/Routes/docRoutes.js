const express = require('express')
const { getPost, getPosts , addPost,deletePost,updatePost } =require('../controller/docController')

const routes = express.Router()

routes.get('/:id',getPost)
routes.get('/',getPosts)
routes.post('/',addPost)
routes.delete('/:id',deletePost)
routes.patch('/:id',updatePost)



module.exports = routes;
