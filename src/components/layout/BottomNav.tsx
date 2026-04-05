import { NavLink } from "react-router-dom";
import { LayoutDashboard, Receipt, Lightbulb } from "lucide-react";

const BottomNav = () => {
  return (
    <div className="fixed bottom-0 left-0 right-0 z-50 bg-[#04060b] border-t border-white/10 flex justify-around py-2 md:hidden">
      
      <NavLink
        to="/"
        className={({ isActive }) =>
          `flex flex-col items-center text-xs ${
            isActive ? "text-purple-400" : "text-gray-400"
          }`
        }
      >
        <LayoutDashboard size={20} />
        <span>Overview</span>
      </NavLink>

      <NavLink
        to="/transactions"
        className={({ isActive }) =>
          `flex flex-col items-center text-xs ${
            isActive ? "text-purple-400" : "text-gray-400"
          }`
        }
      >
        <Receipt size={20} />
        <span>Transactions</span>
      </NavLink>

      <NavLink
        to="/insights"
        className={({ isActive }) =>
          `flex flex-col items-center text-xs ${
            isActive ? "text-purple-400" : "text-gray-400"
          }`
        }
      >
        <Lightbulb size={20} />
        <span>Insights</span>
      </NavLink>

    </div>
  );
};

export default BottomNav;