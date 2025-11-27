import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import axios from "axios";
import { Link } from "react-router-dom";

const Read = () => {
  const { id } = useParams();
  console.log(id);
  const [data, setData] = useState(null);

  useEffect(() => {
    axios
      .get(`http://localhost:3000/student/${id}`)
      .then((response) => {
        console.log(response);
        setData(response.data);
      })
      .catch((error) => {
        console.error(error);
      });
  }, [id]);

  return (
    <div className="vh-100 vw-100 d-flex justify-content-center align-items-center" style={{ background: "linear-gradient(to right, #ff7e5f, #feb47b)" }}>
      <div className="container text-center">
        <h1 className="text-white fw-bold mb-4">Student Details</h1>
        <div className="d-flex justify-content-center">
          {data ? (
            <div className="card shadow-lg p-4 bg-white" style={{ width: "400px", borderRadius: "15px" }}>
              <h5><strong>Name:</strong> {data.name}</h5>
              <h5><strong>Email:</strong> {data.email}</h5>
              <h5><strong>Course:</strong> {data.Course}</h5>
              <h5><strong>Age:</strong> {data.age}</h5>
              <div className="d-flex justify-content-between mt-4">
                <Link to="/">
                  <button className='btn btn-danger px-4'>Back</button>
                </Link>
                <Link to={`/update/${id}`}>
                  <button className='btn btn-primary px-4'>Edit</button>
                </Link>
              </div>
            </div>
          ) : (
            <div>
              <p className="text-white fs-4">Loading...</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Read;