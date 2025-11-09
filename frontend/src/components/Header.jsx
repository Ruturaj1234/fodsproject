import React from "react";
import { Menu } from "lucide-react";

const Header = ({ toggleSidebar }) => {
  return (
    <header className="relative bg-gray-900/95 backdrop-blur-xl border-b border-gray-800 shadow-2xl">
      <div className="absolute inset-0 bg-gradient-to-r from-orange-600/20 via-pink-600/20 to-purple-600/20" />
      
      <div className="relative flex items-center justify-between p-4">
        {/* Hamburger Button */}
        <button
          onClick={toggleSidebar}
          className="relative p-3 rounded-xl bg-gradient-to-br from-orange-500 to-pink-600 shadow-lg hover:shadow-orange-500/50 hover:scale-110 transition-all duration-300 group"
        >
          <Menu className="w-6 h-6 text-white" />
          <div className="absolute inset-0 rounded-xl bg-white/20 blur-xl group-hover:blur-2xl transition-all" />
        </button>

        {/* Title */}
        <div className="absolute left-1/2 transform -translate-x-1/2">
          <h1 className="text-3xl md:text-4xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-orange-400 via-pink-500 to-purple-600 drop-shadow-2xl animate-pulse">
            AlgoViz Pro
          </h1>
          <p className="text-xs text-gray-400 text-center mt-1 tracking-widest">SORT • SEARCH • MASTER</p>
        </div>

        {/* Right Glow */}
        <div className="w-12 h-12 bg-gradient-to-br from-orange-500 to-pink-600 rounded-full blur-2xl opacity-50" />
      </div>
    </header>
  );
};

export default Header;

