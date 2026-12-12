import { useState, useEffect } from "react";
import api from "../api/axios";
import { useNavigate } from "react-router";
export default function Checkout() {
    const userId = localStorage.getItem("userId");
    const [address, setAddress] = useState([]);
    const [selectAdress, setSelectAddress] = useState(null);
    const [cart, setCart] = useState(null);
    const navigate = useNavigate();
    useEffect(() => {
        if (!userId) {
            navigate("/");
            return;
        }
        api.get(`/cart/${userId}`).then((res) => setCart(res.data));
        api.get(`/address/${userId}`).then((res) => {
            //    setAddress(res.data)
            //    setSelectAddress(res.data[0]); // default to first address
            if (res.data.length === 0) {
                navigate("/checkout-address");
                return;
            }

            setAddress(res.data);
            setSelectAddress(res.data[0]);
        });

    }, [])
    if (!cart) {
        return <div>Loading...</div>
    }

    const total = cart.items.reduce(
        (sum, i) => sum + i.quantity * i.productId.price, 0
    )

    const placeOrder = async () => {
        if (!selectAdress) {
            alert("Please select address");
            return;
        }

        const res = await api.post("/order/place", {
            userId,
            address: selectAdress,
        });

        navigate(`/order-sucess/${res.data.orderId}`);
    };


    return (
        <div className="max-4-xl mx-auto p-6">
            <h1 className="text-2xl font-bold mb-4 text-[#064E36]">Checkout</h1>
            <h2 className="font-semibold mb-2 ">Select Address</h2>
            <button
                onClick={() => navigate("/checkout-address")}
                className="bg-[#064E36] text-white p-3 rounded-xl mb-4 hover:bg-[#043B29]">
                + Add New Address
            </button>
            {
                address.map((addr) => (
                    <label key={addr._id} className="block border p-3 rounded cursor-pointer">
                        <input type="radio"
                            name="address"
                            checked={selectAdress?._id === addr._id}
                            onChange={() => setSelectAddress(addr)}
                            className="mr-2"
                        />
                        <strong>{addr.fullName}</strong>
                        <p className="text-sm">
                            {addr.addressLine},{addr.city},{addr.state} - {addr.pincode}
                        </p>
                        <p className="text-sm">{addr.phone}</p>
                    </label>
                ))
            }
            <h2 className="font-semibold mb-2">Order Summary</h2>
            <p>Total Amount : ${total}</p>
            <button onClick={placeOrder}
                className="mt-4 w-full bg-[#064E36] text-white p-3 rounded-xl hover:bg-[#043B29] ">
                Place Order(COD)

            </button>
        </div>

    )

}
