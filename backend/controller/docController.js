const db = require('../db')

const getPosts =(req,res)=>{
    const q ="SELECT * FROM `doctors` ORDER BY `description` ASC"
    db.query(q,[req.query.description],(error,data)=>{
        if(error) return res.status(500).send(error);
        res.status(200).json(data)
    })

}

const getPost = (req,res)=>{
    const q = "SELECT * FROM `doctors` WHERE `id` = ?"
    db.query(q,[req.params.id], (error, data)=>{
        if(error) return res.status(500).json(error)
        return res.status(200).json(data[0])
    })

}

const addPost = (req,res)=>{
    const q ="INSERT INTO `doctors`( `id`,`name`, `catagory`, `description`, `img`) VALUES (?)";
    const values =[req.body.id,req.body.name,req.body.catagory,req.body.description, req.body.img]
    db.query(q,[values],(error, data)=>{
     if(error) return res.status(500).json(error);
     return res.status(200).json(data)
    })
 }

 const deletePost = (req,res)=>{
    const postId = req.params.id;
    const q ="DELETE FROM `doctors` WHERE id = ?"
    db.query(q,postId, (error,data)=>{
        if(error) return res.status(500).json(error)
        return res.status(200).json({suucess:"Post has been Deleted!."})
    })
}

const updatePost = (req,res)=>{
    const postId = req.params.id;
    const q="UPDATE `doctors` SET `name`=?,`catagory`=?,`description`=?,`img`=? WHERE `doctors`.`id` =?"
    const values = [req.body.name,req.body.catagory,req.body.description,req.body.img]
    db.query(q,[...values, postId], (error,data)=>{
     if(error) return res.status(500).json(error)
     return res.json("post Updated")
    })
 }




module.exports= {
    getPost , getPosts , addPost, deletePost , updatePost
}

