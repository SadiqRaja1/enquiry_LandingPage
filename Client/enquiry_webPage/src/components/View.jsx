import React, { useEffect, useState } from 'react'
import axios from "axios";
import { useNavigate } from 'react-router-dom';

const View = () => {

    const navigate = useNavigate();
    const [allQuery, setAllQuery] = useState([]);
    const token = localStorage.getItem("token");

    const fetchData = async () => {
        const response = await axios.get("http://localhost:8080/publicPost/all",
            {
                headers: {
                    Authorization: token
                }
            }
        );
        setAllQuery(response.data.allQueryData);
    }
    console.log(allQuery);
    useEffect(() => {
        fetchData();
    }, []);

    const handleDelete = async (id) => {

        try {
            const res = await axios.delete(`http://localhost:8080/del/${id}`,
                {
                headers: {
                    Authorization: token
                }
            }
            )
            alert("query deleted");
            fetchData();
        } catch (err) {
            console.error(err);
        }
    }

    const handleEdit = async (id) => {
        try {
            navigate(`/preview/${id}`);
        } catch (err) {
            console.error(err);
        }
    }

    return (
        <div className="overflow-x-auto px-4">
            <table className="table-auto w-full text-white border border-gray-700 mt-3">
                <thead className="bg-[#1e1e1e]">
                    <tr>
                        <th className="p-3 border border-gray-700">Name</th>
                        <th className="p-3 border border-gray-700">Email</th>
                        <th className="p-3 border border-gray-700">Contact</th>
                        <th className="p-3 border border-gray-700">Query</th>
                        <th className="p-3 border border-gray-700">Action</th>
                    </tr>
                </thead>

                <tbody>
                    {allQuery.map((item) => (
                        <tr key={item._id} className="hover:bg-[#2a2a2a]">
                            <td className="p-3 border border-gray-700">{item.name}</td>
                            <td className="p-3 border border-gray-700">{item.email}</td>
                            <td className="p-3 border border-gray-700">{item.contactNumber}</td>
                            <td className="p-3 border border-gray-700">{item.query}</td>
                            <td className="border border-gray-700 text-center space-x-2">
                                <button
                                    className="mt-2  bg-blue-500 hover:bg-blue-700 px-4 py-1 text-white rounded "
                                    onClick={() => handleEdit(item._id)}
                                >
                                    Edit
                                </button>
                                <button
                                    className="mt-2 mb-2 bg-red-500 hover:bg-red-700 px-3 py-1 text-white rounded"
                                    onClick={() => handleDelete(item._id)}
                                >
                                    Delete
                                </button>
                            </td>

                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    )
}

export default View