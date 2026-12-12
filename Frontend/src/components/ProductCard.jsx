
import { Link } from "react-router";

export default function ProductCard({ product, addToCart }) {
return (
    <div className="bg-white border border-[#E8E4DC] p-3 rounded-xl shadow-sm hover:shadow-lg transition-all duration-300">

        <Link to={`/products/${product._id}`}>

            <img
                src={product.imageUrl || product.image}
                alt={product.title}
                className="w-full h-40 object-contain bg-[#F0F0ED] rounded-lg p-2"
            />

            <h2 className="mt-3 font-semibold text-lg text-[#064E36]">
                {product.title}
            </h2>

            <p className="text-[#064E36] font-bold mt-1">
                ₹{product.price}
            </p>

        </Link>

        <button
            onClick={() => addToCart(product._id)}
            className="mt-3 w-full bg-[#064E36] text-white px-3 py-2 rounded-lg hover:bg-[#043B29] transition-all"
        >
            Add to Cart
        </button>

    </div>
);
}



