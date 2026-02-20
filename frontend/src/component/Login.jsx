import React from "react";
import { Outlet, Link } from "react-router-dom";
import LoginCar from "../assets/LoginCar.png";

export const Login = () => {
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

          <form className="flex flex-col">
            <input 
              type="text" 
              placeholder="Username" 
              className="rounded-lg border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-orange-600" 
              style={{marginBottom: "15px", padding: "11px 12px"}}
            />
            <input 
              type="password" 
              placeholder="Password" 
              className="rounded-lg border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-orange-600" 
              style={{marginBottom: "15px", padding: "11px 12px"}}
            />
            <button 
              type="submit" 
              className="rounded-lg bg-orange-600 text-white cursor-pointer font-semibold hover:bg-orange-700 transition-colors"
              style={{padding: "11px"}}
            >
              Login
            </button>
          </form>
          <p className="text-left text-sm" style={{marginTop: "14px"}}>
            <Link to="signup" className="text-slate-700 no-underline">
              New user? <a href="#" className="text-orange-600 underline font-semibold hover:no-underline">Signup</a>
            </Link>
          </p>

          {/* Nested Route Will Render Here
          <Outlet /> */}
        </div>
      </div>
    </div>
  );
};