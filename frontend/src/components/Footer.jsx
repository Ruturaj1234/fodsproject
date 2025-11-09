import React from "react";

const Footer = () => {
  return (
    <footer className="relative bg-gray-900/95 backdrop-blur-xl border-t border-gray-800 py-6 mt-auto">
      <div className="absolute inset-0 bg-gradient-to-t from-purple-900/20 to-transparent" />
      
      <div className="relative text-center">
        <p className="text-gray-400 text-sm">
          © 2025 <span className="text-orange-400 font-bold">FODS Project</span> • Made with 
          <span className="text-red-500 mx-1">❤️</span> for Learning
        </p>
        <p className="text-xs text-gray-500 mt-2">
          Built with React • Tailwind • Vite • Lucide Icons
        </p>
      </div>

      {/* Floating Glow */}
      <div className="absolute -top-10 left-1/2 transform -translate-x-1/2 w-64 h-20 bg-gradient-to-r from-orange-500/30 via-pink-500/30 to-purple-500/30 rounded-full blur-3xl" />
    </footer>
  );
};

export default Footer;