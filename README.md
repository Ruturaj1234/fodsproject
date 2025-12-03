# Algorithm Visualizer

**Interactive visualization of sorting & searching algorithms built with React.js (frontend) and a C++ backend that emits step-by-step JSON.**

Aimed at learners and interview prep — visualize algorithm execution, step through iterations, control playback speed, and inspect time/space complexity and code snapshots.

---

## Features

* Visualizations for:

  * **Sorting:** Bubble Sort, Selection Sort, Insertion Sort
  * **Searching:** Linear Search, Binary Search
* C++ backend that runs algorithms and outputs detailed **JSON step traces**
* React.js frontend parses JSON and animates:

  * array state bars / boxes
  * highlights for comparisons / swaps / found index
  * playback controls: **Start, Next, Play/Pause, Reset, Speed**
* Shows algorithm explanation, time complexity, and code snapshots (C++, JavaScript, Java)
* Responsive UI and clean component structure

---

## Tech Stack

* Frontend: **React.js**, JavaScript, CSS (or Tailwind)
* Backend (data generator): **C++** (CLI that outputs JSON)
* Data: **JSON** step-trace files consumed by frontend

---

## Repo Structure (suggested)

```
/algorithm-visualizer
├─ /frontend
│  ├─ public/
│  │  └─ data/
│  │     └─ output.json    # JSON produced by C++ or API
│  ├─ src/
│  └─ package.json
├─ /backend
│  └─ algo_generator.cpp   # C++ code that generates step-by-step JSON
├─ README.md
```

---

## JSON Format (example)

The C++ program should output a JSON array of step objects. Example schema:

```json
[
  {
    "step": 0,
    "array": [5, 3, 8, 2, 1],
    "action": "initial",
    "highlight": []
  },
  {
    "step": 1,
    "array": [5, 3, 8, 2, 1],
    "action": "compare",
    "highlight": [0, 1],
    "description": "Compare indices 0 and 1"
  },
  {
    "step": 2,
    "array": [3, 5, 8, 2, 1],
    "action": "swap",
    "highlight": [0, 1],
    "description": "Swap indices 0 and 1"
  },
  {
    "step": 3,
    "array": [3, 5, 8, 2, 1],
    "action": "done",
    "highlight": []
  }
]
```

Fields commonly used by the frontend:

* `step` — integer sequence number
* `array` — current array state (list of numbers)
* `action` — `"compare" | "swap" | "move" | "found" | "initial" | "done"`
* `highlight` — indices to highlight in UI
* `description` — optional human-readable explanation

Adjust names to match your frontend parser.

---

## How to run (C++ backend → produce JSON)

### Linux / macOS

```bash
# compile the C++ generator
g++ backend/algo_generator.cpp -std=c++17 -O2 -o backend/algo_generator

# run with sample input (interactive or file) and redirect JSON output
./backend/algo_generator < input.txt > frontend/public/data/output.json
# or
./backend/algo_generator > frontend/public/data/output.json
```

### Windows (PowerShell / CMD)

```powershell
g++ backend\algo_generator.cpp -std=c++17 -O2 -o backend\algo_generator.exe
.\backend\algo_generator.exe > frontend\public\data\output.json
```

**Note:** Your C++ program should print valid JSON to stdout. The React frontend reads the JSON file (or fetches from an endpoint) and visualizes the steps.

---

## How to run (React frontend)

From the `frontend/` folder:

```bash
cd frontend
npm install
npm start       # development server at http://localhost:3000
# or build for production
npm run build
```

The frontend should fetch `public/data/output.json` by default, or you can provide a file upload / file select feature to load different JSON traces.

---

## Integration tips

* Keep the JSON schema stable between backend and frontend. If you change field names, update the parser in `src/utils` or wherever you load JSON.
* For dynamic runs, implement an API endpoint (Node/PHP/etc.) to run the C++ generator server-side and return JSON, rather than manual redirection.
* Provide sample JSON files in `frontend/public/data/` for demo and tests.
* For large arrays, throttle animation speed or provide "fast-forward" to avoid long renders.

---

## UI Controls (map to frontend behavior)

* **Start** — load JSON and go to first step
* **Play / Pause** — auto-advance steps at selected speed
* **Next** — move forward one step
* **Previous** — move backward one step (if you keep full history)
* **Speed Controller** — sets delay between auto-advance frames
* **Reset** — return to initial array and stop playback

---

## Screenshots / Demo

Add images or GIFs here in your repo once available:

```
![Visualizer Screenshot](/assets/screenshot1.png)
![Play Controls](/assets/screenshot2.png)
```

---

## Contribution

Contributions are welcome! Suggested ways to contribute:

* Add more algorithms (Merge Sort, Quick Sort, Heap Sort, DFS/BFS visualizations)
* Improve animations and accessibility
* Add unit tests for parser and UI components
* Add server-side execution endpoint for C++ generator

Please open an issue or pull request describing changes.

---

## License

Choose a license for your repository. Example:

```
MIT License
```

---

## Example README snippet you can paste directly

Below is a compact README blurb you can paste into your GitHub repo:

```markdown
# Algorithm Visualizer

Interactive Algorithm Visualizer built with React.js and a C++ backend that outputs JSON traces.

## Tech
- Frontend: React.js
- Backend: C++ (generates step-by-step JSON)
- Visualization controls: Start, Next, Play/Pause, Speed, Reset

## Run
1. Compile the C++ generator:
   `g++ backend/algo_generator.cpp -o backend/algo_generator`
2. Produce JSON:
   `./backend/algo_generator > frontend/public/data/output.json`
3. Start frontend:
   `cd frontend && npm install && npm start`
```

---

