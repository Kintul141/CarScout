import React from "react";
import { Link } from "react-router-dom";

const leftMenus = [
  {
    title: "Browse Cars",
    items: ["All Cars", "New Cars", "Used Cars", "Certified", "Electric Cars"],
  },
  {
    title: "Sell Car",
    items: ["Post a Car", "Manage Listings"],
  },
  {
    title: "Compare",
    items: ["Compare Cars"],
  },
  {
    title: "Finance",
    items: ["EMI Calculator", "Loan Options"],
  },
];

const rightMenus = [
  {
    icon: "🔍",
    title: "Search",
    items: ["Brand", "Model", "Price range"],
  },
  {
    icon: "❤️",
    title: "Wishlist / Saved Cars",
    items: ["Saved Cars"],
  },
  {
    icon: "💬",
    title: "Messages",
    items: ["Chat with seller/buyer"],
  },
  {
    icon: "🔔",
    title: "Notifications",
    items: ["View Notifications"],
  },
  {
    icon: "👤",
    title: "Profile",
    items: ["My Profile", "My Listings", "Saved Cars", "Purchase History", "Logout"],
  },
];

const DropdownMenu = ({ title, items, icon }) => {
  return (
    <div className="group relative">
      <button
        type="button"
        className="flex items-center gap-1 rounded-md px-3 py-2 text-sm font-semibold text-slate-700 transition-colors hover:bg-orange-50 hover:text-orange-600"
      >
        {icon ? <span>{icon}</span> : null}
        <span>{title}</span>
      </button>

      <div className="invisible absolute left-0 top-full z-20 mt-2 min-w-52 rounded-xl border border-orange-100 bg-white p-2 opacity-0 shadow-lg transition-all duration-150 group-hover:visible group-hover:opacity-100">
        {items.map((item) => (
          <button
            key={item}
            type="button"
            className="block w-full rounded-lg px-3 py-2 text-left text-sm text-slate-700 transition-colors hover:bg-orange-50 hover:text-orange-600"
          >
            {item}
          </button>
        ))}
      </div>
    </div>
  );
};

const UserNavbar = () => {
  return (
    <header className="sticky top-0 z-30 border-b border-orange-100 bg-white/95 backdrop-blur">
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 md:px-6">
        <div className="flex items-left gap-5 md:gap-2">
          <Link
            to="/buyerhome"
            className="rounded-md px-3 py-2 text-base font-bold text-slate-900 transition-colors hover:bg-orange-50"
          >
            <span className="text-orange-600">CarScout</span> Home
          </Link>

          <div className="hidden items-center gap-1 lg:flex">
            {leftMenus.map((menu) => (
              <DropdownMenu key={menu.title} title={menu.title} items={menu.items} />
            ))}
          </div>
        </div>

        <div className="hidden items-center gap-1 md:flex">
          {rightMenus.map((menu) => (
            <DropdownMenu key={menu.title} icon={menu.icon} items={menu.items} />
          ))}
        </div>
      </nav>

      <div className="border-t border-orange-100 bg-orange-50 px-4 py-2 text-xs text-slate-600 md:hidden">
        Open on desktop/tablet view to access all navbar dropdown items.
      </div>
    </header>
  );
};

export default UserNavbar;
