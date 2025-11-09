import React from "react";

const complexityData = {
  "Bubble Sort": { time: "O(n²)", space: "O(1)" },
  "Selection Sort": { time: "O(n²)", space: "O(1)" },
  "Insertion Sort": { time: "O(n²)", space: "O(1)" },
};

const ComplexityCard = ({ selectedAlgo }) => {
  const data = complexityData[selectedAlgo] || {};
  return (
    <div className="max-w-sm mx-auto p-4 bg-gray-800 text-white rounded shadow my-4">
      <h2 className="text-xl font-bold mb-2">{selectedAlgo} Complexity</h2>
      <p>Time Complexity: {data.time}</p>
      <p>Space Complexity: {data.space}</p>
    </div>
  );
};

export default ComplexityCard;
