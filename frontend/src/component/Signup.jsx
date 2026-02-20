import React, { useState } from "react";
import { Outlet, Link } from "react-router-dom";
import LoginCar from "../assets/LoginCar.png";

export const Signup = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
    mobile: "",
    role: "buyer",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Handle signup logic
    console.log("Signup data:", formData);
  };

  return (
    <div className="h-screen flex justify-center items-center bg-orange-600">
      <div className="bg-white rounded-lg shadow-lg flex flex-row-reverse overflow-hidden" style={{width: "900px", minHeight: "520px"}}>
        <div className="w-2/5 bg-gray-100 flex items-center justify-end overflow-hidden">
          <img 
            src={LoginCar} 
            className="h-auto origin-center" 
            style={{width: "120%", maxWidth: "none", transform: "scale(1.15) translateX(20px)"}}
            alt="Signup Car Illustration" 
          />
        </div>
        <div className="w-[58%] overflow-y-auto" style={{padding: "42px 38px"}}>
          <h2 className="text-left text-slate-900 text-5xl font-bold leading-tight tracking-wider drop-shadow-sm" style={{marginBottom: "10px"}}>
            <span className="text-orange-600">CarScout</span> Signup
          </h2>
          <p className="text-left text-slate-500 text-sm" style={{marginBottom: "22px"}}>
            Create an account to start exploring cars
          </p>

          <form className="flex flex-col" onSubmit={handleSubmit}>
            <input 
              type="text" 
              name="name"
              placeholder="Full Name" 
              value={formData.name}
              onChange={handleChange}
              className="rounded-lg border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-orange-600" 
              style={{marginBottom: "15px", padding: "11px 12px"}}
              required
            />
            <input 
              type="email" 
              name="email"
              placeholder="Email" 
              value={formData.email}
              onChange={handleChange}
              className="rounded-lg border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-orange-600" 
              style={{marginBottom: "15px", padding: "11px 12px"}}
              required
            />
            <input 
              type="tel" 
              name="mobile"
              placeholder="Mobile Number" 
              value={formData.mobile}
              onChange={handleChange}
              className="rounded-lg border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-orange-600" 
              style={{marginBottom: "15px", padding: "11px 12px"}}
              required
            />
            <select 
              name="role"
              value={formData.role}
              onChange={handleChange}
              className="rounded-lg border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-orange-600 bg-white" 
              style={{marginBottom: "15px", padding: "11px 12px"}}
              required
            >
              <option value="buyer">Buyer</option>
              <option value="seller">Seller</option>
            </select>
            <input 
              type="password" 
              name="password"
              placeholder="Password" 
              value={formData.password}
              onChange={handleChange}
              className="rounded-lg border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-orange-600" 
              style={{marginBottom: "15px", padding: "11px 12px"}}
              required
            />
            <input 
              type="password" 
              name="confirmPassword"
              placeholder="Confirm Password" 
              value={formData.confirmPassword}
              onChange={handleChange}
              className="rounded-lg border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-orange-600" 
              style={{marginBottom: "15px", padding: "11px 12px"}}
              required
            />
            <button 
              type="submit" 
              className="rounded-lg bg-orange-600 text-white cursor-pointer font-semibold hover:bg-orange-700 transition-colors"
              style={{padding: "11px"}}
            >
              Sign Up
            </button>
          </form>
          <p className="text-left text-sm" style={{marginTop: "14px"}}>
            <Link to="/" className="text-slate-700 no-underline">
              Already have an account? <a href="/login" className="text-orange-600 underline font-semibold hover:no-underline">Login</a>
            </Link>
          </p>

          {/* Nested Route Will Render Here */}
          <Outlet />
        </div>
      </div>
    </div>
  );
};
