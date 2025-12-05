const cors = require("cors");
const express = require("express");
const router = express.Router();
const authRoute = require("./Routes/authRoute");
const postRoutes = require("./Routes/postRoutes");
const docRoutes = require("./Routes/docRoutes");
const postesRoutes = require("./Routes/M,postesRoutes");
const db = require("./db");
const multer = require("multer");
const cookieParsar = require("cookie-parser");
const nodemailer = require("nodemailer");

const app = express();
//add this

app.use(cors());
app.use(express.json());
app.use(cookieParsar());

app.use("/auth", authRoute);
app.use("/serv", postRoutes);
app.use("/docs", docRoutes);
app.use("/posts", postesRoutes);

// upload img & create storage
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, "../frontend-react/public/upload");
  },
  filename: (req, file, cb) => {
    cb(null, Date.now() + file.originalname);
  },
});
const upload = multer({ storage });
// =========== upload image= =
app.post("/upload", upload.single("file"), (req, res) => {
  const file = req.file;
  res.status(200).json(file.filename);
});

// app.get('/', (req,res)=>{
//    res.status(200).json({message:"hi salam how are u"})

// })

// ============Create Database=================
// app.get('/cdb', (req,res)=>{
//   const q = "CREATE DATABASE FainlProDB";
//   db.query(q,(error,data)=>{
//     if(error) return res.status(500).json(error)
//     console.log({success:"Database Created"})
//     console.log(data)
//   })
// })

// ================Create user Table==================
// app.get('/ctb',(req,res)=>{
//   const q ="CREATE TABLE users(id int NOT null AUTO_INCREMENT PRIMARY KEY , name varchar(25), email varchar(25) , password varchar(255))"
//   db.query(q, (error, data)=>{
//     if(error) return res.status(500).json(error)
//     console.log(data)
//     console.log({success:"Table Created Successfully!"})
//   })
// })

// app.get('/se', (req,res)=>{
//     const q = "SELECT * FROM `sarvice`";
//     db.query(q, (error,data)=>{
//         if(error)return res.send(error)
//         return res.send(data)

//     })
// })

// ==========Insert New User in User Table===================
// app.post('/int',(req,res)=>{
//   const q="INSERT INTO `users`( `name`, `email`, `password`) VALUES (?)"
//   const values=[req.body.name, req.body.email, req.body.password]
//   db.query(q,[values], (error, data)=>{
//     if(error) return res.status(500).json(error)
//     console.log(data);
//     console.log({success:"user Created Successfully!"})
//   })
// })

app.listen(4000, () =>
  console.log("backend server final project is Running in port 4000")
);

var contactMail = nodemailer.createTransport({
  service: "gmail",
  auth: {
    user: "sardar1wadan@gmail.com",
    pass: "abcdefghijklmnop",
   
  },
});
contactMail.verify((error) => {
  if (error) {
    console.log(error);
  } else {
    console.log("your message Send it");
  }
});
// var mailOptions = {
//     from: '420MyBlog@gmail.com',
//     to: 'hamza.nawabi119@gmail.com',
//     subject: 'Sending Email using Node.js',
//     text: 'That was easy!'
// };
app.post("/contactMail", (req, res) => {
  // res.send("post method");
  // var emailto = "sardar1wadan@gmail.com";
  const name = req.body.name;
  const email = req.body.email;
  const message = req.body.message;
  const doctor = req.body.doctor;
  const Department = req.body.Department;
  const subject = req.body.subject;
  const website = req.body.website;
  if (doctor === "sardar") {
    var emailto = "asadullahanwari947@gmail.com";
  } else if (doctor === "Noori") {
    var emailto = "asadullahanwari947@gmail.com";
  } else if (doctor === "Azizi") {
    var emailto = "asadullahanwari947@gmail.com";
  }
  const mail = {
    from: "sardar1wadan@gmail.com",
    to: "zahedyasin4@gmail.com",
    subject: "message Send From The nadeem Blog",
    html: `
User_Name:<b>${name}</b><br/>
User_Mail:<b>${email}</b><br/>
User_Message:<b>${message}</b><br/>
Doctor_Name:<b>${doctor}</b><br/>
Department_Name:<b>${Department}</b><br/>
Subject_Text:<b>${subject}</b><br/>
website_Name<b>${website}</b><br/>
`,
  };
  contactMail.sendMail(mail, (error) => {
    if (error) {
      res.json(error);
    } else {
      res.json({ message: "We Recieved Your Message" });
    }
  });
});
