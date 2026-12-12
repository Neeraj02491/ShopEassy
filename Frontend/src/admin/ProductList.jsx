import {useState,useEffect} from "react";
import api from "../api/axios";
import {Link} from "react-router";


export default function ProductList() {
    const [products, setProducts] = useState([]);

    const loadProducts = async () => {
        const response = await api.get("/products");
        setProducts(response.data);
    }

    // const deletedProduct = async (id) => {
    //     try {
    //         await api.delete(`/products/delete/${id}`);
    //         alert("Product deleted successfully!");
    //         loadProducts(); // Refresh the product list
    //     } catch (error) {
    //         console.error("Error deleting product:", error);
    //     }
    // };

const deletedProduct = async (id) => {
    try {
        const token = localStorage.getItem("token");

        await api.delete(`/products/delete/${id}`, {
            headers: {
                Authorization: `Bearer ${token}`
            }
        });

        alert("Product deleted successfully!");
        loadProducts();

    } catch (error) {
        console.error("Error deleting product:", error);
    }
};

    useEffect(() => {
        loadProducts();
    }, []);
return (
    <div className="max-w-4xl mx-auto mt-10 bg-[#FBF9F6] p-6 shadow rounded">
        <div className="flex justify-between items-center mb-6">
            <h2 className="text-2xl font-bold text-[#064E36]">Product List</h2>

            <Link to="/admin/add" className="bg-[#064E36] text-white px-4 py-2 rounded-lg hover:bg-[#043B29] transition">
                Add New Product
            </Link>
        </div>

        <table className="w-full border-collapse border border-gray-300">
            <thead>
                <tr className="bg-gray-100">
                    <th className="border border-gray-300 px-4 py-2">Title</th>
                    <th className="border border-gray-300 px-4 py-2">Price</th>
                    <th className="border border-gray-300 px-4 py-2">Stock</th>
                    <th className="border border-gray-300 px-4 py-2">Actions</th>
                </tr>
            </thead>

            <tbody>
                {products.map((product) => (
                    <tr key={product._id} className="text-center">
                        <td className="border border-gray-300 px-4 py-2">{product.title}</td>
                        <td className="border border-gray-300 px-4 py-2">{product.price}</td>
                        <td className="border border-gray-300 px-4 py-2">{product.stock}</td>

                        <td className="border border-gray-300 px-4 py-2">
                            <Link to={`/admin/products/edit/${product._id}`} className="bg-yellow-500 text-white px-2 py-1 rounded hover:bg-yellow-600 mr-2">
                                Edit
                            </Link>

                            <button onClick={() => deletedProduct(product._id)}
                                className="bg-red-500 text-white px-2 py-1 rounded hover:bg-red-600">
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