import { useState } from "react";
import { NavLink } from "react-router-dom";
import { useAuth } from "../context/AuthContext.jsx";
import { getErrorMessage } from "../services/api.js";

const links = [
  {
    to: "/students",
    label: "Students",
    icon: "M16 20v-1a4 4 0 0 0-4-4H7a4 4 0 0 0-4 4v1M9.5 11a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7M21 20v-1a4 4 0 0 0-3-3.9M15.5 4.2a3.5 3.5 0 0 1 0 6.6",
  },
  {
    to: "/attendance",
    label: "Mark attendance",
    icon: "M5 5h14a1 1 0 0 1 1 1v13a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1M8 3v4M16 3v4M8.5 13.5l2.5 2.5 4.5-5",
  },
  {
    to: "/report",
    label: "Report",
    icon: "M4 20h16M7 16v-5M12 16V5M17 16V9",
  },
];

const Navbar = () => {
  const { teacher, logout } = useAuth();
  const [error, setError] = useState("");

  const handleLogout = async () => {
    setError("");

    try {
      await logout();
    } catch (err) {
      setError(getErrorMessage(err));
    }
  };

  return (
    <header className="flex flex-wrap items-center gap-x-4 gap-y-3 bg-navy p-4 text-white lg:sticky lg:top-0 lg:h-screen lg:w-64 lg:shrink-0 lg:flex-col lg:flex-nowrap lg:items-stretch lg:p-5">
      <p className="text-lg font-bold lg:px-3 lg:pt-2 lg:pb-6">
        Attendance Tracker
      </p>

      <nav
        aria-label="Main"
        className="order-last flex w-full gap-1 overflow-x-auto lg:order-none lg:flex-col"
      >
        {links.map((link) => (
          <NavLink
            key={link.to}
            to={link.to}
            className={({ isActive }) =>
              `flex shrink-0 items-center gap-3 rounded-lg px-3 py-3 font-medium ${
                isActive
                  ? "bg-white text-navy"
                  : "text-blue-100 hover:bg-navy-light"
              }`
            }
          >
            <svg
              aria-hidden="true"
              viewBox="0 0 24 24"
              className="hidden size-5 fill-none stroke-current stroke-2 sm:block"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d={link.icon} />
            </svg>
            {link.label}
          </NavLink>
        ))}
      </nav>

      <div className="ml-auto flex items-center gap-3 lg:mt-auto lg:ml-0 lg:flex-col lg:items-stretch lg:border-t lg:border-white/20 lg:pt-5">
        <p className="hidden truncate px-3 font-medium sm:block">
          {teacher.name}
        </p>
        <button
          type="button"
          onClick={handleLogout}
          className="cursor-pointer rounded-lg border border-white/40 px-4 py-2.5 font-medium hover:bg-navy-light"
        >
          Log out
        </button>
        {error && (
          <p role="alert" className="text-sm text-red-200">
            {error}
          </p>
        )}
      </div>
    </header>
  );
};

export default Navbar;