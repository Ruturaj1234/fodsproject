import { useState, useEffect } from "react";

const LinearSearch = () => {
  const [visualizationData, setVisualizationData] = useState(null);
  const [currentStep, setCurrentStep] = useState(-1);
  const [isPlaying, setIsPlaying] = useState(false);
  const [message, setMessage] = useState("Click Play to start visualization");
  const [activeTab, setActiveTab] = useState("cpp");
  const [speed, setSpeed] = useState(1000);

  useEffect(() => {
    fetch("/data/linearSearchData.json")
      .then((res) => res.json())
      .then((data) => setVisualizationData(data))
      .catch((err) => console.error("Error loading JSON:", err));
  }, []);

  useEffect(() => {
    if (!visualizationData || !isPlaying) return;

    if (currentStep < visualizationData.steps.length - 1) {
      const timer = setTimeout(() => {
        const next = currentStep + 1;
        setCurrentStep(next);
        setMessage(visualizationData.steps[next].message);
      }, speed);
      return () => clearTimeout(timer);
    } else {
      setIsPlaying(false);
    }
  }, [isPlaying, currentStep, visualizationData, speed]);

  const handlePlay = () => {
    if (currentStep >= (visualizationData?.steps.length || 0) - 1) {
      setCurrentStep(-1);
    }
    setIsPlaying(true);
  };

  const handlePause = () => setIsPlaying(false);

  const handleReset = () => {
    setCurrentStep(-1);
    setIsPlaying(false);
    setMessage("Click Play to start visualization");
  };

  const handleNextStep = () => {
    if (currentStep < visualizationData.steps.length - 1) {
      const next = currentStep + 1;
      setCurrentStep(next);
      setMessage(visualizationData.steps[next].message);
    }
  };

  const handlePrevStep = () => {
    if (currentStep > -1) {
      const prev = currentStep - 1;
      setCurrentStep(prev);
      if (prev === -1) {
        setMessage("Click Play to start visualization");
      } else {
        setMessage(visualizationData.steps[prev].message);
      }
    }
  };

  const getCurrentStep = () => {
    if (!visualizationData || currentStep === -1) return null;
    return visualizationData.steps[currentStep];
  };

  const step = getCurrentStep();
  const currentIndex = step?.index ?? -1;
  const found = step?.found ?? false;

  if (!visualizationData) {
    return (
      <div className="flex justify-center items-center min-h-screen text-white bg-gray-900">
        Loading data...
      </div>
    );
  }

  const cppCode = `#include <iostream>
#include <vector>
using namespace std;

int linearSearch(vector<int>& arr, int target) {
    for (int i = 0; i < arr.size(); i++) {
        if (arr[i] == target) return i;
    }
    return -1;
}`;

  const javaCode = `public class LinearSearch {
    public static int linearSearch(int[] arr, int target) {
        for (int i = 0; i < arr.length; i++) {
            if (arr[i] == target) return i;
        }
        return -1;
    }
}`;

  const jsCode = `function linearSearch(arr, target) {
    for (let i = 0; i < arr.length; i++) {
        if (arr[i] === target) return i;
    }
    return -1;
}`;

  return (
    <div className="min-h-screen bg-gray-900 py-12 px-4">
      <div className="max-w-7xl mx-auto space-y-12">
        {/* Header */}
        <div className="text-center space-y-4">
          <h1 className="text-6xl font-bold text-orange-500 animate-pulse">
            Linear Search Visualizer
          </h1>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            Watch how the algorithm checks <span className="text-orange-400 font-bold">one element at a time</span> until the target is found!
          </p>
        </div>

        {/* Target */}
        <div className="text-center">
          <p className="text-gray-400 text-lg mb-3">Target Value</p>
          <div className="inline-block bg-gradient-to-r from-purple-600 to-pink-600 text-white px-12 py-6 rounded-2xl text-5xl font-bold shadow-2xl shadow-purple-500/50">
            {visualizationData.target}
          </div>
        </div>

        {/* Legend */}
        <div className="flex justify-center gap-6 flex-wrap text-sm">
          <div className="flex items-center gap-2">
            <div className="w-6 h-6 bg-green-500 rounded"></div>
            <span className="text-gray-300">Checked</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-6 h-6 bg-yellow-500 rounded"></div>
            <span className="text-gray-300">Checking Now</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-6 h-6 bg-red-500 rounded"></div>
            <span className="text-gray-300">Found!</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-6 h-6 bg-gray-700 rounded"></div>
            <span className="text-gray-300">Not Checked Yet</span>
          </div>
        </div>

        {/* Array with Pointers */}
        <div className="relative bg-gray-800/50 backdrop-blur-sm rounded-3xl p-10 border-4 border-gray-700 shadow-2xl">
          <div className="flex justify-center items-end gap-4 min-h-[300px] relative">
            {visualizationData.array.map((value, index) => {
              const isChecking = currentIndex === index;
              const isFound = found && index === currentIndex;
              const isChecked = currentStep !== -1 && index < currentIndex;
              const isInRange = index <= currentIndex;

              return (
                <div key={index} className="flex flex-col items-center gap-3">
                  {/* Current Pointer */}
                  {isChecking && (
                    <div className="absolute -top-16 animate-pulse">
                      <div className="text-yellow-400 font-bold text-xl">Current</div>
                    </div>
                  )}

                  {/* Bar */}
                  <div
                    className={`relative w-20 transition-all duration-500 transform ${
                      isChecking ? "scale-125" : "scale-100"
                    }`}
                  >
                    <div
                      className={`w-full flex flex-col items-center justify-center rounded-xl text-white font-bold text-2xl shadow-2xl transition-all duration-500 ${
                        isFound
                          ? "h-32 bg-gradient-to-t from-red-600 to-red-400 animate-bounce"
                          : isChecking
                          ? "h-36 bg-gradient-to-t from-yellow-600 to-yellow-400"
                          : isChecked
                          ? "h-28 bg-gradient-to-t from-green-600 to-green-400 opacity-70"
                          : "h-20 bg-gray-700"
                      }`}
                    >
                      <span className="drop-shadow-lg">{value}</span>
                    </div>
                    {isFound && (
                      <div className="absolute inset-0 rounded-xl ring-4 ring-red-500 ring-offset-4 ring-offset-gray-900 animate-ping"></div>
                    )}
                  </div>

                  <span className="text-gray-500 text-sm font-mono">{index}</span>
                </div>
              );
            })}
          </div>

          {/* Progress Bar */}
          {currentStep !== -1 && (
            <div className="absolute bottom-0 left-0 h-2 bg-orange-500 rounded-r-full transition-all duration-500"
              style={{ width: `${((currentIndex + 1) / visualizationData.array.length) * 100}%` }}
            />
          )}
        </div>

        {/* Message */}
        <div className="bg-gradient-to-r from-purple-900/50 to-pink-900/50 border border-purple-700 rounded-2xl p-6 text-center">
          <p className="text-white text-xl font-semibold">
            {message}
            {currentStep !== -1 && (
              <span className="block mt-2 text-yellow-300">
                Currently at index: <span className="font-bold">{currentIndex}</span>
              </span>
            )}
          </p>
        </div>

        {/* Controls */}
        <div className="flex flex-col items-center gap-8">
          <div className="flex justify-center gap-4 flex-wrap">
            <button
              onClick={handlePrevStep}
              disabled={currentStep <= -1}
              className="bg-purple-600 hover:bg-purple-700 disabled:bg-gray-700 text-white px-8 py-4 rounded-xl font-bold text-lg flex items-center gap-3 transition-all shadow-lg"
            >
              Previous
            </button>

            {!isPlaying ? (
              <button
                onClick={handlePlay}
                className="bg-gradient-to-r from-orange-500 to-pink-500 hover:from-orange-600 hover:to-pink-600 text-white px-10 py-5 rounded-xl font-bold text-xl flex items-center gap-3 transition-all shadow-2xl"
              >
                <svg className="w-8 h-8" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M8 5v14l11-7z" />
                </svg>
                Play
              </button>
            ) : (
              <button
                onClick={handlePause}
                className="bg-gray-700 hover:bg-gray-600 text-white px-10 py-5 rounded-xl font-bold text-xl flex items-center gap-3 transition-all shadow-lg"
              >
                Pause
              </button>
            )}

            <button
              onClick={handleNextStep}
              disabled={currentStep >= visualizationData.steps.length - 1}
              className="bg-blue-600 hover:bg-blue-700 disabled:bg-gray-700 text-white px-8 py-4 rounded-xl font-bold text-lg flex items-center gap-3 transition-all shadow-lg"
            >
              Next Step
            </button>

            <button
              onClick={handleReset}
              className="bg-gray-700 hover:bg-gray-600 text-white px-8 py-4 rounded-xl font-bold text-lg flex items-center gap-3 transition-all shadow-lg border-2 border-gray-600"
            >
              Reset
            </button>
          </div>

          {/* Speed */}
          <div className="w-full max-w-md bg-gray-800 border-2 border-gray-700 rounded-2xl p-6">
            <div className="flex items-center gap-4">
              <span className="text-gray-300 font-semibold">Speed:</span>
              <input
                type="range"
                min="200"
                max="2000"
                step="100"
                value={speed}
                onChange={(e) => setSpeed(Number(e.target.value))}
                className="flex-1 h-3 bg-gray-700 rounded-lg appearance-none cursor-pointer"
              />
              <span className="text-orange-400 font-bold w-20 text-right">
                {speed}ms
              </span>
            </div>
          </div>
        </div>

        {/* Stats */}
        <div className="flex justify-center gap-12 text-lg font-semibold">
          <div className="bg-gray-800 px-8 py-4 rounded-xl border border-gray-700">
            Step: <span className="text-orange-400">{currentStep + 1}</span> / {visualizationData.steps.length}
          </div>
          <div className="bg-gray-800 px-8 py-4 rounded-xl border border-gray-700">
            Comparisons: <span className="text-green-400">{currentStep >= 0 ? currentStep + 1 : 0}</span>
          </div>
        </div>

        {/* Complexity + Description */}
        <section className="grid md:grid-cols-2 gap-6">
          <div className="bg-gray-800 border border-gray-700 rounded-lg">
            <div className="p-6 border-b border-gray-700">
              <h2 className="text-2xl font-bold text-white">Time & Space Complexity</h2>
            </div>
            <div className="p-6">
              <table className="w-full">
                <tbody>
                  <tr className="border-b border-gray-700">
                    <td className="py-3 px-4 text-white font-medium">Best Case</td>
                    <td className="py-3 px-4">
                      <code className="bg-gray-900 px-3 py-1 rounded text-orange-500 text-lg">O(1)</code>
                    </td>
                  </tr>
                  <tr className="border-b border-gray-700">
                    <td className="py-3 px-4 text-white font-medium">Worst Case</td>
                    <td className="py-3 px-4">
                      <code className="bg-gray-900 px-3 py-1 rounded text-orange-500 text-lg">O(n)</code>
                    </td>
                  </tr>
                  <tr>
                    <td className="py-3 px-4 text-white font-medium">Space</td>
                    <td className="py-3 px-4">
                      <code className="bg-gray-900 px-3 py-1 rounded text-orange-500 text-lg">O(1)</code>
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>

          <div className="bg-gray-800 border border-gray-700 rounded-lg">
            <div className="p-6 border-b border-gray-700">
              <h2 className="text-2xl font-bold text-white">About Linear Search</h2>
            </div>
            <div className="p-6 space-y-4 text-gray-300 text-lg">
              <p>
                The simplest searching algorithm — just go from left to right!
              </p>
              <p className="text-orange-400 font-bold">
                Works on any array — sorted or unsorted
              </p>
            </div>
          </div>
        </section>

        {/* Code Tabs */}
        <section>
          <div className="bg-gray-800 border border-gray-700 rounded-lg">
            <div className="p-6 border-b border-gray-700">
              <h2 className="text-2xl font-bold text-white">Implementation</h2>
            </div>
            <div className="p-6">
              <div className="flex justify-center gap-2 mb-6">
                {["cpp", "java", "javascript"].map((lang) => (
                  <button
                    key={lang}
                    onClick={() => setActiveTab(lang)}
                    className={`px-8 py-3 rounded-xl font-bold text-lg transition-all ${
                      activeTab === lang
                        ? "bg-gradient-to-r from-orange-500 to-pink-500 text-white shadow-xl"
                        : "bg-gray-700 text-gray-300 hover:bg-gray-600"
                    }`}
                  >
                    {lang.toUpperCase()}
                  </button>
                ))}
              </div>

              <pre className="bg-gray-900 border-2 border-gray-700 rounded-2xl p-6 overflow-x-auto">
                <code className="text-sm text-gray-100 font-mono">
                  {activeTab === "cpp" && cppCode}
                  {activeTab === "java" && javaCode}
                  {activeTab === "javascript" && jsCode}
                </code>
              </pre>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
};

export default LinearSearch;