
import { useEffect, useState, useContext } from "react";
import { AuthContext } from "../context/AuthContext.jsx";
import api from "../api/axios";

const AdminOrders = () => {

    const { user } = useContext(AuthContext);
    const [orders, setOrders] = useState([]);

    useEffect(() => {
        const fetchOrders = async () => {
            try {
                const res = await api.get("/order/all", {
                    headers: {
                        Authorization: `Bearer ${user.token}`
                    }
                });

                setOrders(res.data);
                console.log("Orders Data:", res.data);

            } catch (error) {
                console.log(error);
            }
        };

        if (user?.token) {
            fetchOrders();
        }

    }, [user]);

    return (
        <div className="max-w-6xl mx-auto p-6">

            <h1 className="text-2xl font-bold mb-6 text-[#064E36]">
                Manage Orders
            </h1>

            <div className="overflow-x-auto">

                <table className="w-full border-collapse">

                    <thead>
                        <tr className="border-b bg-gray-100">
                            <th className="p-3 text-left">ORDER ID</th>
                            <th className="p-3 text-left">CUSTOMER</th>
                            <th className="p-3 text-left">TOTAL</th>
                            <th className="p-3 text-left">DATE</th>
                        </tr>
                    </thead>

                    <tbody>
                        {orders.map((order) => (
                            <tr key={order._id} className="border-b">

                                <td className="p-3">
                                    {order._id.substring(0, 8)}...
                                </td>

                                <td className="p-3">
                                    {order.userId?.name || "Deleted User"}
                                </td>

                                <td className="p-3">
                                    ₹{order.totalAmount}
                                </td>

                                <td className="p-3">
                                    {new Date(order.createdAt).toLocaleDateString()}
                                </td>

                            </tr>
                        ))}
                    </tbody>

                </table>

                {orders.length === 0 && (
                    <p className="text-center p-5 text-[#064E36]">
                        No orders found
                    </p>
                )}

            </div>

        </div>
    );
};

export default AdminOrders;
