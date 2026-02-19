import React, { useState, useEffect } from 'react'
import { useParams } from 'react-router-dom'
import axios from "axios"
import { useNavigate } from 'react-router-dom';

const Edit = () => {

    const navigate = useNavigate();
    const token = localStorage.getItem("token");

    const { id } = useParams();
    const [formData, setformData] = useState({
        name: "",
        email: "",
        contactNumber: "",
        query: "",
    });

    const fetchData = async () => {
        try {
            const response = await axios.get(`http://localhost:8080/edit/${id}`,
                {
                    headers: {
                        Authorization: token
                    }
                }
            );
            setformData(response.data.response);
            console.log(response.data.response);
        } catch (error) {
            console.error(`Something went wrong error:${error}`);
        }
    };

    const handleChange = (e) => {
        const { name, value } = e.target;
        setformData((prev) => ({
            ...prev,
            [name]: value,
        }))
    }

    const handleSubmit = async (e) => {
        e.preventDefault();

        try {
            await axios.put(`http://localhost:8080/edit/${id}`,
                formData,
                {
                    headers: {
                        Authorization: token
                    }
                }
            );
            alert("Updated successfully");
            navigate("/view");
        } catch (error) {
            console.error(error);
        }
    };


    useEffect(() => {
        fetchData();

    }, [])


    return (
        <>
            <section id="contact" className="flex flex-col items-center justify-center text-white min-h-screen pb-3 px-3">
                <h4 className='text-2xl mb-8'>Edit Form</h4>
                <form className="w-full max-w-lg bg-[#1e1e1e] p-8 rounded-2xl shadow-lg space-y-6">

                    {/* Full Name */}
                    <div>
                        <label htmlFor="name" className="block text-lg font-semibold mb-2">
                            Full Name
                        </label>
                        <input
                            type="text"
                            id="name"
                            name='name'
                            value={formData.name}
                            onChange={handleChange}
                            placeholder="Enter your full name"
                            className="w-full p-3 rounded-lg bg-[#2a2a2a] text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500"
                        />
                    </div>


                    <div className="block sm:flex sm:gap-9">
                        {/* Email */}
                        <div>
                            <label htmlFor="email" className="block text-lg font-semibold mb-2">
                                Email
                            </label>
                            <input
                                type="email"
                                id="email"
                                name='email'
                                value={formData.email}
                                onChange={handleChange}
                                placeholder="Enter email address"
                                className="w-full p-3 rounded-lg bg-[#2a2a2a] text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500"
                            />
                        </div>

                        {/* Contact Number */}
                        <div>
                            <label htmlFor="contactNumber" className="block text-lg font-semibold mb-2">
                                Contact Number
                            </label>
                            <input
                                type="tel"
                                id="contactNumber"
                                name='contactNumber'
                                value={formData.contactNumber}
                                onChange={handleChange}
                                maxLength="10"
                                placeholder="Enter contact number"
                                className="w-full p-3 rounded-lg bg-[#2a2a2a] text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500"
                            />
                        </div>
                    </div>


                    {/* Query */}
                    <div>
                        <label htmlFor="query" className="block text-lg font-semibold mb-2">
                            Query
                        </label>
                        <textarea
                            id="query"
                            name='query'
                            value={formData.query}
                            onChange={handleChange}
                            rows="5"
                            placeholder="Write your query..."
                            className="w-full p-3 rounded-lg bg-[#2a2a2a] text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500"
                        ></textarea>
                    </div>

                    {/* Submit Button */}
                    <button
                        type="submit"
                        onClick={handleSubmit}
                        className="w-full py-3 bg-blue-600 hover:bg-blue-700 text-white text-lg font-bold rounded-lg transition"
                    >
                        Update
                    </button>
                </form>
            </section>
        </>
    )
}

export default Edit