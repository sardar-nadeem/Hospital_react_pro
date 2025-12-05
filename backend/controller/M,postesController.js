const db = require('../db')

const getPosts =(req,res)=>{
    const q ="SELECT * FROM `posts` JOIN users ON posts.user_id = users.user_id"
    db.query(q,[req.query.description],(error,data)=>{
        if(error) return res.status(500).send(error);
        res.status(200).json(data)
    })

}

const getPost = (req,res)=>{
    const q = "SELECT * FROM `posts` JOIN users ON posts.user_id = users.user_id WHERE posts.id = ?"
    db.query(q,[req.params.id], (error, data)=>{
        if(error) return res.status(500).json(error)
        return res.status(200).json(data[0])
    })

}

const getCat = (req,res)=>{
    const q = req.query.postCat ? "SELECT * FROM posts WHERE postCat=?" : "SELECT * FROM `posts`"
    db.query(q,[req.query.postCat], (error,data)=>{
      if(error) return res.status(500).send(error);
      res.status(200).json(data)
    })
//   res.send('hi there fun')
}

const addPost = (req,res)=>{
    const q ="INSERT INTO `posts`( `img`, `title`, `description`,`user_id`,`postCat`) VALUES (?)";
    const values =[req.body.img,req.body.title,req.body.description,req.body.user_id ,req.body.postCat]
    db.query(q,[values],(error, data)=>{
     if(error) return res.status(500).json(error);
     return res.status(200).json(data)
    })
 }

 const deletePost = (req,res)=>{
    const postId = req.params.id;
    const q ="DELETE FROM `posts` WHERE id = ?"
    db.query(q,postId, (error,data)=>{
        if(error) return res.status(500).json(error)
        return res.status(200).json({suucess:"Post has been Deleted!."})
    })
}

const updatePost = (req,res)=>{
    const postId = req.params.id;
    const q="UPDATE `posts` SET `img`=?,`title`=? ,`description`=? , `postCat` = ? WHERE id = ?"
    const values = [req.body.img,req.body.title,req.body.description,req.body.postCat]
    db.query(q,[...values, postId], (error,data)=>{
     if(error) return res.status(500).json(error)
     return res.json("post Updated")
    })
 }




module.exports={
    getPosts , getPost, addPost, deletePost , updatePost, getCat
}