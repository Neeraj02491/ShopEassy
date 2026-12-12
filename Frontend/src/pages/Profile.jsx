import { useEffect, useState, useContext } from "react";
import { AuthContext } from "../context/AuthContext";
import { useNavigate, Link } from "react-router";
import api from "../api/axios";

const Profile = () => {
    const { user, logout } = useContext(AuthContext);
    const navigate = useNavigate();

    const [orders, setOrders] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        if (!user) {
            navigate("/login");
            return;
        }

        const fetchMyOrders = async () => {
            try {
                const res = await api.get("/order/my", {
                    headers: {
                        Authorization: `Bearer ${user.token}`
                    }
                });

                setOrders(Array.isArray(res.data) ? res.data : []);

            } catch (error) {
                console.log(error);
                setOrders([]);

            } finally {
                setLoading(false);
            }
        };

        fetchMyOrders();

    }, [user, navigate]);

    const handleLogout = () => {
        logout();
        navigate("/login");
    };

    if (!user) return null;

 
return (
    <div className="max-w-5xl mx-auto my-10 p-6 bg-[#F8F5F0] rounded-xl">

        {/* User Profile */}
        <div className="flex justify-between items-center border-b border-[#E8E4DC] pb-6 mb-6">

            <div>
                <h2 className="text-3xl font-bold mb-3 text-[#064E36]">
                    My Profile
                </h2>

                <p className="text-gray-600 mb-2">
                    Name: {user.name}
                </p>

                <p className="text-gray-600 mb-3">
                    Email: {user.email}
                </p>

            </div>

            <button
                onClick={handleLogout}
                className="bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded-lg"
            >
                Logout
            </button>

        </div>

        {/* Order History */}
        <h3 className="text-2xl font-bold text-[#064E36] mb-5">
            Order History
        </h3>

        {loading ? (
            <p className="text-gray-600">
                Fetching your orders...
            </p>
        ) : orders.length === 0 ? (

            <div className="bg-white border border-[#E8E4DC] p-6 rounded-xl text-center">

                <p className="text-gray-600 mb-4">
                    You haven't placed any orders yet.
                </p>

                <Link
                    to="/"
                    className="bg-[#064E36] hover:bg-[#043B29] text-white px-5 py-2 rounded-lg inline-block"
                >
                    Start Shopping
                </Link>

            </div>

        ) : (

            <div className="grid gap-5">

{orders.map(order => (

    <div
        key={order._id}
        className="bg-white p-5 rounded-xl border border-[#E8E4DC]"
    >

        {/* Product Images */}
        <div className="flex flex-wrap gap-4 mb-4">

            {order.items?.map((item) => (
                <div key={item._id} className="flex items-center gap-3">

                    <img
                        src={item.productId?.imageUrl || item.productId?.image}
                        alt={item.productId?.title}
                        className="w-20 h-20 object-contain bg-[#F0F0ED] rounded-lg"
                    />

                    <div>
                        <p className="font-semibold text-[#064E36]">
                            {item.productId?.title}
                        </p>

                        <p className="text-sm text-gray-600">
                            Quantity: {item.quantity}
                        </p>
                    </div>

                </div>
            ))}

        </div>

        {/* Order Details */}
        <div className="flex flex-wrap justify-between gap-4">

            <div>
                <p className="text-gray-500 text-sm">
                    Order ID: {order._id}
                </p>

                <p className="text-gray-500 text-sm mt-2">
                    Placed On: {new Date(order.createdAt).toLocaleDateString()}
                </p>

                <p className="mt-2 text-gray-700">
                    Total: <span className="text-[#064E36] font-bold">
                        ₹{order.totalAmount?.toFixed(2)}
                    </span>
                </p>

                <p className="text-gray-600 mt-2">
                    Payment: {order.paymentMethod}
                </p>
            </div>

            <div>
                <span className="bg-[#E8C5AD] text-[#064E36] px-4 py-2 rounded-full">
                    {order.status}
                </span>
            </div>

        </div>

    </div>                
))}

            </div>

        )}

    </div>
);
}

export default Profile;

