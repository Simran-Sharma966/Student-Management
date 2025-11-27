import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import axios from "axios";
import { Link } from "react-router-dom";

const Update = () => {
  const [getData, setGetData] = useState({ name: "", email: "", Course: "", age: "" });
  const { id } = useParams();
  const navigate = useNavigate();

  useEffect(() => {
    axios
      .get("http://localhost:3000/student/" + id)
      .then((response) => {
        setGetData(response.data);
      })
      .catch((err) => {
        console.log("Error Occurred", err);
      });
  }, [id]);

  const handleData = (e) => {
    e.preventDefault();
    axios
      .put("http://localhost:3000/student/" + id, getData)
      .then((response) => {
        setGetData(response.data);
        navigate("/");
      })
      .catch((err) => {
        console.log("Error Occurred", err);
      });
  };

  return (
    <div className="d-flex justify-content-center align-items-center min-vh-100" style={{ background: "linear-gradient(to right, #6a11cb, #2575fc)" }}>
      <div className="w-50 border bg-white shadow-lg p-4 rounded">
        <h2 className="text-center mb-4 text-primary">Update Student</h2>
        <form onSubmit={handleData}>
          <div className="mb-3">
            <label className="form-label fw-bold">Name</label>
            <input
              type="text"
              className="form-control"
              placeholder="Enter Name"
              onChange={(e) => setGetData({ ...getData, name: e.target.value })}
              value={getData.name}
            />
          </div>
          <div className="mb-3">
            <label className="form-label fw-bold">Age</label>
            <input
              type="number"
              className="form-control"
              placeholder="Enter Age"
              onChange={(e) => setGetData({ ...getData, age: e.target.value })}
              value={getData.age}
            />
          </div>
          <div className="mb-3">
            <label className="form-label fw-bold">Course</label>
            <input
              type="text"
              className="form-control"
              placeholder="Enter Course"
              onChange={(e) => setGetData({ ...getData, Course: e.target.value })}
              value={getData.Course}
            />
          </div>
          <div className="mb-3">
            <label className="form-label fw-bold">Email</label>
            <input
              type="email"
              className="form-control"
              placeholder="Enter Email"
              onChange={(e) => setGetData({ ...getData, email: e.target.value })}
              value={getData.email}
            />
          </div>
          <div className="d-flex justify-content-between">
            <Link to="/" className="btn btn-outline-secondary fw-bold px-4 py-2">
              Back
            </Link>
            <button type="submit" className="btn btn-success fw-bold px-4 py-2">
              Update
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default Update;