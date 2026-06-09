import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import API from "../api/axios";
import toast from "react-hot-toast";
import AuthLayout from "../layouts/AuthLayout";

function Login() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const { data } = await API.post("/auth/login", formData);

      toast.success("OTP Sent Successfully");

      localStorage.setItem("email", formData.email);

      navigate("/verify-otp");
    } catch (error) {
      toast.error(error.response?.data?.message || "Login failed");
    }
  };

  return (
    <AuthLayout>
      <h2 className="text-3xl font-bold text-center text-white mb-8">
        Welcome Back
      </h2>

      <form onSubmit={handleSubmit} className="space-y-5">
        <input
          type="email"
          name="email"
          placeholder="Email"
          onChange={handleChange}
          className="w-full p-3 rounded-xl bg-white/20 text-white outline-none"
        />

        <input
          type="password"
          name="password"
          placeholder="Password"
          onChange={handleChange}
          className="w-full p-3 rounded-xl bg-white/20 text-white outline-none"
        />

        <button className="w-full bg-green-600 hover:bg-green-700 transition-all p-3 rounded-xl font-semibold">
          Login
        </button>
      </form>

      <p className="text-center text-gray-300 mt-5">
        Don’t have an account?{" "}
        <Link to="/register" className="text-blue-400">
          Register
        </Link>
      </p>
    </AuthLayout>
  );
}

export default Login;