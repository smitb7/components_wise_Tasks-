import { useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../api/axios";
import toast from "react-hot-toast";
import AuthLayout from "../layouts/AuthLayout";

function VerifyOTP() {
  const navigate = useNavigate();
  const [otp, setOtp] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const email = localStorage.getItem("email");

      const { data } = await API.post("/auth/verify-otp", {
        email,
        otp,
      });

      localStorage.setItem("token", data.token);
      localStorage.setItem("user", JSON.stringify(data.user));

      toast.success("Login Successful");

      if (data.user.role === "admin") {
        navigate("/dashboard", { replace: true });
      } else {
        navigate("/student-dashboard", { replace: true });
      }
    } catch (error) {
      toast.error(error.response?.data?.message || "OTP Verification Failed");
    }
  };

  return (
    <AuthLayout>
      <h2 className="text-3xl font-bold text-center text-white mb-8">
        Verify OTP
      </h2>

      <form onSubmit={handleSubmit} className="space-y-5">
        <input
          type="text"
          placeholder="Enter OTP"
          value={otp}
          onChange={(e) => setOtp(e.target.value)}
          className="w-full p-3 rounded-xl bg-white/20 text-white outline-none"
        />

        <button className="w-full bg-purple-600 hover:bg-purple-700 transition-all p-3 rounded-xl font-semibold">
          Verify OTP
        </button>
      </form>
    </AuthLayout>
  );
}

export default VerifyOTP;