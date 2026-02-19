import axios from 'axios';
import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom';

const login = () => {

    const navigate = useNavigate();

    const [loginData, setLoginData] = useState({
        email: "",
        password: ""
    })

    const handleChange = (e) => {
        const { name, value } = e.target;
        setLoginData((prev) => ({
            ...prev,
            [name]: value,
        }))
    }

    const handleSubmit = async (e) => {
        e.preventDefault();
        try{
            const res = await axios.post(`http://localhost:8080/login/admin`, loginData);
            localStorage.setItem("token", res.data.token);
            alert("Successfully logged in");
            navigate("/view");
        }catch (err){
            console.log(err);
            alert(`Check your crediantial Login failed with error: ${err}`);
        }
    }
    return (
        <section id="contact" className="flex flex-col items-center justify-center text-white min-h-screen pb-3 px-3">
            <h4 className='text-2xl mb-8'>Enter your login detail</h4>
            <form className="w-full max-w-lg bg-[#1e1e1e] p-8 rounded-2xl shadow-lg space-y-6">

                <div>
                    <label htmlFor="email" className="block text-lg font-semibold mb-2">
                        Email Id
                    </label>
                    <input
                        type="email"
                        id="email"
                        name='email'
                        value={loginData.email}
                        onChange={handleChange}
                        placeholder="Enter your admin email id"
                        className="w-full p-3 rounded-lg bg-[#2a2a2a] text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                </div>

                <div>
                    <label htmlFor="password" className="block text-lg font-semibold mb-2">
                        Password
                    </label>
                    <input
                        type="password"
                        id="password"
                        name='password'
                        value={loginData.password}
                        onChange={handleChange}
                        placeholder="Enter your password"
                        className="w-full p-3 rounded-lg bg-[#2a2a2a] text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                </div>

                <button
                    type="submit"
                    onClick={handleSubmit}
                    className="w-full py-3 bg-blue-600 hover:bg-blue-700 text-white text-lg font-bold rounded-lg transition"
                >
                    Login
                </button>
            </form>
        </section>
    )
}

export default login