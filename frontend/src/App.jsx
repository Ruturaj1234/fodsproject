import React, { useState } from "react";
import { Routes, Route } from "react-router-dom";
import Header from "./components/Header";
import Sidebar from "./components/Sidebar";
import Footer from "./components/Footer";
import SortingVisualizer from "./components/SortingVisualizer";
import Placeholder from "./components/Placeholder";
import Home from "./components/Home";
import LinearSearch from "./components/LinearSearch";
import BinarySearch from "./components/BinarySearch";
import BubbleSort from "./components/BubbleSort";
import SelectionSort from "./components/SelectioSort";
import InsertionSort from "./components/InsertionSort";

export default function App() {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  return (
    <div className="min-h-screen bg-gray-900 text-white flex flex-col">
      <Header toggleSidebar={() => setIsSidebarOpen(!isSidebarOpen)} />
      <div className="flex flex-1">
        <Sidebar isOpen={isSidebarOpen} toggleSidebar={() => setIsSidebarOpen(!isSidebarOpen)} />
        <main className="flex-1 p-4 transition-all duration-300">
          <Routes>
            <Route path="/" element={<Home/>} />
            <Route path="/sorting/bubble" element={<BubbleSort />} />
            <Route path="/sorting/selection" element={<SelectionSort/>} />
            <Route path="/sorting/insertion" element={<InsertionSort/>} />
            <Route path="/searching/linear" element={<LinearSearch />} />
            <Route path="/searching/binary" element={<BinarySearch/>} />
          </Routes>
        </main>
      </div>
      <Footer />
    </div>
  );
}


