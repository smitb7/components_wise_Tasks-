import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import API from "../api/axios";
import toast from "react-hot-toast";
import AuthLayout from "../layouts/AuthLayout";

function Register() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    role: "student",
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
      const { data } = await API.post("/auth/register", formData);

      toast.success(data.message);

      navigate("/");
    } catch (error) {
      toast.error(error.response?.data?.message || "Something went wrong");
    }
  };

  return (
    <AuthLayout>
      <h2 className="text-3xl font-bold text-center text-white mb-8">
        Create Account
      </h2>

      <form onSubmit={handleSubmit} className="space-y-5">
        <input
          type="text"
          name="name"
          placeholder="Full Name"
          onChange={handleChange}
          className="w-full p-3 rounded-xl bg-white/20 text-white outline-none"
        />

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

        <select
          name="role"
          onChange={handleChange}
          className="w-full p-3 rounded-xl bg-white/20 text-white outline-none"
        >
          <option value="student" className="text-black">
            Student
          </option>

          <option value="admin" className="text-black">
            Admin
          </option>
        </select>

        <button className="w-full bg-blue-600 hover:bg-blue-700 transition-all p-3 rounded-xl font-semibold">
          Register
        </button>
      </form>

      <p className="text-center text-gray-300 mt-5">
        Already have an account?{" "}
        <Link to="/" className="text-blue-400">
          Login
        </Link>
      </p>
    </AuthLayout>
  );
}

export default Register;