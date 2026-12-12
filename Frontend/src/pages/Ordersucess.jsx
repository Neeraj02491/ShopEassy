import { useParams, Link } from "react-router";

export default function OrderSucess() {
    const { id } = useParams();

    const goHome = () => {
        window.location.href = "/";
    };

    return (
        <div className="min-h-screen bg-gray-100">

            {/* Top Header */}
            <div className="bg-white shadow-sm px-8 py-5">
                <Link to="/" className="text-2xl font-bold text-gray-900">
                    Verma Store
                </Link>
            </div>

            {/* Center Card */}
            <div className="flex items-center justify-center px-4 py-16">

                <div className="bg-white w-full max-w-md p-8 rounded-xl shadow-lg text-center">

                    <div className="mx-auto w-20 h-20 bg-green-100 text-green-600 rounded-full flex items-center justify-center text-5xl mb-6">
                        ✓
                    </div>

                    <h1 className="text-2xl font-bold text-green-600">
                        Order Placed Successfully!
                    </h1>

                    <p className="mt-4 text-gray-600">
                        Thank you for shopping with us.
                    </p>

                    <div className="mt-5 bg-gray-100 p-4 rounded-lg">
                        <p className="text-sm text-gray-500">Your Order ID</p>
                        <p className="font-semibold break-all mt-1">{id}</p>
                    </div>

                    <button
                        onClick={goHome}
                        className="mt-7 w-full bg-[#064E36] hover:bg-[#043B29] text-white py-3 rounded-xl font-semibold"
                    >
                        Continue Shopping
                    </button>

                </div>

            </div>
        </div>
    );
}
