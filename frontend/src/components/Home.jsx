import React from "react";
import { Link } from "react-router-dom";

const Home = () => {
  return (
    <div className="min-h-screen bg-gray-900 text-white overflow-hidden relative">
      {/* Animated Background Gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-purple-900 via-gray-900 to-pink-900 opacity-90" />
      <div className="absolute inset-0 bg-black opacity-40" />
      
      {/* Floating Particles */}
      <div className="absolute inset-0">
        {[...Array(6)].map((_, i) => (
          <div
            key={i}
            className="absolute w-2 h-2 bg-orange-500 rounded-full animate-ping"
            style={{
              top: `${20 + i * 15}%`,
              left: `${10 + i * 12}%`,
              animationDelay: `${i * 0.5}s`,
            }}
          />
        ))}
      </div>

      <div className="relative z-10 flex flex-col items-center justify-center min-h-screen px-6">
        {/* Main Title */}
        <h1 className="text-6xl md:text-8xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-orange-400 via-pink-500 to-purple-600 animate-pulse drop-shadow-2xl">
          AlgoViz Pro
        </h1>
        
        <p className="mt-6 text-2xl md:text-3xl font-light text-gray-200 tracking-wide">
          Master Sorting & Searching with <span className="text-orange-400 font-bold">Stunning Visuals</span>
        </p>

        <p className="mt-8 text-lg md:text-xl text-gray-400 max-w-3xl text-center leading-relaxed">
          Watch algorithms come alive — every comparison, every swap, every step explained beautifully.
          <br />
          Perfect for students, teachers, and coding interview prep!
        </p>

        {/* Feature Cards */}
        <div className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl w-full">
          {[
            { title: "Bubble Sort", desc: "See bubbles rise to the top!", color: "from-red-600 to-orange-600", path: "/sorting/bubble" },
            { title: "Selection Sort", desc: "Find the minimum, place it first!", color: "from-cyan-600 to-blue-600", path: "/sorting/selection" },
            { title: "Insertion Sort", desc: "Build sorted list one by one!", color: "from-purple-600 to-pink-600", path: "/sorting/insertion" },
            { title: "Linear Search", desc: "Check one by one — simple & clear", color: "from-yellow-600 to-amber-600", path: "/searching/linear" },
            { title: "Binary Search", desc: "Divide & conquer on sorted data!", color: "from-emerald-600 to-teal-600", path: "/searching/binary" },
            { title: "More Coming!", desc: "Quick Sort • Merge Sort • Heap Sort", color: "from-gray-600 to-gray-700", disabled: true },
          ].map((algo, idx) => (
            <Link
              key={idx}
              to={algo.path || "#"}
              className={`group relative overflow-hidden rounded-3xl p-1 transition-all duration-500 ${
                algo.disabled
                  ? "cursor-not-allowed opacity-60"
                  : "hover:scale-105 hover:shadow-2xl"
              }`}
            >
              <div className={`absolute inset-0 bg-gradient-to-r ${algo.color} opacity-75 group-hover:opacity-100 transition-opacity`} />
              <div className="relative bg-gray-900/90 backdrop-blur-xl rounded-3xl p-8 text-center border border-gray-700">
                <div className="w-20 h-20 mx-auto mb-4 bg-gradient-to-br from-white/20 to-white/5 rounded-2xl flex items-center justify-center backdrop-blur-sm border border-white/10">
                  <span className="text-4xl font-bold text-white/80">
                    {algo.title[0]}
                  </span>
                </div>
                <h3 className="text-2xl font-bold text-white mb-2">
                  {algo.title}
                </h3>
                <p className="text-gray-400 text-sm">
                  {algo.desc}
                </p>
                {!algo.disabled && (
                  <div className="mt-4 text-orange-400 font-semibold group-hover:text-orange-300 transition-colors">
                    Explore Now
                  </div>
                )}
              </div>
            </Link>
          ))}
        </div>

        {/* Bottom Tagline */}
        <div className="mt-20 text-center">
          <p className="text-4xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-orange-400 to-pink-600">
            Learn Faster. Code Smarter.
          </p>
          <p className="mt-4 text-gray-400 text-lg">
            Built with React + Tailwind + Love
          </p>
        </div>
      </div>
    </div>
  );
};

export default Home;

