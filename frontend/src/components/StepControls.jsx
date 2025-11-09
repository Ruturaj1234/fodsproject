import React from "react";

export default function StepControls({
  isPlaying,
  togglePlay,
  nextStep,
  prevStep,
  restart,
  stepMode,
  setStepMode,
  highlightMode,
  setHighlightMode,
  speed,
  setSpeed,
  currentStep,
  totalSteps,
}) {
  return (
    <div className="flex flex-col items-center gap-4 mt-6">
      {/* Buttons */}
      <div className="flex flex-wrap justify-center gap-3">
        <button onClick={prevStep} className="px-4 py-2 rounded bg-gray-300 text-black">⏮ Prev</button>
        <button onClick={togglePlay} className="px-4 py-2 rounded bg-orange-600 text-white">
          {isPlaying ? "⏸ Pause" : "▶️ Play"}
        </button>
        <button onClick={nextStep} className="px-4 py-2 rounded bg-gray-300 text-black">⏭ Next</button>
        <button onClick={restart} className="px-4 py-2 rounded bg-blue-600 text-white">🔄 Restart</button>
      </div>

      {/* Toggles */}
      <div className="flex gap-6 text-sm text-gray-300 mt-2">
        <label className="flex items-center gap-2">
          <input type="checkbox" checked={stepMode} onChange={() => setStepMode(!stepMode)} />
          Step Mode
        </label>
        <label className="flex items-center gap-2">
          <input type="checkbox" checked={highlightMode} onChange={() => setHighlightMode(!highlightMode)} />
          Highlight Mode
        </label>
      </div>

      {/* Speed control */}
      <div className="flex flex-col items-center mt-2">
        <label className="text-gray-300 text-sm mb-1">Speed: {speed} ms</label>
        <input
          type="range"
          min="200"
          max="1000"
          step="100"
          value={speed}
          onChange={(e) => setSpeed(Number(e.target.value))}
          className="w-64 accent-orange-600"
        />
      </div>

      {/* Progress bar */}
      <div className="w-3/4 bg-gray-700 rounded-full h-2 mt-4 overflow-hidden">
        <div
          className="bg-orange-500 h-2 rounded-full transition-all"
          style={{ width: `${(currentStep / (totalSteps - 1 || 1)) * 100}%` }}
        />
      </div>

      {/* Step counter */}
      <div className="text-gray-400 text-sm">
        Step {currentStep + 1} / {totalSteps}
      </div>
    </div>
  );
}
