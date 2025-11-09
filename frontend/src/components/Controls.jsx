import { useState } from "react";

export default function Controls({
  array, setArray, algorithm, setAlgorithm, setSteps, setCurrentStep, speed, setSpeed
}) {
  const [input, setInput] = useState("");

  const handleSet = () => {
    const arr = input.split(",").map(s => Number(s.trim())).filter(n => !isNaN(n));
    setArray(arr);
    setSteps([]);
    setCurrentStep(0);
    localStorage.setItem("lastArray", JSON.stringify(arr));
  };

  const generateRandom = () => {
    const n = 8 + Math.floor(Math.random()*8);
    const arr = Array.from({length: n}, () => Math.floor(Math.random()*90)+5);
    setArray(arr);
    setInput(arr.join(","));
    setSteps([]);
    setCurrentStep(0);
    localStorage.setItem("lastArray", JSON.stringify(arr));
  };

  const copyRunCommand = () => {
    const arrText = input || array.join(",");
    if (!arrText) { alert("Enter numbers first"); return; }
    // command depends on algorithm
    let exe = algorithm === "bubble" ? "bubblesort" : algorithm === "insertion" ? "insertionsort" : "selectionsort";
    // Use quotes around CSV to avoid shell splitting
    const cmd = `cd ../backend_cpp && ./` + exe + ` "` + arrText + `"`;
    navigator.clipboard.writeText(cmd).then(() => {
      alert("Run command copied to clipboard. Paste in terminal and press Enter.");
    }, () => {
      alert("Copy failed. Command:\n" + cmd);
    });
  };

  const visualize = async () => {
    // fetch JSON which C++ produces in frontend/public/data/
    const file = algorithm === "bubble" ? "/data/bubblesortsteps.json" :
                 algorithm === "insertion" ? "/data/insertionsortsteps.json" :
                 "/data/selectionsortsteps.json";
    try {
      const res = await fetch(file, {cache: "no-store"});
      if (!res.ok) throw new Error("JSON not found");
      const data = await res.json();
      setSteps(data);
      setCurrentStep(0);
    } catch (err) {
      alert("Steps JSON not found. Run the C++ executable with the copied command to generate the JSON file.");
    }
  };

  const loadSaved = () => {
    const s = localStorage.getItem("lastArray");
    if (s) { const arr = JSON.parse(s); setArray(arr); setInput(arr.join(",")); }
    else alert("No saved array");
  };

  return (
    <div className="w-full max-w-3xl bg-gray-800 rounded p-4">
      <div className="flex gap-2 mb-3">
        <input className="flex-1 p-2 rounded bg-gray-700" placeholder="5,3,8,1" value={input}
          onChange={e => setInput(e.target.value)} />
        <button onClick={handleSet} className="px-3 bg-orange-600 rounded">Set</button>
        <button onClick={generateRandom} className="px-3 bg-green-600 rounded">Random</button>
        <button onClick={loadSaved} className="px-3 bg-blue-600 rounded">Load</button>
      </div>

      <div className="flex items-center gap-2 mb-3">
        <select value={algorithm} onChange={e => setAlgorithm(e.target.value)} className="p-2 bg-gray-700 rounded">
          <option value="bubble">Bubble Sort</option>
          <option value="insertion">Insertion Sort</option>
          <option value="selection">Selection Sort</option>
        </select>

        <button onClick={copyRunCommand} className="px-3 bg-indigo-600 rounded">Copy Run Command</button>
        <button onClick={visualize} className="px-3 bg-teal-600 rounded">Visualize</button>

        <div className="ml-auto flex items-center gap-2">
          <label className="text-sm text-gray-300">Speed</label>
          <input type="range" min="100" max="1200" value={speed} onChange={e => setSpeed(Number(e.target.value))} />
          <span className="text-sm text-gray-300">{speed}ms</span>
        </div>
      </div>

      <div className="text-xs text-gray-400">
        Workflow: enter numbers → Copy Run Command → paste+run in terminal (backend_cpp) → click Visualize.
      </div>
    </div>
  );
}
