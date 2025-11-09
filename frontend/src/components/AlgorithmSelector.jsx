import React, { useState } from "react";

const AlgorithmSelector = ({ selectedAlgo, setSelectedAlgo, generateRandomArray }) => {
  const algorithms = [
    {
      name: "Bubble Sort",
      info: (
        <>
          <p>🔹 Repeatedly swaps adjacent elements if in wrong order.</p>
          <p>🔹 Time: Best O(n), Avg/Worst O(n²)</p>
          <p>🔹 Space: O(1)</p>
          <p>🔹 Example: [5,3,2] → [3,5,2] → [3,2,5]</p>
        </>
      ),
    },
    {
      name: "Selection Sort",
      info: (
        <>
          <p>🔹 Selects minimum from unsorted and places at start.</p>
          <p>🔹 Time: O(n²)</p>
          <p>🔹 Space: O(1)</p>
          <p>🔹 Example: [5,3,2] → [2,3,5]</p>
        </>
      ),
    },
    {
      name: "Insertion Sort",
      info: (
        <>
          <p>🔹 Inserts each element in correct position in sorted part.</p>
          <p>🔹 Time: Best O(n), Avg/Worst O(n²)</p>
          <p>🔹 Space: O(1)</p>
          <p>🔹 Example: [5,3,2] → [3,5,2] → [2,3,5]</p>
        </>
      ),
    },
  ];

  const [infoVisible, setInfoVisible] = useState(null);

  const toggleInfo = (algoName) => {
    setInfoVisible(infoVisible === algoName ? null : algoName);
  };

  return (
    <div className="flex justify-center gap-6 my-4 relative">
      {algorithms.map((algo) => (
        <div key={algo.name} className="flex flex-col items-center relative">
          <div className="flex items-center gap-2">
            <button
              className={`px-4 py-2 rounded shadow ${
                selectedAlgo === algo.name
                  ? "bg-orange-600 text-white"
                  : "bg-gray-200 text-gray-800"
              }`}
              onClick={() => setSelectedAlgo(algo.name)}
            >
              {algo.name}
            </button>
            <button
              className="px-2 py-1 bg-gray-400 text-white rounded text-sm"
              onClick={() => toggleInfo(algo.name)}
            >
              ℹ️
            </button>
          </div>

          {infoVisible === algo.name && (
            <div className="absolute top-full mt-1 p-3 w-72 bg-gray-800 text-white text-sm rounded shadow z-10">
              {algo.info}
              <button
                className="ml-2 text-red-400 font-bold float-right"
                onClick={() => setInfoVisible(null)}
              >
                ✖
              </button>
            </div>
          )}
        </div>
      ))}

      <button
        className="px-4 py-2 bg-blue-600 text-white rounded shadow"
        onClick={generateRandomArray}
      >
        Generate Random Array
      </button>
    </div>
  );
};

export default AlgorithmSelector;
