import React, { useState } from "react";
import axios from "axios";
import { useNavigate, Link } from "react-router-dom";

const Create = () => {
  const [add, setAdd] = useState({ name: "", email: "", Course: "", age: "" });
  const navigate = useNavigate();

  const handleData = (e) => {
    setAdd({ ...add, [e.target.name]: e.target.value });
  };

  const submitData = (e) => {
    e.preventDefault();

    if (
      add.name === "" ||
      add.age === "" ||
      add.email === "" ||
      add.Course === ""
    ) {
      window.alert("Cannot submit blank data");
      return;
    }

    const url = "http://localhost:3000/student";
    axios
      .post(url, add)
      .then(() => navigate("/"))
      .catch((err) => console.error(err));
  };

  const reset = (e) => {
    setAdd({
      name : "" ,
      age : "" ,
      email : "",
      Course : ""
    })

  };

  return (
    <div className="d-flex w-100 vh-100 justify-content-center align-items-center bg-info text-dark">
      <div className="w-50 border bg-white shadow-lg px-5 pt-4 pb-4 rounded">
        <h2 className="text-center mb-4 text-primary">Create Student</h2>
        <form onSubmit={submitData} className="needs-validation">
          <div className="mb-3">
            <label className="form-label fw-bold">Name</label>
            <input
              type="text"
              name="name"
              className="form-control rounded-pill px-3 py-2"
              onChange={handleData}
              value={add.name}
              placeholder="Enter name"
              required
            />
          </div>

          <div className="mb-3">
            <label className="form-label fw-bold">Email</label>
            <input
              type="email"
              name="email"
              className="form-control rounded-pill px-3 py-2"
              onChange={handleData}
              value={add.email}
              placeholder="Enter email"
              required
            />
          </div>

          <div className="mb-3">
            <label className="form-label fw-bold">Course</label>
            <input
              type="text"
              name="Course"
              className="form-control rounded-pill px-3 py-2"
              onChange={handleData}
              value={add.Course}
              placeholder="Enter course"
              required
            />
          </div>

          <div className="mb-3">
            <label className="form-label fw-bold">Age</label>
            <input
              type="number"
              name="age"
              className="form-control rounded-pill px-3 py-2"
              onChange={handleData}
              value={add.age}
              placeholder="Enter age"
              required
            />
          </div>

          <div className="d-flex justify-content-center mt-4">
            <Link
              to="/"
              className="btn btn-primary fw-bold rounded-pill px-4 py-2 ms-2"
            >
              Back
            </Link>
            <button
              type="submit"
              className="btn btn-success fw-bold rounded-pill px-4 py-2 ms-4"
            >
              Submit
            </button>
            <button
              className="btn btn-danger fw-bold rounded-pill px-4 py-2 ms-4"
              onClick={reset}
            >
              Reset
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default Create;
