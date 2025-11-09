import { useState, useEffect } from "react";

const InsertionSort = () => {
  const [visualizationData, setVisualizationData] = useState(null);
  const [currentStep, setCurrentStep] = useState(-1);
  const [isPlaying, setIsPlaying] = useState(false);
  const [message, setMessage] = useState("Click Play to start visualization");
  const [activeTab, setActiveTab] = useState("cpp");
  const [speed, setSpeed] = useState(800);

  useEffect(() => {
    fetch("/data/insertionsortsteps.json")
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
      setMessage("SORTED! Everything in place!");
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
      setMessage(`SHIFTED ${step.arr[swp[1]]} → position ${swp[1]}`);
    } else if (comp && comp[0] !== -1) {
      const key = step.arr[comp[0]];
      const compared = step.arr[comp[1]];
      setMessage(`Key ${key} > ${compared} → shift right!`);
    } else {
      setMessage("Inserting next element...");
    }
  };

  if (!visualizationData) {
    return (
      <div className="flex justify-center items-center min-h-screen text-white bg-gray-900">
        Loading insertion magic...
      </div>
    );
  }

  const currentArray = currentStep === -1 ? visualizationData[0].arr : visualizationData[currentStep].arr;
  const step = currentStep === -1 ? null : visualizationData[currentStep];
  const comparing = step?.compare || [];
  const swapping = step?.swap || [];

  // Find current key index (i)
  let keyIndex = -1;
  if (step && comparing[0] !== -1) keyIndex = comparing[0];

  const cppCode = `void insertionSort(vector<int>& arr) {
    int n = arr.size();
    for (int i = 1; i < n; i++) {
        int key = arr[i];
        int j = i - 1;
        while (j >= 0 && arr[j] > key) {
            arr[j + 1] = arr[j];
            j--;
        }
        arr[j + 1] = key;
    }
}`;

  const javaCode = `void insertionSort(int[] arr) {
    int n = arr.length;
    for (int i = 1; i < n; i++) {
        int key = arr[i];
        int j = i - 1;
        while (j >= 0 && arr[j] > key) {
            arr[j + 1] = arr[j];
            j--;
        }
        arr[j + 1] = key;
    }
}`;

  const jsCode = `function insertionSort(arr) {
    for (let i = 1; i < arr.length; i++) {
        let key = arr[i];
        let j = i - 1;
        while (j >= 0 && arr[j] > key) {
            arr[j + 1] = arr[j];
            j--;
        }
        arr[j + 1] = key;
    }
    return arr;
}`;

  return (
    <div className="min-h-screen bg-gray-900 py-12 px-4">
      <div className="max-w-7xl mx-auto space-y-12">
        {/* Header */}
        <div className="text-center space-y-4">
          <h1 className="text-6xl font-bold text-orange-500 animate-pulse">
            Insertion Sort Visualizer
          </h1>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            Watch how each element is <span className="text-orange-400 font-bold">inserted</span> into its correct position!
          </p>
        </div>

        {/* Legend */}
        <div className="flex justify-center gap-6 flex-wrap text-sm">
          <div className="flex items-center gap-2">
            <div className="w-6 h-6 bg-green-500 rounded"></div>
            <span className="text-gray-300">Sorted</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-6 h-6 bg-purple-500 rounded"></div>
            <span className="text-gray-300">Current Key</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-6 h-6 bg-yellow-500 rounded"></div>
            <span className="text-gray-300">Being Compared</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-6 h-6 bg-red-500 rounded"></div>
            <span className="text-gray-300">Shifting</span>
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
              const isKey = keyIndex === index;
              const isComparing = comparing.includes(index);
              const isShifting = swapping.includes(index);
              const isSorted = index < (keyIndex === -1 ? 0 : keyIndex);

              return (
                <div key={index} className="flex flex-col items-center gap-4">
                  {/* Labels */}
                  {isKey && (
                    <div className="absolute -top-20 animate-bounce">
                      <div className="text-purple-400 font-black text-2xl drop-shadow-lg">KEY</div>
                    </div>
                  )}
                  {isShifting && (
                    <div className="absolute -top-16">
                      <div className="text-red-400 font-bold text-xl">→</div>
                    </div>
                  )}

                  {/* Bar */}
                  <div
                    className={`relative w-20 transition-all duration-700 transform ${
                      isShifting ? "translate-x-8" : isKey ? "scale-130" : ""
                    }`}
                  >
                    <div
                      className={`w-full flex items-center justify-center rounded-xl text-white font-bold text-2xl shadow-2xl transition-all duration-700 ${
                        isSorted
                          ? "h-32 bg-gradient-to-t from-green-600 to-emerald-500 ring-4 ring-green-400"
                          : isKey
                          ? "h-38 bg-gradient-to-t from-purple-600 to-pink-600 ring-8 ring-purple-400 animate-pulse"
                          : isShifting
                          ? "h-34 bg-gradient-to-t from-red-600 to-red-400"
                          : isComparing
                          ? "h-32 bg-gradient-to-t from-yellow-600 to-yellow-400"
                          : "h-28 bg-gray-700"
                      }`}
                    >
                      <span className="drop-shadow-2xl">{value}</span>
                    </div>
                    {isKey && (
                      <div className="absolute inset-0 rounded-xl ring-8 ring-purple-500 animate-ping"></div>
                    )}
                  </div>

                  <span className="text-gray-500 text-sm font-mono">[{index}]</span>
                </div>
              );
            })}
          </div>

          {/* Progress Bar */}
          {currentStep !== -1 && keyIndex !== -1 && (
            <div
              className="absolute bottom-0 left-0 h-3 bg-gradient-to-r from-orange-500 to-pink-500 rounded-r-full transition-all duration-500"
              style={{ width: `${((keyIndex + 1) / currentArray.length) * 100}%` }}
            />
          )}
        </div>

        {/* Message */}
        <div className="bg-gradient-to-r from-purple-900/50 to-pink-900/50 border border-purple-700 rounded-2xl p-6 text-center">
          <p className="text-white text-xl font-semibold">
            {message}
            {keyIndex !== -1 && (
              <span className="block mt-2 text-yellow-300">
                Inserting element at index {keyIndex} into sorted portion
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
            Shifts: <span className="text-red-400">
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
                    <td className="py-3 px-4 text-white font-medium">Best</td>
                    <td className="py-3 px-4"><code className="bg-gray-900 px-3 py-1 rounded text-orange-500 text-lg">O(n)</code></td>
                  </tr>
                  <tr className="border-b border-gray-700">
                    <td className="py-3 px-4 text-white font-medium">Worst</td>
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
              <h2 className="text-2xl font-bold text-white">About Insertion Sort</h2>
            </div>
            <div className="p-6 space-y-4 text-gray-300 text-lg">
              <p>Builds the sorted array one item at a time — like sorting playing cards!</p>
              <p className="text-orange-400 font-bold">Fast on nearly sorted data • Adaptive • Stable</p>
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

export default InsertionSort;

