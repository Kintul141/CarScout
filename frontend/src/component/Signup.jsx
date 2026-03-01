import axios from 'axios'
import React from 'react'
import { useForm } from 'react-hook-form'
import { Outlet, Link, useNavigate } from "react-router-dom";
import LoginCar from "../assets/LoginCar.png";

const Signup = () => {
  const navigate = useNavigate();
  const {
    register,
    handleSubmit,
    watch,
    formState: { errors, isSubmitting },
  } = useForm();
  const submitHandler = async (data) => {
    try {
      const { confirmPassword, ...payload } = data;

      const res = await axios.post("http://localhost:3000/user/register", payload);

      if (res.status === 201) {
        alert("User added successfully!");
        navigate("/");
      }
    } catch (err) {
      console.error("Signup error:", err);
      alert(err?.response?.data?.message || "Signup failed. Check console/network tab.");
    }
  };
  return (
    <div className="h-screen flex justify-center items-center bg-orange-600">
      <div className="bg-white rounded-lg shadow-lg flex flex-row-reverse overflow-hidden" style={{ width: "900px", minHeight: "520px" }}>
        <div className="w-2/5 bg-gray-100 flex items-center justify-end overflow-hidden">
          <img
            src={LoginCar}
            className="h-auto origin-center"
            style={{ width: "120%", maxWidth: "none", transform: "scale(1.15) translateX(20px)" }}
            alt="Signup Car Illustration"
          />
        </div>

        <div className="w-[58%] overflow-y-auto" style={{ padding: "42px 38px" }}>
          <h2 className="text-left text-slate-900 text-5xl font-bold leading-tight tracking-wider drop-shadow-sm" style={{ marginBottom: "10px" }}>
            <span className="text-orange-600">CarScout</span> Signup
          </h2>
          <p className="text-left text-slate-500 text-sm" style={{ marginBottom: "22px" }}>
            Create an account to start exploring cars
          </p>

          <form className="flex flex-col" onSubmit={handleSubmit(submitHandler)}>
            <input
              type="text"
              {...register("fullname", { required: "Full name is required" })}
              placeholder="Full Name"
              className="rounded-lg border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-orange-600"
              style={{ marginBottom: "8px", padding: "11px 12px" }}
            />
            {errors.fullname && <p className="text-red-500 text-xs mb-2">{errors.fullname.message}</p>}

            <input
              type="email"
              {...register("email", { required: "Email is required" })}
              placeholder="Email"
              className="rounded-lg border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-orange-600"
              style={{ marginBottom: "8px", padding: "11px 12px" }}
            />
            {errors.email && <p className="text-red-500 text-xs mb-2">{errors.email.message}</p>}

            <input
              type="tel"
              {...register("mobileNumber", { required: "Mobile is required" })}
              placeholder="Mobile Number"
              className="rounded-lg border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-orange-600"
              style={{ marginBottom: "8px", padding: "11px 12px" }}
            />
            {errors.mobileNumber && <p className="text-red-500 text-xs mb-2">{errors.mobileNumber.message}</p>}

            <select
              {...register("role", { required: true })}
              className="rounded-lg border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-orange-600 bg-white"
              style={{ marginBottom: "15px", padding: "11px 12px" }}
            >
              <option value="buyer">Buyer</option>
              <option value="seller">Seller</option>
            </select>

            <input
              type="password"
              {...register("password", { required: "Password required", minLength: 6 })}
              placeholder="Password"
              className="rounded-lg border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-orange-600"
              style={{ marginBottom: "8px", padding: "11px 12px" }}
            />
            {errors.password && <p className="text-red-500 text-xs mb-2">Password must be at least 6 chars</p>}

            <input
              type="password"
              {...register("confirmPassword", {
                required: "Confirm password required",
                validate: (v) => v === watch("password") || "Passwords do not match",
              })}
              placeholder="Confirm Password"
              className="rounded-lg border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-orange-600"
              style={{ marginBottom: "8px", padding: "11px 12px" }}
            />
            {errors.confirmPassword && <p className="text-red-500 text-xs mb-2">{errors.confirmPassword.message}</p>}

            <button
              type="submit"
              disabled={isSubmitting}
              className="rounded-lg bg-orange-600 text-white cursor-pointer font-semibold hover:bg-orange-700 transition-colors disabled:opacity-60"
              style={{ padding: "11px" }}
            >
              {isSubmitting ? "Signing Up..." : "Sign Up"}
            </button>
          </form>

          <p className="text-left text-sm" style={{ marginTop: "14px" }}>
            Already have an account?{" "}
            <Link to="/" className="text-orange-600 underline font-semibold hover:no-underline">
              Login
            </Link>
          </p>

          <Outlet />
        </div>
      </div>
    </div>
  );
};

export default Signup




  
