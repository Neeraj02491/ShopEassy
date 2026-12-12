import { Link, useNavigate } from "react-router";
import { useEffect, useState } from "react";
import api from "../api/axios";
import { useContext } from "react";
import { AuthContext } from "../context/AuthContext.jsx";


export default function Navbar() {
    const [search, setSearch] = useState("");
    const navigate = useNavigate();
    const { user, logout } = useContext(AuthContext);
    const userId = user?.id;
    const [cartCount, setCartCount] = useState(0);
    // const userId = localStorage.getItem("userId")

    const handleSearch = (e) => {
        const value = e.target.value;
        setSearch(value);

        window.dispatchEvent(
            new CustomEvent("searchUpdated", {
                detail: value
            })
        );
    };
    useEffect(() => {
        const loadCart = async () => {
            if (!userId) return setCartCount(0);
            const res = await api.get(`/cart/${userId}`);
            const total = res.data?.items?.reduce(
                (sum, item) => sum + item.quantity, 0
            ) || 0;

            setCartCount(total);
            setCartCount(total);
        }
        loadCart();
        window.addEventListener("cartUpdated", loadCart);

        return () => {
            window.removeEventListener("cartUpdated", loadCart)
        }
    }, [userId]);

    const handleLogout = () => {
        logout();
        setCartCount(0);
        navigate("/login");
    }
    return (
        <nav className="bg-white shadow-md border-b border-[#E8E4DC] px-8 py-4 flex justify-between items-center gap-6">
            <Link to="/" className="flex items-center ml-4">
                <img
                    src="/logo/shopEassy.png"
                    alt="ShopEassy"
                    className="h-12 w-auto object-contain scale-200"
                />
            </Link>            
            {user?.role === "admin" && (
                <Link
                    to="/admin"
                    className="text-lg font-semibold text-[#064E36] whitespace-nowrap"
                >
                    Admin Panel
                </Link>
            )}
            <Link to="/" className="text-lg font-medium text-[#064E36] hover:text-[#B87952]">
                Home
            </Link>

            <div className="flex items-center bg-[#F0F0ED] border border-gray-200 focus-within:border-[#064E36] rounded-full px-5 py-3 w-full max-w-2xl min-w-0 transition-all">

                <span className="text-gray-500 text-lg mr-3">
                    🔍︎
                </span>

                <input
                    type="text"
                    placeholder="Search for products, brands and more..."
                    value={search}
                    onChange={handleSearch}
                    className="w-full bg-transparent outline-none text-gray-800 text-sm placeholder:text-gray-400"
                />

            </div>

            <div className="flex gap-5 items-center text-[#064E36]">

                <Link to='/cart' className="relative text-2xl mr-3">
                    🛒
                    {
                        cartCount > 0 && (
                            <span className="absolute -top-2 -right-3 bg-red-500 text-white rounded-full text-xs w-5 h-5 flex items-center justify-center">
                                {cartCount}
                            </span>
                        )
                    }
                </Link>

                {
                    !userId ? (
                        <>
                            <Link to="/login" className="text-lg font-medium hover:text-[#B87952]">
                                Login
                            </Link>

                            <Link to="/signup" className="text-lg bg-[#064E36] text-white px-5 py-2 rounded-full hover:bg-[#043B29]">
                                Signup
                            </Link>
                        </>
                    ) : (
                        <>
                            <Link to="/profile" className="text-lg font-medium text-[#064E36] hover:text-[#B87952] mr-2">
                                My Profile
                            </Link>

                            <button
                                onClick={handleLogout}
                                className="text-lg bg-[#064E36] text-white px-5 py-2 rounded-full hover:bg-[#043B29]"
                            >
                                Logout
                            </button>
                        </>
                    )
                }

            </div>
        </nav>
    )

}