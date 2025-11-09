import React, { useState } from "react";
import { Link } from "react-router-dom";
import { ChevronDown, ChevronUp, Home, Search, Shuffle, X } from "lucide-react";

export default function Sidebar({ isOpen, toggleSidebar }) {
  const [openSorting, setOpenSorting] = useState(true);
  const [openSearching, setOpenSearching] = useState(true);

  const menuItems = [
    { icon: Home, label: "Home", path: "/" },
    {
      icon: Shuffle,
      label: "Sorting",
      items: [
        { name: "Bubble Sort", path: "/sorting/bubble" },
        { name: "Selection Sort", path: "/sorting/selection" },
        { name: "Insertion Sort", path: "/sorting/insertion" },
      ],
      isOpen: openSorting,
      toggle: () => setOpenSorting(!openSorting),
    },
    {
      icon: Search,
      label: "Searching",
      items: [
        { name: "Linear Search", path: "/searching/linear" },
        { name: "Binary Search", path: "/searching/binary" },
      ],
      isOpen: openSearching,
      toggle: () => setOpenSearching(!openSearching),
    },
  ];

  return (
    <>
      {/* Overlay */}
      {isOpen && (
        <div
          onClick={toggleSidebar}
          className="fixed inset-0 bg-black/70 backdrop-blur-sm z-40 transition-opacity"
        />
      )}

      {/* Sidebar */}
      <div
        className={`fixed top-0 left-0 h-full w-80 bg-gray-900/95 backdrop-blur-2xl border-r border-gray-800 shadow-2xl z-50 transform transition-transform duration-500 ease-out ${
          isOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        {/* Gradient Top Bar */}
        <div className="absolute inset-x-0 top-0 h-32 bg-gradient-to-b from-orange-600/30 via-pink-600/20 to-transparent pointer-events-none" />

        {/* Close Button */}
        <div className="absolute top-6 right-6">
          <button
            onClick={toggleSidebar}
            className="p-2 rounded-lg bg-white/10 hover:bg-white/20 backdrop-blur-md transition-all hover:scale-110"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        {/* Logo */}
        <div className="p-8 text-center">
          <h2 className="text-4xl font-black text-transparent bg-clip-text bg-gradient-to-r from-orange-400 to-pink-600">
            AlgoViz
          </h2>
          <p className="text-gray-400 text-sm mt-2">Visualize. Learn. Conquer.</p>
        </div>

        {/* Navigation */}
        <nav className="px-6 space-y-3">
          {menuItems.map((item, idx) => (
            <div key={idx} className="space-y-1">
              {item.path ? (
                <Link
                  to={item.path}
                  onClick={toggleSidebar}
                  className="flex items-center gap-4 p-4 rounded-2xl bg-white/5 hover:bg-gradient-to-r hover:from-orange-500/20 hover:to-pink-500/20 backdrop-blur-md transition-all hover:scale-105 group"
                >
                  <item.icon className="w-6 h-6 text-orange-400 group-hover:text-orange-300" />
                  <span className="font-medium text-lg">{item.label}</span>
                </Link>
              ) : (
                <>
                  <button
                    onClick={item.toggle}
                    className="w-full flex items-center justify-between p-4 rounded-2xl bg-white/5 hover:bg-gradient-to-r hover:from-purple-500/20 hover:to-pink-500/20 backdrop-blur-md transition-all group"
                  >
                    <div className="flex items-center gap-4">
                      <item.icon className="w-6 h-6 text-purple-400 group-hover:text-purple-300" />
                      <span className="font-medium text-lg">{item.label}</span>
                    </div>
                    {item.isOpen ? (
                      <ChevronUp className="w-5 h-5" />
                    ) : (
                      <ChevronDown className="w-5 h-5" />
                    )}
                  </button>

                  {/* Submenu */}
                  {item.isOpen && (
                    <div className="ml-8 space-y-2">
                      {item.items.map((sub, i) => (
                        <Link
                          key={i}
                          to={sub.path}
                          onClick={toggleSidebar}
                          className="block py-3 px-6 rounded-xl bg-white/5 hover:bg-orange-500/20 hover:text-orange-300 transition-all hover:translate-x-2"
                        >
                          {sub.name}
                        </Link>
                      ))}
                    </div>
                  )}
                </>
              )}
            </div>
          ))}
        </nav>

        {/* Bottom Glow */}
        <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-purple-600/30 to-transparent pointer-events-none" />
      </div>
    </>
  );
}


