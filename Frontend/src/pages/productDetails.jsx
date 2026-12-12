import { useState, useEffect } from "react";
import api from "../api/axios";
import { useParams } from "react-router";
import { useNavigate } from "react-router";

export default function ProductDetails() {
    const { id } = useParams();
    const [product, setProduct] = useState(null);
    const navigate = useNavigate();

    const loadProduct = async () => {
        const res = await api.get("/products");
        const p = res.data.find((item) => item._id === id);
        setProduct(p);
    };
    const addToCart = async () => {
        const userId = localStorage.getItem("userId");

        if (!userId) {
            alert("Please log in to add items to your cart.");
            return;
        }

        const res = await api.post("/cart/add", {
            userId,
            productId: product._id
        });

        const total = res.data.cart.items.reduce(
            (sum, item) => sum + item.productId.price * item.quantity, 0
        );

        localStorage.setItem("cartCount", total);
        window.dispatchEvent(new Event("cartUpdated"));

        alert("Your item has been added to your cart!");
    };
    const buyNow = async () => {
        const userId = localStorage.getItem("userId");

        if (!userId) {
            alert("Please log in to buy this product.");
            return;
        }

        navigate("/checkout-address", {
            state: { product }
        });
    };
    useEffect(() => {
        loadProduct();
    }, []);

    if (!product) {
        return <div className="p-10 text-center">Loading...</div>;
    }

    return (
        <div className="min-h-screen bg-[#FAF7F0] py-10 px-4">

            <div className="max-w-6xl mx-auto bg-white rounded-2xl shadow-lg border border-[#F5E8D5] flex flex-col md:flex-row overflow-hidden">

                {/* Product Image */}
                <div className="w-full md:w-1/2 bg-[#F5E8D5] p-8 flex items-center justify-center">
                    <img
                        src={product.imageUrl}
                        alt={product.title}
                        className="w-full h-80 md:h-125 object-contain hover:scale-105 transition duration-500"
                    />
                </div>

                {/* Product Details */}
                <div className="w-full md:w-1/2 p-6 md:p-12 flex flex-col justify-center">

                    <p className="text-[#064E3B] font-semibold uppercase tracking-widest text-sm mb-4">
                        {product.category}
                    </p>

                    <h1 className="text-3xl md:text-4xl font-bold text-[#022C22]">
                        {product.title}
                    </h1>

                    <div className="w-16 h-1 bg-[#064E3B] rounded-full mt-5 mb-6"></div>

                    <p className="text-gray-600 leading-7">
                        {product.description}
                    </p>

                    <p className="text-sm text-gray-500 mt-8">Price</p>

                    <p className="text-3xl font-semibold ">
                        ₹{product.price}
                    </p>

                    <div className="flex flex-col sm:flex-row gap-4 mt-8">
                        <button onClick={addToCart} className="px-8 py-4 bg-[#064E3B] hover:bg-[#022C22] text-white font-bold rounded-xl transition">
                            Add to Cart
                        </button>

                        <button onClick={buyNow} className="px-8 py-4 border-2 border-[#022C22] text-[#022C22] hover:bg-[#022C22] hover:text-white font-bold rounded-xl transition">
                            Buy Now
                        </button>
                    </div>

                    <div className="mt-10 pt-6 border-t border-[#F5E8D5] grid grid-cols-2 gap-4">
                        <div>
                            <p className="font-semibold text-[#022C22] text-sm">Free Delivery</p>
                            <p className="text-xs text-gray-500 mt-1">Across India</p>
                        </div>

                        <div>
                            <p className="font-semibold text-[#022C22] text-sm">Secure Payment</p>
                            <p className="text-xs text-gray-500 mt-1">Safe & Easy Checkout</p>
                        </div>
                    </div>

                </div>
            </div>
        </div>
    );
}
