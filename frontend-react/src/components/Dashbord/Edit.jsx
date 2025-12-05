import React, { useState, useContext } from "react";
import "react-quill/dist/quill.snow.css";
import Dashbord from "./Dashbord";
// import Single from './Single'
import { useNavigate, useLocation } from "react-router-dom";
import axios from "axios";
import { AuthContext } from "../context/AuthContext";

function Edit() {
  // const idk = currentUser?.id
  const navigate = useNavigate();
  const state = useLocation().state;
  // const state1 = useLocation();
  // const state = state1.pathname.split('/')[2]
  const [title, setTitle] = useState(state?.title || "");
  const [description, setDesc] = useState(state?.description || "");
  // const {currentUser}=useContext(AuthContext)

  // console.log(state.id)

  // =====upload image =========
  const [file, setFile] = useState(null);
  const upload = async () => {
    try {
      const fromData = new FormData();
      fromData.append("file", file);
      const res = await axios.post(`http://localhost:4000/upload`, fromData);
      return res.data;
    } catch (error) {
      console.log(error);
    }
  };
  // ========= handle submit form =======
  const handleSubmit = async (e) => {
    e.preventDefault();
    const imgUrl = await upload();
    try {
      console.log(state.id);
      state.id
        ? await axios.patch(`http://localhost:4000/serv/${state.id}`, {
            title,
            description,
            icon: file ? imgUrl : "",
          })
        : await axios.post(`http://localhost:4000/serv`, {
            title: title,
            description: description,
            icon: file ? imgUrl : "",
          });
      navigate("/");
    } catch (error) {
      console.log(error);
    }
  };
  console.log(title);
  console.log(description);
  console.log(file);

  return (
    <div>
      <Dashbord />
      <div className="row">
        <div className="col-md-8">
          <input
            type="text"
            name="title"
            value={title}
            onChange={(e) => {
              setTitle(e.target.value);
            }}
            placeholder="Write you service's title..."
            style={{ margin: "50px", width: "650px", height: "60px" }}
          />

          <input
            name="description"
            value={description}
            onChange={(e) => {
              setDesc(e.target.value);
            }}
            placeholder="Write You Post's Description..."
            style={{
              height: "300px",
              marginLeft: "50px",
              paddingLeft: "90px",
              width: "650px",
            }}
          />
        </div>

        <div className="col-md-4">
          <input
            type="file"
            name="file"
            id="file"
            onChange={(e) => {
              setFile(e.target.files[0]);
            }}
            style={{ margin: "30px", width: "200px", height: "200px" }}
          />
          <button
            className="btn"
            onClick={handleSubmit}
            style={{
              width: "300px",
              color: "red",
              backgroundColor: "ButtonShadow",
              margin: "10opx",
            }}
          >
            publish
          </button>
        </div>
        <div className="col-md-2"></div>

        <></>
      </div>
    </div>
  );
}

export default Edit;
