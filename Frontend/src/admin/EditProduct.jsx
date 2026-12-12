import { useState, useEffect } from "react";
import api from "../api/axios";
import { useNavigate, useParams } from "react-router";

export default function EditProduct() {
    const { id } = useParams();
    const navigate = useNavigate();
    const [form, setForm] = useState({
        title: "",
        description: "",
        price: "",
        image: "",
        category: "",
        stock: "",
    });
    const [image, setImage] = useState(null);

    const allowedFields = ["title", "description", "price", "image", "category", "stock"];

    const loadProduct = async () => {
        const res = await api.get("/products");
        const product = res.data.find((p) => p._id === id);
        setForm(product);
    };
    useEffect(() => {
        loadProduct();
    }, []);

    const handleChange = (e) => {
        setForm({
            ...form,
            [e.target.name]: e.target.value
        });
    };

    // const handleSubmit = async (e) => {
    //     e.preventDefault();
    //     await api.put(`/products/update/${id}`, form);
    //     alert("Product updated successfully!");
    //     navigate("/admin/products");
    // };

const handleSubmit = async (e) => {
    e.preventDefault();

    const formData = new FormData();

    Object.keys(form).forEach((key) => {
        if (key !== "image") {
            formData.append(key, form[key]);
        }
    });

    if (image) {
        formData.append("image", image);
    }

    const token = localStorage.getItem("token");

    await api.put(`/products/update/${id}`, formData, {
        headers: {
            Authorization: `Bearer ${token}`
        }
    });

    alert("Product updated successfully!");
    navigate("/admin/products");
};

    return (
        <div className="max-w-lg mx-auto mt-10 bg-[#FBF9F6] p-6 shadow rounded">
            <h2 className="text-2xl font-bold mb-6 text-[#064E36]">Edit Product</h2>
            <form onSubmit={handleSubmit} className="space-y-3">
                {/* {
                    allowedFields.map((key) => (
                        <input
                            key={key}
                            name={key}
                            value={form[key]}
                            
                            onChange={handleChange}
                            placeholder={key}
                            className="w-full p-2 border border-gray-300 rounded"
                        />
                    ))
                } */}/
                {
                    allowedFields.map((key) => (
                        <input
                            key={key}
                            name={key}
                            type={key === "image" ? "file" : "text"}
                            value={key === "image" ? undefined : form[key]}
                            onChange={(e) =>
                                key === "image"
                                    ? setImage(e.target.files[0])
                                    : handleChange(e)
                            }
                            placeholder={key}
                            className="w-full p-2 border border-gray-300 rounded"
                        />
                    ))
                }

                <button type="submit" className="w-full bg-[#064E36] text-white font-semibold p-3 rounded-lg hover:bg-[#043B29] transition">
                    Update Product
                </button>
            </form>
        </div>
    )
}