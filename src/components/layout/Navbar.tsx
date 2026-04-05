import React from "react";
import { useApp } from "../../context/AppContext";
import { Moon, Sun } from "lucide-react";
import { useTheme } from "../../context/ThemeContext";

const getGreeting = () => {
  const hour = new Date().getHours();

  if (hour < 12) return "Good Morning ☀️";
  if (hour < 18) return "Good Afternoon 🌤";
  return "Good Evening 🌙";
};

const Navbar: React.FC = () => {
  const { role, setRole } = useApp();
  const { theme, toggleTheme } = useTheme();

  const name = localStorage.getItem("name") || "Deepak";
  const greeting = getGreeting();

  return (
    <header
      style={{ background: 'var(--glass)' }}
      className="sticky top-0 z-40 flex items-center justify-between px-4 sm:px-6 py-4 border-b backdrop-blur-md border-soft"
    >
      {/* LEFT */}
      <div>
        <p className="text-sm text-muted">{greeting},</p>
        <h2 className="font-semibold text-base sm:text-lg">{name}</h2>

        <p className="text-xs text-muted mt-1 hidden sm:block">Your financial summary at a glance</p>
      </div>

      {/* RIGHT */}
      <div className="flex items-center gap-2 sm:gap-3">

        {/* Theme Toggle */}
        <button
          onClick={() => toggleTheme()}
          aria-label="Toggle theme"
          className="w-9 h-9 sm:w-10 sm:h-10 rounded-full transition flex items-center justify-center cursor-pointer"
          style={{ background: 'var(--glass)' }}
        >
          {theme === "dark" ? <Moon size={16} /> : <Sun size={16} />}
        </button>

        {/* Role Switch */}
        <div className="flex items-center gap-2 px-2 sm:px-3 py-1.5 sm:py-2 rounded-full" style={{ background: 'var(--glass)' }}>

          <span className="bg-yellow-500 text-black px-2 py-0.5 text-xs rounded-md">
            👑
          </span>

          <select
            value={role}
            onChange={(e) => setRole(e.target.value as any)}
            className="bg-transparent text-sm outline-none cursor-pointer"
          >
            <option>Admin</option>
            <option>Viewer</option>
          </select>
        </div>
      </div>
    </header>
  );
};

export default Navbar;