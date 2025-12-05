const express = require("express")
const nodemailer = require("nodemailer")
const cors = require("cors")
const app = express()
app.use(express.json())
app.use(cors())

// app.get("/contact-mail",(req,res)=>{
    //     res.send("get methode")
    // })


        var contactMail = nodemailer.createTransport({
            service: 'gmail',
            auth: {
            user: 'sardar1wadan@gmail.com',
            pass: 'myappleid'
            }
        });
        contactMail.verify((error)=>{
            if(error){
                console.log(error)
            }else{
                console.log("your message Send it")
            }
        })
        // var mailOptions = {
        //     from: '420MyBlog@gmail.com',
        //     to: 'hamza.nawabi119@gmail.com',
        //     subject: 'Sending Email using Node.js',
        //     text: 'That was easy!'
        // };
app.post("/contactMail",(req,res)=>{
    // res.send("post methode") 
    var emailto ="sardar1wadan@gmail.com   "
    const name = req.body.name
    const email = req.body.email
    const message = req.body.message
    const doctor = req.body.doctor
    if(doctor==="Ahmadi"){
        var emailto = "h.nawabi007@gmail.com"
    }
    else if(doctor==="Noori"){
        var emailto = "zohaib.ayubi002@gmail.com"
    }
    else if(doctor==="Azizi"){
        var emailto = "fayaz.nasrat10@gmail.com"
    }
    const mail = {
        from:"hamza.nawabi119@gmail.com",
        to:emailto,
        subject:"message Send From The Nawabi Blog",
        html:`
        User_Name:<b>${name}</b><br/>
        User_Mail:<b>${email}</b><br/>
        User_Message:<b>${message}</b><br/>
        Doctor_Name:<b>${doctor}</b><br/>
        `
    }
    contactMail.sendMail(mail,(error)=>{
        if(error){
            res.json(error)
        }else{
            res.json({message:"We Recieved Your Message"})
        }
    }); 
})
