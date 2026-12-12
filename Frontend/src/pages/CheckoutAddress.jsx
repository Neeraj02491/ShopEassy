import { useState } from "react";
import api from "../api/axios";
import { useNavigate } from "react-router";

export default function CheckoutAddress() {
    const userId = localStorage.getItem("userId");
    const navigate = useNavigate();

    const [form, setForm] = useState({
        fullName: "",
        phone: "",
        addressLine: "",
        city: "",
        state: "",
        pincode: ""
    });

    const handleChange = (e) => {
        setForm({
            ...form,
            [e.target.name]: e.target.value
        });
    };

    const saveAddress = async (e) => {
        e.preventDefault();

        await api.post("/address/add", {
            ...form,
            userId,
        });

        navigate("/checkout");
    };

    return (
        <div className="min-h-screen bg-[#FAF7F0] py-12 px-4">

            <div className="max-w-xl mx-auto bg-white p-6 md:p-10 rounded-2xl shadow-lg border border-[#F5E8D5]">

                <h1 className="text-3xl font-bold text-[#022C22] mb-2">
                    Delivery Address
                </h1>

                <p className="text-gray-500 mb-5">
                    Enter your details to receive your order.
                </p>

                <form onSubmit={saveAddress} className="space-y-3">

                    {Object.keys(form).map((key) => (
                        <input
                            key={key}
                            name={key}
                            placeholder={key === "addressLine" ? "House No. / Street / Area" : key.charAt(0).toUpperCase() + key.slice(1)}
                            value={form[key]}
                            onChange={handleChange}
                            required
                            className="w-full p-3.5 border border-gray-200 rounded-lg outline-none focus:border-[#064E3B] focus:ring-2 focus:ring-[#064E3B]/10 transition"
                        />
                    ))}

                    <button
                        type="submit"
                        className="w-full bg-[#064E3B] hover:bg-[#022C22] text-white font-semibold p-4 rounded-xl transition duration-300"
                    >
                        Save Address
                    </button>

                </form>

            </div>

        </div>
    );
}
