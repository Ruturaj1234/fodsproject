import React from "react";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend
} from "chart.js";
import { Bar } from "react-chartjs-2";

ChartJS.register(CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend);

export default function ArrayVisualizer({ steps, currentStep }) {
  if (!steps || steps.length === 0) {
    return (
      <p className="text-center mt-6 text-gray-400">
        No data loaded. Click “Generate Random Array” or select a sorting algorithm.
      </p>
    );
  }

  const current = steps[currentStep] || { arr: [] };
  const arr = current.arr;

  // 🟠 Show positions instead of values
  let actionText = "Processing...";
  if (current.swap) {
    actionText = `Swapping position ${current.swap[0] + 1} and position ${current.swap[1] + 1}`;
  } else if (current.compare) {
    actionText = `Comparing position ${current.compare[0] + 1} and position ${current.compare[1] + 1}`;
  } else {
    actionText = "No comparison or swap at this step.";
  }

  const chartData = {
    labels: arr.map((_, i) => i + 1),
    datasets: [
      {
        label: "Values",
        data: arr,
        backgroundColor: arr.map((_, i) => {
          if (current.swap && (i === current.swap[0] || i === current.swap[1])) return "#ef4444"; // red
          if (current.compare && (i === current.compare[0] || i === current.compare[1])) return "#3b82f6"; // blue
          return "#f59e0b"; // orange
        }),
        borderRadius: 8,
      },
    ],
  };

  const options = {
    responsive: true,
    plugins: {
      legend: { display: false },
      title: { display: true, text: "Sorting Visualization", color: "#f3f4f6" },
    },
    animation: { duration: 400 },
    scales: {
      x: { ticks: { color: "#d1d5db" }, grid: { color: "rgba(255,255,255,0.1)" } },
      y: { ticks: { color: "#d1d5db" }, grid: { color: "rgba(255,255,255,0.1)" } },
    },
  };

  return (
    <div className="flex flex-col items-center p-6 bg-gray-800 rounded-2xl shadow-lg mx-4 mt-4">
      <div className="w-full md:w-3/4">
        <Bar data={chartData} options={options} />
      </div>

      {/* 🟢 Action text below chart (position-based) */}
      <p className="mt-4 text-gray-200 text-lg font-semibold italic">
        {actionText}
      </p>

      <div className="flex gap-3 mt-4">
        {arr.map((num, i) => (
          <div
            key={i}
            className={`px-3 py-2 rounded-md text-center w-10 font-semibold ${
              current.swap && (i === current.swap[0] || i === current.swap[1])
                ? "bg-red-600"
                : current.compare && (i === current.compare[0] || i === current.compare[1])
                ? "bg-blue-600"
                : "bg-orange-600"
            }`}
          >
            {num}
          </div>
        ))}
      </div>

      <div className="flex gap-4 mt-4 text-sm text-gray-300">
        <div><span className="inline-block w-4 h-4 bg-red-500 mr-2"></span>Swapping</div>
        <div><span className="inline-block w-4 h-4 bg-blue-500 mr-2"></span>Comparing</div>
        <div><span className="inline-block w-4 h-4 bg-orange-500 mr-2"></span>Normal</div>
      </div>
    </div>
  );
}
