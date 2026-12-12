import { useState } from "react";
import api from '../api/axios';
import { useNavigate } from "react-router";
import { useContext } from "react";
import { AuthContext } from "../context/AuthContext.jsx";
import { Link } from "react-router";


export default function Login() {
  const [form, setform] = useState({
    email: '',
    password: ''
  });
  const [msg, setmsg] = useState('');

  const { login } = useContext(AuthContext);

  const navigate = useNavigate();

  const handleChange = (e) => {
    setform({
      ...form,
      [e.target.name]: e.target.value
    })
  }

  const handlesubmit = async (e) => {
    e.preventDefault();

    try {
      const res = await api.post('/auth/login', form);
      // console.log(res, 'data');
      console.log(res.data.user);
      console.log(res.data.user.role);

      //save the token in local storage
      localStorage.setItem('token', res.data.token);
      localStorage.setItem("userId", res.data.user.id);
      //  login(res.data.user);
      login({
        ...res.data.user,
        token: res.data.token
      });
      setmsg("Login successful");

      // redirect to home page after successful login
      setTimeout(() => {
        if (res.data.user.role === 'admin') {
          navigate('/admin');
        } else {
          navigate('/');
        }
      }, 1000);

    } catch (error) {
      setmsg(error.response?.data?.message || "An error occurred");
    }

  }

//   

return (
    <div className="flex items-center justify-center min-h-screen bg-[#F8F5F0] px-4">
        <div className="bg-white p-8 rounded-xl shadow-md border border-[#E8E4DC] w-full max-w-sm">
            <h2 className="text-2xl font-bold mb-6 text-center text-[#064E36]">
              Login to Your Account
            </h2>

            {msg && (
                <div className="text-sm text-red-600 font-medium mb-4 text-center">
                    {msg}
                </div>
            )}

            <form onSubmit={handlesubmit} className="space-y-4">

                <input
                    name="email"
                    type="email"
                    placeholder="Enter Email"
                    value={form.email}
                    onChange={handleChange}
                    className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:border-[#064E36] focus:ring-1 focus:ring-[#064E36]"
                    required
                />

                <input
                    name="password"
                    type="password"
                    placeholder="Enter password"
                    value={form.password}
                    onChange={handleChange}
                    className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:border-[#064E36] focus:ring-1 focus:ring-[#064E36]"
                    required
                />

                <button type="submit" className="w-full bg-[#064E36] text-white py-3 px-4 rounded-xl hover:bg-[#043B29]">
                    Login
                </button>

                <div className="text-center mt-4 text-sm">
                    <p className="text-gray-600"> Don't have an account?
                        <Link to="/signup" className="text-[#064E36] font-bold ml-1">
                            Sign Up
                        </Link>
                    </p>
                </div>
                
            </form>

        </div>
    </div>
)



}
