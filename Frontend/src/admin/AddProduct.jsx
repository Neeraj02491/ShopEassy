import { useState } from "react";
import api from "../api/axios";
import { useNavigate } from "react-router";

export default function AddProduct() {

    const [form, setForm] = useState({
        title: "",
        description: "",
        price: "",
        image: "",
        category: "",
        stock: "",
    });

    const navigate = useNavigate();

    const handleChange = (e) => {
        setForm({
            ...form,
            [e.target.name]: e.target.value
        });
    };

    // ***** yha ka code neeraj 
    // const handleSubmit = async (e) => {
    //     e.preventDefault();
    //     try{
    //         await api.post("/products/add", form);
    //         alert("Product added successfully!");
    //         navigate("/admin/products");

    //     }catch (error) {
    //         console.error("Error adding product:", error);
    //     }   
    // }

    // replace with-----

    // 
    const handleSubmit = async (e) => {
        e.preventDefault();

        try {
            const data = new FormData();

            Object.keys(form).forEach((key) => {
                data.append(key, form[key]);
            });

            const token = localStorage.getItem("token");

            await api.post("/products/add", data, {
                headers: {
                    Authorization: `Bearer ${token}`
                }
            });

            alert("Product added successfully!");
            navigate("/admin/products");

        } catch (error) {
            console.error("Error adding product:", error);
        }
    };


    return (

        <div className="max-w-lg mx-auto mt-10 bg-[#FBF9F6] p-6 shadow rounded">
            <h2 className="text-2xl  text-[#064E36] font-bold mb-6">Add New Product</h2>
            <form onSubmit={handleSubmit} className="space-y-4" >
                {/* {
                    Object.keys(form).map((key) => (
                        // <input
                        //     key={key}
                        //     name={key}
                        //     value={form[key]}
                        //     onChange={handleChange}
                        //     placeholder={key}
                        //     className="w-full p-2 border border-gray-300 rounded"
                        // />
                    ))
                }
 */}


                {
                    Object.keys(form).map((key) => (
                        <input
                            key={key}
                            name={key}
                            type={key === "image" ? "file" : "text"}
                            required
                            onChange={key === "image"
                                ? (e) => setForm({ ...form, image: e.target.files[0] })
                                : handleChange
                            }
                            placeholder={key}
                            className="w-full p-2 border border-gray-300 rounded"
                        />
                    ))
                }
                <button type="submit" className="w-full bg-[#064E36] text-white font-semibold p-3 rounded-lg hover:bg-[#043B29] transition">
                    Add Product
                </button>
            </form>

        </div>
    )
}