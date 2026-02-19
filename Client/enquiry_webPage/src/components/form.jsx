import React, { useState } from 'react'
import { useNavigate } from "react-router-dom";
import axios from "axios";

const form = () => {
    const navigate = useNavigate();

    const [formData, setFormData] = useState({
        name: "",
        email: "",
        contactNumber: "",
        query: ""
    })

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData((prev) => ({
            ...prev,
            [name]: value,
        }))
    }

    const handleSubmit = async (e) => {
        e.preventDefault();

        try {
            console.log(formData);
            const response = await axios.post("http://localhost:8080/publicPost/new", formData);
            console.log("Data posted succesfully");
            alert("Enquiry submitted successfully");
            setFormData({
                name: "",
                email: "",
                contactNumber: "",
                query: ""
            });
        } catch (err) {
            console.error(`Someting went wrong : ${err}`)
        }
    }

    return (
        <section id="contact" className="flex flex-col items-center justify-center text-white min-h-screen pb-3 px-3">
            <h4 className='text-2xl mb-4'>We'd love to asist you.</h4>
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
                    Send your Query
                </button>
            </form>    
            <button 
                className='text-[#969393] cursor-pointer'
                onClick={()=> {
                    navigate("/login")
                }}
            >
                AdminLogin
            </button>
        </section>
    )
}

export default form