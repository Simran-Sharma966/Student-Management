import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Link } from 'react-router-dom';
import { IoIosAddCircleOutline } from "react-icons/io";
import { MdOutlineModeEditOutline } from "react-icons/md";
import { MdDelete } from "react-icons/md";
import { IoReaderOutline } from "react-icons/io5";

const Home = () => {
    const [getData, setData] = useState([]);

    const datafetching = () => {
        axios.get("http://localhost:3000/student")
            .then((response) => {
                setData(response.data);
            })
            .catch((err) => { console.log(err); });
    };

    useEffect(() => {
        datafetching();
    }, []);

    function deletedata(id) {
        const confirmoption = window.confirm("Are you sure you want to delete this data?");
        if (confirmoption) {
            axios.delete("http://localhost:3000/student/" + id)
                .then(() => {
                    datafetching();
                })
                .catch(() => {
                    console.log("Error occurred");
                });
        }
    }

    return (
        <div className="vh-100 vw-100 d-flex flex-column align-items-center py-4" style={{ background: "linear-gradient(to right, #11998e, #38ef7d)" }}>
            <h1 className="text-white fw-bold mb-4">Student Management System</h1>
            <Link to={"./Create"}>
                <button className='btn btn-success mb-3'>
                    Create Student <IoIosAddCircleOutline />
                </button>
            </Link>
            <div className="container">
                <table className='table table-striped table-hover text-center bg-white shadow-lg rounded'>
                    <thead className='table-dark'>
                        <tr>
                            <th>Id</th>
                            <th>Name</th>
                            <th>Email</th>
                            <th>Course</th>
                            <th>Age</th>
                            <th>Action</th>
                        </tr>
                    </thead>
                    <tbody>
                        {getData.map((e, index) => (
                            <tr key={index}>
                                <td>{e.id}</td>
                                <td>{e.name}</td>
                                <td>{e.email}</td>
                                <td>{e.Course}</td>
                                <td>{e.age}</td>
                                <td>
                                    <button className='btn btn-outline-danger me-2' onClick={() => deletedata(e.id)}>
                                        Delete <MdDelete />
                                    </button>
                                    <Link to={`/update/${e.id}`}>
                                        <button className='btn btn-outline-primary me-2'>
                                            Edit <MdOutlineModeEditOutline />
                                        </button>
                                    </Link>
                                    <Link to={`/read/${e.id}`}>
                                        <button className='btn btn-outline-info me-2'>
                                            Read <IoReaderOutline />
                                        </button>
                                    </Link>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
};

export default Home;
