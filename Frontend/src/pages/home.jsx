import { useState, useEffect } from "react";
import api from "../api/axios";
import { Link } from "react-router";
import ProductCard from "../components/ProductCard";
import { House, Shirt, Smartphone, Laptop, Footprints, Sparkles, Armchair, ShoppingBag, Sofa, BookOpen } from "lucide-react";

export default function Home() {

    // for image update
    const images = [
        "/banners/Banner1.jpg",
        "/banners/Banner2.jpg",
        "/banners/banner.jpg",
        "/banners/Banner3.jpg",
        "/banners/Banner4.jpg",
        "/banners/Banner5.jpg"
    ];

    const [current, setCurrent] = useState(0);
    useEffect(() => {
        const interval = setInterval(() => {
            setCurrent((prev) => (prev + 1) % images.length);
        }, 3000);

        return () => clearInterval(interval);
    }, []);

    const [Products, setProducts] = useState([]);
    const [Search, setSearch] = useState("");
    const [Category, setCategory] = useState("")

    const loadProducts = async () => {
        const res = await api.get(`/products?search=${Search}&category=${Category}`);

        if (Search || Category) {
            setProducts(res.data);
        } else {
            setProducts(res.data.slice(0, 8));
        }
    };
    useEffect(() => {
        const handleSearch = (e) => {
            setSearch(e.detail);
        };

        window.addEventListener("searchUpdated", handleSearch);

        return () => {
            window.removeEventListener("searchUpdated", handleSearch);
        };
    }, []);

    useEffect(() => {
        loadProducts();
    }, [Search, Category]);

    const addToCart = async (productId) => {

        const userId = localStorage.getItem("userId");

        console.log("LOGIN USER:", userId);
        console.log("ADD TO CART FUNCTION CALLED");

        if (!userId) {
            alert("Please log in to add items to your cart.");
            return;
        }

        const res = await api.post(`/cart/add`, { userId, productId });

        const total = res.data.cart.items.reduce(
            (sum, item) => sum + item.productId.price * item.quantity, 0
        );

        localStorage.setItem("cartCount", total);
        window.dispatchEvent(new Event("cartUpdated"));

        alert("Your item has been added to your cart!");
    };
    const categories = [
        { name: "For You", icon: House, value: "" },
        { name: "Fashion", icon: Shirt, value: "Fashion" },
        { name: "Mobiles", icon: Smartphone, value: "Mobiles" },
        { name: "Electronics", icon: Laptop, value: "Electronics" },
        { name: "Footwear", icon: Footprints, value: "Footwear" },
        { name: "Beauty", icon: Sparkles, value: "Beauty" },
        { name: "Home", icon: Armchair, value: "Home" },
        { name: "Accessories", icon: ShoppingBag, value: "Accessories" },
        { name: "Furniture", icon: Sofa, value: "Furniture" },
        { name: "Books", icon: BookOpen, value: "Books" }
    ];


    return (
        <div className="p-6 bg-[#F8F5F0]">

            {/* Banner - No Changes */}
            {!Search && (
                <>
                    <div className="w-[92%] mx-auto h-90 overflow-hidden mb-8 bg-white rounded-xl ">
                        <img
                            src={images[current]}
                            alt="Banner"
                            className="w-full h-full object-fill rounded-xl" />
                    </div>

                    {/* Category Navigation */}
                    <div className="w-full mb-8">
                        <div className="grid grid-cols-5 md:grid-cols-10 gap-3">
                            {categories.map((category, index) => {
                                const Icon = category.icon;
                                const active = Category === category.value;
                                return (
                                    <div
                                        key={index}
                                        onClick={() => setCategory(category.value)}
                                        className="flex flex-col items-center cursor-pointer group"
                                    >
                                        <div className={`w-14 h-14 md:w-16 md:h-16 rounded-2xl flex items-center justify-center transition-all duration-300 ${active
                                                ? "bg-[#064E36] text-white shadow-lg scale-105"
                                                : "bg-white text-[#064E36] shadow-sm group-hover:bg-[#E5EFE8] group-hover:-translate-y-1"
                                            }`}
                                        >

                                            <Icon size={26} strokeWidth={1.8} />
                                        </div>
                                        <span className={`text-xs md:text-sm mt-2 text-center whitespace-nowrap ${active
                                                ? "font-bold text-[#064E36]"
                                                : "font-medium text-gray-600"
                                            }`}
                                        >
                                            {category.name}
                                        </span>

                                    </div>
                                );
                            })}

                        </div>
                    </div>
                </>
            )}
            {/* Product Grid */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-5 ">
                {Products.map((product) => (
                    <ProductCard
                        key={product._id}
                        product={product}
                        addToCart={addToCart}
                    />
                ))}
            </div>
        </div>
    )

}