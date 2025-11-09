import { useState, useEffect } from "react";

const SelectionSort = () => {
  const [visualizationData, setVisualizationData] = useState(null);
  const [currentStep, setCurrentStep] = useState(-1);
  const [isPlaying, setIsPlaying] = useState(false);
  const [message, setMessage] = useState("Click Play to start visualization");
  const [activeTab, setActiveTab] = useState("cpp");
  const [speed, setSpeed] = useState(800);

  useEffect(() => {
    fetch("/data/selectionsortsteps.json")
      .then((res) => res.json())
      .then((data) => setVisualizationData(data))
      .catch((err) => console.error("Error loading JSON:", err));
  }, []);

  useEffect(() => {
    if (!visualizationData || !isPlaying) return;

    if (currentStep < visualizationData.length - 1) {
      const timer = setTimeout(() => {
        const next = currentStep + 1;
        setCurrentStep(next);
        updateMessage(next);
      }, speed);
      return () => clearTimeout(timer);
    } else {
      setIsPlaying(false);
      setMessage("SORTED! Selection complete!");
    }
  }, [isPlaying, currentStep, visualizationData, speed]);

  const handlePlay = () => {
    if (currentStep >= visualizationData.length - 1) setCurrentStep(-1);
    setIsPlaying(true);
  };
  const handlePause = () => setIsPlaying(false);
  const handleReset = () => {
    setCurrentStep(-1);
    setIsPlaying(false);
    setMessage("Click Play to start visualization");
  };
  const handleNextStep = () => {
    if (currentStep < visualizationData.length - 1) {
      const next = currentStep + 1;
      setCurrentStep(next);
      updateMessage(next);
    }
  };
  const handlePrevStep = () => {
    if (currentStep > -1) {
      const prev = currentStep - 1;
      setCurrentStep(prev);
      if (prev === -1) setMessage("Click Play to start visualization");
      else updateMessage(prev);
    }
  };

  const updateMessage = (idx) => {
    const step = visualizationData[idx];
    const comp = step.compare;
    const swp = step.swap;

    if (swp && swp[0] !== -1) {
      setMessage(`SWAPPED ${step.arr[swp[0]]} with ${step.arr[swp[1]]} — placed in position!`);
    } else if (comp && comp[0] !== -1) {
      setMessage(`Comparing: arr[${comp[0]}]=${step.arr[comp[0]]} vs arr[${comp[1]}]=${step.arr[comp[1]]}`);
    } else {
      setMessage("Scanning for smallest element...");
    }
  };

  if (!visualizationData) {
    return (
      <div className="flex justify-center items-center min-h-screen text-white bg-gray-900">
        Loading selection magic...
      </div>
    );
  }

  const currentArray = currentStep === -1 ? visualizationData[0].arr : visualizationData[currentStep].arr;
  const step = currentStep === -1 ? null : visualizationData[currentStep];
  const comparing = step?.compare || [];
  const swapping = step?.swap || [];

  // Find current pass (i)
  const pass = currentStep === -1 ? 0 : Math.floor(currentStep / (currentArray.length));

  const cppCode = `void selectionSort(vector<int>& arr) {
    int n = arr.size();
    for (int i = 0; i < n-1; i++) {
        int min_idx = i;
        for (int j = i+1; j < n; j++)
            if (arr[j] < arr[min_idx])
                min_idx = j;
        if (min_idx != i)
            swap(arr[i], arr[min_idx]);
    }
}`;

  const javaCode = `void selectionSort(int[] arr) {
    int n = arr.length;
    for (int i = 0; i < n-1; i++) {
        int minIdx = i;
        for (int j = i+1; j < n; j++)
            if (arr[j] < arr[minIdx])
                minIdx = j;
        if (minIdx != i) {
            int temp = arr[i];
            arr[i] = arr[minIdx];
            arr[minIdx] = temp;
        }
    }
}`;

  const jsCode = `function selectionSort(arr) {
    for (let i = 0; i < arr.length-1; i++) {
        let minIdx = i;
        for (let j = i+1; j < arr.length; j++)
            if (arr[j] < arr[minIdx])
                minIdx = j;
        if (minIdx !== i)
            [arr[i], arr[minIdx]] = [arr[minIdx], arr[i]];
    }
    return arr;
}`;

  return (
    <div className="min-h-screen bg-gray-900 py-12 px-4">
      <div className="max-w-7xl mx-auto space-y-12">
        {/* Header */}
        <div className="text-center space-y-4">
          <h1 className="text-6xl font-bold text-orange-500 animate-pulse">
            Selection Sort Visualizer
          </h1>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            Watch how the algorithm <span className="text-orange-400 font-bold">selects the smallest</span> element and places it in position!
          </p>
        </div>

        {/* Legend */}
        <div className="flex justify-center gap-6 flex-wrap text-sm">
          <div className="flex items-center gap-2">
            <div className="w-6 h-6 bg-green-500 rounded"></div>
            <span className="text-gray-300">Sorted (Fixed)</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-6 h-6 bg-cyan-500 rounded"></div>
            <span className="text-gray-300">Current Minimum</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-6 h-6 bg-yellow-500 rounded"></div>
            <span className="text-gray-300">Being Compared</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-6 h-6 bg-red-500 rounded"></div>
            <span className="text-gray-300">Swapping!</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-6 h-6 bg-gray-700 rounded"></div>
            <span className="text-gray-300">Unsorted</span>
          </div>
        </div>

        {/* Array */}
        <div className="relative bg-gray-800/50 backdrop-blur-sm rounded-3xl p-10 border-4 border-gray-700 shadow-2xl">
          <div className="flex justify-center items-end gap-5 min-h-[320px]">
            {currentArray.map((value, index) => {
              const isComparing = comparing.includes(index);
              const isSwapping = swapping.includes(index);
              const isCurrentMin = comparing[0] === index;
              const isSorted = index < pass;

              return (
                <div key={index} className="flex flex-col items-center gap-4">
                  {/* Labels */}
                  {isCurrentMin && !isSwapping && (
                    <div className="absolute -top-20 animate-pulse">
                      <div className="text-cyan-400 font-black text-2xl drop-shadow-lg">MIN</div>
                    </div>
                  )}
                  {isSwapping && (
                    <div className="absolute -top-20 animate-bounce">
                      <div className="text-red-400 font-black text-2xl drop-shadow-lg">SWAP!</div>
                    </div>
                  )}

                  {/* Bar */}
                  <div
                    className={`relative w-20 transition-all duration-700 transform ${
                      isSwapping ? "scale-150 rotate-12" : isCurrentMin ? "scale-120" : ""
                    }`}
                  >
                    <div
                      className={`w-full flex items-center justify-center rounded-xl text-white font-bold text-2xl shadow-2xl transition-all duration-700 ${
                        isSorted
                          ? "h-32 bg-gradient-to-t from-green-600 to-emerald-500 ring-4 ring-green-400"
                          : isSwapping
                          ? "h-36 bg-gradient-to-t from-red-600 to-red-400 animate-pulse"
                          : isCurrentMin
                          ? "h-34 bg-gradient-to-t from-cyan-500 to-blue-500 ring-4 ring-cyan-400"
                          : isComparing
                          ? "h-32 bg-gradient-to-t from-yellow-600 to-yellow-400"
                          : "h-28 bg-gray-700"
                      }`}
                    >
                      <span className="drop-shadow-2xl">{value}</span>
                    </div>
                    {isSwapping && (
                      <div className="absolute inset-0 rounded-xl ring-8 ring-red-500 animate-ping"></div>
                    )}
                  </div>

                  <span className="text-gray-500 text-sm font-mono">[{index}]</span>
                </div>
              );
            })}
          </div>

          {/* Progress Bar */}
          {currentStep !== -1 && (
            <div
              className="absolute bottom-0 left-0 h-3 bg-gradient-to-r from-orange-500 to-pink-500 rounded-r-full transition-all duration-500"
              style={{ width: `${((currentStep + 1) / visualizationData.length) * 100}%` }}
            />
          )}
        </div>

        {/* Message */}
        <div className="bg-gradient-to-r from-purple-900/50 to-pink-900/50 border border-purple-700 rounded-2xl p-6 text-center">
          <p className="text-white text-xl font-semibold">
            {message}
            {currentStep !== -1 && (
              <span className="block mt-2 text-yellow-300">
                Pass {pass} • Finding minimum for position {pass}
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
              disabled={currentStep >= visualizationData.length - 1}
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
            Step: <span className="text-orange-400">{currentStep + 1}</span> / {visualizationData.length}
          </div>
          <div className="bg-gray-800 px-8 py-4 rounded-xl border border-gray-700">
            Swaps: <span className="text-red-400">
              {visualizationData.slice(0, currentStep + 1).filter(s => s.swap?.[0] !== -1).length}
            </span>
          </div>
        </div>

        {/* Complexity */}
        <section className="grid md:grid-cols-2 gap-6">
          <div className="bg-gray-800 border border-gray-700 rounded-lg">
            <div className="p-6 border-b border-gray-700">
              <h2 className="text-2xl font-bold text-white">Complexity</h2>
            </div>
            <div className="p-6">
              <table className="w-full">
                <tbody>
                  <tr className="border-b border-gray-700">
                    <td className="py-3 px-4 text-white font-medium">Time</td>
                    <td className="py-3 px-4"><code className="bg-gray-900 px-3 py-1 rounded text-orange-500 text-lg">O(n²)</code></td>
                  </tr>
                  <tr>
                    <td className="py-3 px-4 text-white font-medium">Space</td>
                    <td className="py-3 px-4"><code className="bg-gray-900 px-3 py-1 rounded text-orange-500 text-lg">O(1)</code></td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>

          <div className="bg-gray-800 border border-gray-700 rounded-lg">
            <div className="p-6 border-b border-gray-700">
              <h2 className="text-2xl font-bold text-white">About Selection Sort</h2>
            </div>
            <div className="p-6 space-y-4 text-gray-300 text-lg">
              <p>Finds the smallest element in each pass and places it at the beginning.</p>
              <p className="text-orange-400 font-bold">Simple • Stable • Great for learning</p>
            </div>
          </div>
        </section>

        {/* Code */}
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

export default SelectionSort;




