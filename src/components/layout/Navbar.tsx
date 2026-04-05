import React from "react";
import { useApp } from "../../context/AppContext";
import { Moon, Sun } from "lucide-react";

const getGreeting = () => {
  const hour = new Date().getHours();

  if (hour < 12) return "Good Morning ☀️";
  if (hour < 18) return "Good Afternoon 🌤";
  return "Good Evening 🌙";
};

const Navbar: React.FC = () => {
  const { role, setRole } = useApp();
  const [theme, setTheme] = React.useState("dark");

  const name = localStorage.getItem("name") || "Deepak";
  const greeting = getGreeting();

  return (
    <header
      className="sticky top-0 z-40 
      flex items-center justify-between 
      px-4 sm:px-6 py-4 
      border-b border-white/5 
      bg-[#020617]/80 backdrop-blur-md"
    >
      {/* LEFT */}
      <div>
        <p className="text-sm text-gray-400">{greeting},</p>
        <h2 className="text-white font-semibold text-base sm:text-lg">
          {name}
        </h2>

        <p className="text-xs text-gray-500 mt-1 hidden sm:block">
          Your financial summary at a glance
        </p>
      </div>

      {/* RIGHT */}
      <div className="flex items-center gap-2 sm:gap-3">

        {/* Theme Toggle */}
        <button 
        onClick={() => {
          setTheme(theme === "dark" ? "light" : "dark")
          localStorage.setItem("theme", theme)
        }}
        className="w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-white/5 hover:bg-white/10 transition flex items-center justify-center cursor-pointer ">
          {theme === "dark" ? <Moon />: <Sun/>}
        </button>

        {/* Role Switch */}
        <div className="flex items-center gap-2 bg-white/5 px-2 sm:px-3 py-1.5 sm:py-2 rounded-full">

          <span className="bg-yellow-500 text-black px-2 py-0.5 text-xs rounded-md">
            👑
          </span>

          <select
            value={role}
            onChange={(e) => setRole(e.target.value as any)}
            className="bg-transparent text-sm text-white outline-none cursor-pointer"
          >
            <option className="bg-[#0f172a]">Admin</option>
            <option className="bg-[#0f172a]">Viewer</option>
          </select>
        </div>
      </div>
    </header>
  );
};

export default Navbar;