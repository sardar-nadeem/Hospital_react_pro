import React, { useContext, useState, state } from "react";
import TextField from "@mui/material/TextField";
import { AuthContext } from "../context/AuthContext";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import Dashbord from "./Dashbord";
import FormControlLabel from "@mui/material/FormControlLabel";
import Radio from "@mui/material/Radio";

function BlogPost() {
  const { currentUser } = useContext(AuthContext);
  const navigate = useNavigate();

  const [title, setTitle] = useState(state?.title || "");
  const [description, setDescription] = useState(state?.description || "");
  const [postCat, setCat] = useState(state?.postCat || "");

  // upload img
  const [file, setfile] = useState(null);
  const upload = async () => {
    try {
      const fromDate = new FormData();
      fromDate.append("file", file);
      const res = await axios.post(`http://localhost:4000/upload`, fromDate);
      return res.data;
    } catch (error) {
      console.log(error);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const imgUrl = await upload();
    try {
      await axios.post(`http://localhost:4000/posts/`, {
        title: title,
        description: description,
        postCat: postCat,
        img: file ? imgUrl : "",
        user_id: currentUser.user_id,
      });
      navigate("/");
    } catch (error) {
      console.log(error);
    }
  };
  return (
    <div>
      {currentUser.role === "Admin" ? <Dashbord /> : "/"}
      <>
        <div className="container">
          <div className="row">
            <div className="col-md-8">
              <TextField
                id=""
                label="enter your name"
                variant="outlined"
                //   value={name}
                onChange={(e) => {
                  setTitle(e.target.value);
                }}
                style={{ width: "600px", margin: "40px", height: "70px" }}
              />

              <TextField
                id=""
                label="description"
                //  value={description}
                onChange={(e) => setDescription(e.target.value)}
                multiline
                rows={7}
                style={{ width: "600px", margin: "40px", marginTop: "0px" }}
                // variant="textarea"
              />
            </div>
            <div className="col-md-4">
              <br />
              <FormControlLabel
                value="doctors"
                label="doctors"
                labelPlacement="end"
                control={<Radio />}
                checked={postCat === "doctors"}
                onChange={(e) => setCat(e.target.value)}
              />{" "}
              <br />
              <FormControlLabel
                value="people"
                label="people"
                labelPlacement="end"
                control={<Radio />}
                checked={postCat === "people"}
                onChange={(e) => setCat(e.target.value)}
              />{" "}
              <br />
              <FormControlLabel
                value="idk"
                label="idk"
                labelPlacement="end"
                control={<Radio />}
                checked={postCat === "idk"}
                onChange={(e) => setCat(e.target.value)}
              />{" "}
              <br />
              <FormControlLabel
                value="machom"
                label="machom"
                labelPlacement="end"
                control={<Radio />}
                checked={postCat === "machom"}
                onChange={(e) => setCat(e.target.value)}
              />{" "}
              <br />
              <FormControlLabel
                value="wow"
                label="wow"
                labelPlacement="end"
                control={<Radio />}
                checked={postCat === "wow"}
                onChange={(e) => setCat(e.target.value)}
              />
              <div>
                {" "}
                {file && (
                  <img
                    className="tepImg2"
                    src={URL.createObjectURL(file)}
                    alt={file}
                    style={{ width: "200px", height: "200px" }}
                  />
                )}
              </div>
              <input
                type="file"
                name="file"
                id="file"
                onChange={(e) => {
                  setfile(e.target.files[0]);
                }}
                style={{ margin: "20px", width: "300px", height: "200px" }}
              />
              <button
                className="btn"
                onClick={handleSubmit}
                style={{
                  marginLeft: "40px",
                  width: "200px",
                  background: "skyBlue",
                  text: "dark",
                }}
              >
                publish
              </button>
            </div>
          </div>
          <br />
        </div>
      </>
    </div>
  );
}

export default BlogPost;
