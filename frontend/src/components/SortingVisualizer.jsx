import React, { useState, useEffect } from "react";
import AlgorithmSelector from "./AlgorithmSelector";
import ArrayVisualizer from "./ArrayVisualizer";
import StepControls from "./StepControls";
import ComplexityCard from "./ComplexityCard";

export default function SortingVisualizer() {
  const [selectedAlgo, setSelectedAlgo] = useState("Bubble Sort");
  const [steps, setSteps] = useState([]);
  const [currentStep, setCurrentStep] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [loading, setLoading] = useState(false);
  const [generateRandomClicked, setGenerateRandomClicked] = useState(false);

  // ✅ new controls
  const [highlightMode, setHighlightMode] = useState(true);
  const [speed, setSpeed] = useState(600);

  const SAMPLE_ARRAY = [
    { arr: [5, 3, 8, 1, 2], swap: null, compare: null },
    { arr: [3, 5, 8, 1, 2], swap: [0, 1], compare: null },
    { arr: [3, 5, 1, 8, 2], swap: [2, 3], compare: null },
  ];

  // ✅ Fetch backend JSON when algorithm changes
  useEffect(() => {
    if (!selectedAlgo || generateRandomClicked) return;

    const fetchSteps = async () => {
      setLoading(true);
      try {
        const res = await fetch(`/data/${selectedAlgo.toLowerCase().replace(" ", "")}steps.json`);
        if (!res.ok) throw new Error("Failed to fetch backend data");
        const data = await res.json();
        setSteps(data);
        setCurrentStep(0);
      } catch (err) {
        console.error("Backend fetch error:", err);
        setSteps([]);
      } finally {
        setLoading(false);
        setGenerateRandomClicked(false);
      }
    };

    fetchSteps();
  }, [selectedAlgo, generateRandomClicked]);

  // ✅ Handle sample array
  const generateRandomArray = () => {
    setSteps(SAMPLE_ARRAY);
    setCurrentStep(0);
    setGenerateRandomClicked(true);
    setIsPlaying(false);
  };

  // ✅ Animation for play/pause
  useEffect(() => {
    if (!isPlaying || steps.length === 0) return;
    const interval = setInterval(() => {
      setCurrentStep((prev) => (prev < steps.length - 1 ? prev + 1 : prev));
    }, speed);
    return () => clearInterval(interval);
  }, [isPlaying, steps, speed]);

  // ✅ Control functions
  const togglePlay = () => setIsPlaying(!isPlaying);
  const nextStep = () => setCurrentStep((p) => Math.min(p + 1, steps.length - 1));
  const prevStep = () => setCurrentStep((p) => Math.max(p - 1, 0));
  const restart = () => setCurrentStep(0);

  return (
    <div className="flex flex-col items-center p-4 w-full">
      <AlgorithmSelector
        selectedAlgo={selectedAlgo}
        setSelectedAlgo={setSelectedAlgo}
        generateRandomArray={generateRandomArray}
      />

      {loading ? (
        <p className="text-center mt-8">Loading steps...</p>
      ) : (
        <>
          <ArrayVisualizer
            steps={steps}
            currentStep={currentStep}
            highlightMode={highlightMode}
          />
          <StepControls
            isPlaying={isPlaying}
            togglePlay={togglePlay}
            nextStep={nextStep}
            prevStep={prevStep}
            restart={restart}
            highlightMode={highlightMode}
            setHighlightMode={setHighlightMode}
            speed={speed}
            setSpeed={setSpeed}
            currentStep={currentStep}
            totalSteps={steps.length}
          />
          <ComplexityCard selectedAlgo={selectedAlgo} />
        </>
      )}
    </div>
  );
}
