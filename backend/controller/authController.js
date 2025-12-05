
const jwt = require("jsonwebtoken")
const mysql = require('mysql')
const db = require('../db')
const bcrypt = require("bcryptjs")
const cookie = require('cookie-parser')

const register = (req,res)=>{
    // console.log('register')
    // chck if user alreday exsit
    const q = "SELECT * FROM `users` WHERE email = ? or name = ? "

    db.query(q,[req.body.email, req.body.name],(error, data)=>{
        if(error) return res.status(500).json(error)
        if(data.length) return res.status(409).json({error:"User alredy Exist!"})
      
         
    
        const q="INSERT INTO `users`(name, email, password) VALUES (?)"
        // to hash the user password
        const salt = bcrypt.genSaltSync(10)
        const hash = bcrypt.hashSync(req.body.password,salt)

        const values=[req.body.name, req.body.email, hash]

        db.query(q,[values], (error,data)=>{
            if(error) return res.status(500).json(error)
            return res.status(200).json({Success:"User Created Successfully!"})
        })

    })
}

const login = (req,res)=>{
    const q = " SELECT * FROM users WHERE name=?"
    db.query(q,[req.body.name], (error, data)=>{
        if(error) return res.status(500).json(error)
        if(data.length === 0) return res.status(404).json({error:"User not Found!"})

        const isPasswordCurrect = bcrypt.compareSync(req.body.password,data[0].password)

        if(!isPasswordCurrect)
        return res.status(400).json({error:"Wrong Password or User Name"})

        const token = jwt.sign({id:data[0].id},"jwtkey123")
        //to hide row password and show the user name and email
        const {password, ...other} = data[0]

        res.cookie("access_token",token,{httpOnly:true }).status(200).json(other)
         console.log('welcome user')
    })


}

const logout = (req,res)=>{
    res.clearCookie("access_token",{
        sameSite:"none",
        secure:true,
    }).status(200).json("user Logout Successflly!")
    console.log('user Logout Successflly!')
}



// add user in users

const getUsers = (req,res)=>{
    const q  ="SELECT * FROM `users` ORDER BY `name` ASC"
    db.query(q,[req.body.name],(error,data)=>{
        if(error) return res.status(500).json(error)
        return res.status(200).json(data)
    })
}


const adduser = (req,res)=>{
    const q ="INSERT INTO `users`(`name`, `email`, `password`, `role`) VALUES (?)";
    const salt = bcrypt.genSaltSync(10)
    const hash = bcrypt.hashSync(req.body.password,salt)
    const values =[req.body.name,req.body.email,hash,req.body.role]
    db.query(q,[values],(error, data)=>{
     if(error) return res.status(500).json(error);
     return res.status(200).json(data)
    })
 }


const updateUser = (req,res)=>{
    const postID = req.params.id;
    const  q ="UPDATE `users` SET `name`=?,`email`=?,`password`=?,`role`=? WHERE user_id = ?"
    const salt = bcrypt.genSaltSync(10)
    const hash = bcrypt.hashSync(req.body.password,salt)
    const values =[req.body.name,req.body.email,hash,req.body.role]
    db.query(q,[...values,postID],(error,data)=>{
        if(error) return res.status(500).json(error)
        return res.json("post updated")
    })
    // console.log("this update post bro")
    
}

const deleteUser = (req,res)=>{
    const postid = req.params.id
    const q = "DELETE FROM `users` WHERE user_id = ?"
    db.query(q,postid,(error,data)=>{
        if(error) return res.status(500).json(error)
        return res.status(200).json({Success:"User deleted successfully"})
    })
}

module.exports= {register,login,logout, updateUser,deleteUser,adduser,getUsers,}
