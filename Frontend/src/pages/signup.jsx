import { useState } from "react";
import api from '../api/axios';
import { useNavigate, Link } from "react-router";
export default function Signup() {

    const navigate = useNavigate();

    const [form, setform] = useState({
        name: '',
        email: '',
        password: ''
    });
    const [msg, setmsg] = useState('');


    const handleChange = (e) => {
        setform({
            ...form,
            [e.target.name]: e.target.value
        })

    }

    const handlesubmit = async (e) => {
        e.preventDefault();
        if (!form.email.includes("@") || !form.email.includes(".")) {
            setmsg("Please enter a valid email address");
            return;
        }


        try {
            await api.post('/auth/signup', form);

            alert("Signup Successfully!");

            navigate("/login");

        } catch (error) {
            setmsg(error.response?.data?.message || "An error occurred");
        }
    }

    return (
        <div className="flex items-center justify-center min-h-screen bg-[#F8F5F0] px-4">

            <div className="bg-white p-8 rounded-xl shadow-md border border-[#E8E4DC] w-full max-w-sm">

                <h2 className="text-2xl font-bold text-center mb-6 text-[#064E36]">
                    Create Account
                </h2>

                {msg && (
                    <div className="text-sm text-red-600 font-medium mb-4 text-center">
                        {msg}
                    </div>
                )}

                <form onSubmit={handlesubmit} className="space-y-4">

                    <input
                        name='name'
                        placeholder='Enter your name'
                        value={form.name}
                        onChange={handleChange}
                        className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:border-[#064E36] focus:ring-1 focus:ring-[#064E36]"
                        required
                    />

                    <input
                        name="email"
                        type="text"
                        placeholder="Enter your email"
                        value={form.email}
                        onChange={handleChange}
                        className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:border-[#064E36] focus:ring-1 focus:ring-[#064E36]"
                        required
                    />
                    <input
                        name='password'
                        type='password'
                        placeholder='Password'
                        value={form.password}
                        onChange={handleChange}
                        className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:border-[#064E36] focus:ring-1 focus:ring-[#064E36]"
                        required
                    />

                    <button
                        type="submit"
                        className="w-full bg-[#064E36] text-white py-3 px-4 rounded-xl hover:bg-[#043B29] transition-colors">
                        Sign Up
                    </button>

                    <div className="text-center mt-4 text-sm">
                        <p className="text-gray-600">
                            Already have an account?
                            <Link
                                to="/login"
                                className="text-[#064E36] font-bold ml-1"
                            >
                                Login
                            </Link>
                        </p>
                    </div>

                </form>
            </div>
        </div>
    )


}
