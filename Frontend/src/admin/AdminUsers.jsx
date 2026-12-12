
import { useEffect, useState, useContext } from "react";
import { AuthContext } from "../context/AuthContext.jsx";
import api from "../api/axios";

const AdminUsers = () => {

    const { user } = useContext(AuthContext);
    const [users, setUsers] = useState([]);

    useEffect(() => {
        const fetchUsers = async () => {
            try {
                const res = await api.get("/auth/users", {
                    headers: {
                        Authorization: `Bearer ${user.token}`
                    }
                });

                setUsers(res.data);

            } catch (error) {
                console.log(error);
            }
        };

        if (user?.token) {
            fetchUsers();
        }

    }, [user]);

    return (
        <div className="max-w-6xl mx-auto p-6">

            <h1 className="text-2xl font-bold mb-6 text-[#064E36]">
                Manage Users
            </h1>

            <div className="overflow-x-auto">

                <table className="w-full border-collapse">

                    <thead>
                        <tr className="border-b">
                            <th className="p-3 text-left">USER ID</th>
                            <th className="p-3 text-left">NAME</th>
                            <th className="p-3 text-left">EMAIL</th>
                            <th className="p-3 text-left">ROLE</th>
                        </tr>
                    </thead>

                    <tbody>
                        {users.map((item) => (
                            <tr key={item._id} className="border-b">

                                <td className="p-3">
                                    {item._id.substring(0, 8)}...
                                </td>

                                <td className="p-3">
                                    {item.name}
                                </td>

                                <td className="p-3">
                                    {item.email}
                                </td>

                                <td className="p-3">
                                    {item.role}
                                </td>

                            </tr>
                        ))}
                    </tbody>

                </table>

                {users.length === 0 && (
                    <p className="text-center p-5 text-[#064E36]">
                        No users found
                    </p>
                )}

            </div>

        </div>
    );
};

export default AdminUsers;
