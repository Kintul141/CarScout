import React from "react";
import { Outlet, Link, useNavigate } from "react-router-dom";
import LoginCar from "../assets/LoginCar.png";
import { useForm } from "react-hook-form";
import { api } from "../utils/api";
import { getHomePathByRole, setStoredUser } from "../utils/auth";

export const Login = () => {
    const {register,handleSubmit,formState:{errors, isSubmitting}}=useForm();
    const navigate=useNavigate();
    const submitHandler=async(data)=>{
        try {
          const res = await api.post("/user/login", data);
          if (res.status === 200) {
            setStoredUser(res.data.data);
            alert("Login success");
            navigate(getHomePathByRole(res.data.data.role));
          }
        } catch (error) {
          alert(error?.response?.data?.message || "Login failed");
        }
    }

  return (
    <div className="h-screen flex justify-center items-center bg-orange-600">
      <div className="bg-white rounded-lg w-96 min-h-96 shadow-lg flex flex-row-reverse overflow-hidden" style={{width: "900px", minHeight: "420px"}}>
        <div className="w-2/5 bg-gray-100 flex items-center justify-end overflow-hidden">
          <img 
            src={LoginCar} 
            className="h-auto origin-center" 
            style={{width: "120%", maxWidth: "none", transform: "scale(1.15) translateX(20px)"}}
            alt="Login Car Illustration" 
          />
        </div>
        <div className="w-[58%]" style={{padding: "42px 38px"}}>
          <h2 className="text-left text-slate-900 text-5xl font-bold leading-tight tracking-wider drop-shadow-sm" style={{marginBottom: "10px"}}>
            <span className="text-orange-600">CarScout</span> Login
          </h2>
          <p className="text-left text-slate-500 text-sm" style={{marginBottom: "22px"}}>
            Sign in to explore cars faster
          </p>

          <form className="flex flex-col" onSubmit={handleSubmit(submitHandler)}>
            <input 
              type="email" 
              {...register("email",{required:"Email is required"})}
              placeholder="Email" 
              className="rounded-lg border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-orange-600" 
              style={{marginBottom: "15px", padding: "11px 12px"}}
            />
            {errors.email && <p className="text-red-500 text-xs mb-2">{errors.email.message}</p>}
            <input 
              type="password" 
              placeholder="Password" 
              { ...register("password",{required:"Password is required"})}
              className="rounded-lg border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-orange-600" 
              style={{marginBottom: "15px", padding: "11px 12px"}}
            />
            {errors.password && <p className="text-red-500 text-xs mb-2">{errors.password.message}</p>}
            <button 
              type="submit" 
              disabled={isSubmitting}
              className="rounded-lg bg-orange-600 text-white cursor-pointer font-semibold hover:bg-orange-700 transition-colors"
              style={{padding: "11px"}}
            >
              {isSubmitting ? "Logging in..." : "Login"}
            </button>
          </form>
          <p className="text-left text-sm" style={{marginTop: "14px"}}>
            <Link to="/signup" className="text-slate-700 no-underline">
              New user? <Link to="/signup" className="text-orange-600 underline font-semibold hover:no-underline">Signup</Link>
            </Link>
          </p>

          {/* Nested Route Will Render Here
          <Outlet /> */}
        </div>
      </div>
    </div>
  );
};