import React from "react";
import { Link } from "react-router-dom";

const Erro404 = () => {
	return (
		<div
			className="min-h-screen flex items-center justify-center px-6"
			style={{
				backgroundImage:
					"linear-gradient(rgba(15, 23, 42, 0.78), rgba(15, 23, 42, 0.78)), url('https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?auto=format&fit=crop&w=1600&q=80')",
				backgroundSize: "cover",
				backgroundPosition: "center",
				backgroundRepeat: "no-repeat",
			}}
		>
			<div className="w-full max-w-2xl rounded-2xl bg-white/95 backdrop-blur-sm shadow-2xl p-8 md:p-10 text-center">
				<p className="text-orange-600 font-semibold tracking-wide text-sm md:text-base">
					CarScout
				</p>
				<h1 className="mt-2 text-6xl md:text-7xl font-extrabold text-slate-900 leading-none">
					404
				</h1>
				<h2 className="mt-4 text-2xl md:text-3xl font-bold text-slate-800">
					Route Not Found
				</h2>
				<p className="mt-3 text-slate-600 text-sm md:text-base">
					Looks like this road does not exist. Let’s get you back to the main
					garage.
				</p>

				<div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-3">
					<Link
						to="/"
						className="w-full sm:w-auto rounded-lg bg-orange-600 hover:bg-orange-700 text-white px-6 py-3 font-semibold transition-colors"
					>
						Go to Login
					</Link>
					<Link
						to="/signup"
						className="w-full sm:w-auto rounded-lg border border-slate-300 text-slate-700 hover:bg-slate-100 px-6 py-3 font-semibold transition-colors"
					>
						Go to Signup
					</Link>
				</div>
			</div>
		</div>
	);
};

export default Erro404;
