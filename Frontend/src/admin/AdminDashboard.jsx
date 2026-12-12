
import { useEffect, useState } from "react";
import { useNavigate } from "react-router";
import api from "../api/axios";

export default function AdminDashboard() {

    const navigate = useNavigate();

    const [stats, setStats] = useState({
        totalOrders: 0,
        totalProducts: 0,
        totalUsers: 0,
        totalRevenue: 0
    });

    const fetchStats = async () => {
        const token = localStorage.getItem("token");

        const res = await api.get("/analytics", {
            headers: {
                Authorization: `Bearer ${token}`
            }
        });

        setStats(res.data);
    };

    useEffect(() => {
        fetchStats();
    }, []);

return (
    <div className="min-h-screen bg-[#F8F5F0] text-[#064E36] p-6 md:p-10">

        <div className="max-w-6xl mx-auto">

            {/* Dashboard Heading */}
            <div className="mb-10">
                <h1 className="text-3xl md:text-4xl font-bold mb-2">
                    🛍️ Admin Dashboard
                </h1>

                <p className="text-gray-500 text-lg">
                    Welcome back, Admin!
                </p>
            </div>

            {/* Statistics Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-12">

                <div className="bg-white p-8 rounded-xl text-center border border-[#E8E4DC] shadow-sm">
                    <h2 className="text-gray-600 font-semibold">
                        Total Orders
                    </h2>
                    <p className="text-5xl font-bold text-[#064E36] mt-8">
                        {stats.totalOrders}
                    </p>
                </div>

                <div className="bg-white p-8 rounded-xl text-center border border-[#E8E4DC] shadow-sm">
                    <h2 className="text-gray-600 font-semibold">
                        Total Products
                    </h2>
                    <p className="text-5xl font-bold text-[#064E36] mt-8">
                        {stats.totalProducts}
                    </p>
                </div>

                <div className="bg-white p-8 rounded-xl text-center border border-[#E8E4DC] shadow-sm">
                    <h2 className="text-gray-600 font-semibold">
                        Total Users
                    </h2>
                    <p className="text-5xl font-bold text-[#064E36] mt-8">
                        {stats.totalUsers}
                    </p>
                </div>

                <div className="bg-white p-8 rounded-xl text-center border border-[#E8E4DC] shadow-sm">
                    <h2 className="text-gray-600 font-semibold">
                        Total Revenue
                    </h2>
                    <p className="text-4xl font-bold text-[#064E36] mt-8">
                        ₹{stats.totalRevenue}
                    </p>
                </div>

            </div>

            {/* Administrative Controls */}
            <div className="bg-white p-6 md:p-10 rounded-xl border border-[#E8E4DC] shadow-sm">

                <h2 className="text-2xl font-bold text-[#064E36] mb-8">
                    Administrative Controls
                </h2>

                <div className="flex flex-wrap gap-5">

                    <button
                        onClick={() => navigate("/admin/add")}
                        className="bg-[#064E36] hover:bg-[#043B29] text-white font-bold px-7 py-4 rounded-lg transition"
                    >
                        + Add Product
                    </button>

                    <button
                        onClick={() => navigate("/admin/products")}
                        className="bg-[#E8C5AD] hover:bg-[#DDB49A] text-[#064E36] font-bold px-7 py-4 rounded-lg transition"
                    >
                        📦 Manage Products
                    </button>

                    <button
                        onClick={() => navigate("/admin/orders")}
                        className="bg-[#E8C5AD] hover:bg-[#DDB49A] text-[#064E36] font-bold px-7 py-4 rounded-lg transition"
                    >
                        🚚 Manage Orders
                    </button>

                    <button
                        onClick={() => navigate("/admin/users")}
                        className="bg-[#E8C5AD] hover:bg-[#DDB49A] text-[#064E36] font-bold px-7 py-4 rounded-lg transition"
                    >
                        👥 Users Directory
                    </button>

                </div>

            </div>

        </div>

    </div>
);
}
