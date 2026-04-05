import React from "react";
import { NavLink } from "react-router-dom";
import { LayoutDashboard, Lightbulb, Zap, ArrowLeftRight } from "lucide-react";
import { useApp } from "../../context/AppContext";

const Item: React.FC<{
  to: string;
  label: string;
  icon: React.ReactNode;
}> = ({ to, label, icon }) => (
  <NavLink
    to={to}
    className={({ isActive }) =>
      `flex items-center gap-3 px-3 py-2 rounded-lg transition-all
      ${
        isActive
          ? "bg-gradient-to-r from-[#5b21b6] to-[#7c3aed] text-white shadow-md"
          : "text-gray-300 hover:bg-white/5"
      }`
    }
  >
    <span className="w-8 h-8 rounded-md bg-white/5 flex items-center justify-center">
      {icon}
    </span>
    <span className="font-medium">{label}</span>
  </NavLink>
);





const Sidebar: React.FC = () => {
  const name = localStorage.getItem("name") || "Deepak";
  const { role } = useApp();
  console.log(role)
  return (
    <aside className="hidden md:flex md:flex-col md:fixed md:inset-y-0 md:left-0 md:top-0 md:h-screen w-64 xl:w-60 bg-[linear-gradient(180deg,#040712,rgba(7,10,22,0.6))] p-5 text-gray-300 justify-between border-r border-white/5 z-20">
      {/* Top */}
      <div>
        {/* Logo */}
        <div className="flex items-center gap-3 mb-6">

          {/* Icon */}
          <div className="relative">
            {/* Glow */}
            <div className="absolute inset-0 bg-purple-600 blur-xl opacity-60 rounded-full"></div>

            {/* Icon Box */}
            <div className="relative bg-gradient-to-br from-violet-600 to-purple-500 p-3 rounded-xl shadow-lg hover:scale-105 transition opacity-90">
              <span className="text-white text-xl"><Zap size={20} /></span>
            </div>
          </div>

          {/* Text */}
          <div>
            <h3 className="text-white font-semibold text-lg tracking-wide">
              Zorvyn
            </h3>
            <p className="text-xs text-gray-400 tracking-[0.2em]">
              FINTECH
            </p>
          </div>
        </div>

        {/* Nav */}
        <nav className="space-y-3 mt-6">
          <Item
            to="/"
            label="Overview"
            icon={<LayoutDashboard size={18} />}
          />
          <Item
            to="/transactions"
            label="Transactions"
            icon={<ArrowLeftRight size={18} />}
          />
          <Item
            to="/insights"
            label="Insights"
            icon={<Lightbulb size={18} />}
          />
        </nav>
      </div>

      {/* Bottom */}
      <div>
        <div className="flex items-center mb-4">
          <div className="mb-3 text-sm text-gray-400">ROLE :</div>
          <p className="ml-1.5 mb-2.5">{role}</p>
        </div>
        <div className="bg-white/5 p-3 rounded-lg flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="bg-yellow-500 w-8 h-8 rounded-md flex items-center justify-center">
              👑
            </div>
            <div>
              <button
              onClick={()=>{
                window.open('https://github.com/mrdeepakk', '_blank');
              }}
              className="text-white cursor-pointer hover:underline">
                <div className="font-medium">{name}</div></button>
              <div className="text-xs text-gray-400">
                {role.toLocaleLowerCase()==="admin"?"You have full access":"Only you can View"}
              </div>
            </div>
          </div>
        </div>
      </div>
    </aside>
  );
};

export default Sidebar;