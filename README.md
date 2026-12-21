# AlgoVision

AlgoVision is an interactive, responsive web application for learning sorting, searching, and pathfinding algorithms through animation and step-by-step explanations.

## Problem statement

Algorithm behavior can be difficult to understand from source code alone. AlgoVision exposes intermediate states, pseudocode, counters, and complexity information in a browser-based interface.

## Objectives

- Visualize sorting, searching, and pathfinding operations.
- Support direct playback, pause, step forward, step backward, reset, and speed control.
- Separate algorithm computation from DOM rendering.
- Provide accurate complexity and algorithm guarantees.
- Offer accessible, responsive light and dark interfaces.

## Features

- Bubble, Selection, Insertion, Merge, and Quick Sort.
- Linear and Binary Search.
- BFS, DFS, and Dijkstra grid pathfinding.
- Custom inputs and random data.
- Side-by-side sorting comparison.
- Algorithm learning cards and filtering.
- Persistent theme preference.

## Technology

- HTML5
- CSS3
- Vanilla JavaScript ES6 modules
- Browser DOM APIs
- LocalStorage

No frontend framework, backend, database server, or build system is required.

## Architecture

Algorithm modules generate ordered visualization step objects. Visualizer modules pass those steps to a shared `AnimationController`, which controls playback and reversible navigation without tying algorithm logic to DOM updates.

## Folder structure

```text
AlgoVision/
  index.html
  sorting.html
  searching.html
  pathfinding.html
  comparison.html
  learn.html
  about.html
  css/
  js/
    sorting/
    searching/
    pathfinding/
    comparison/
  tests/
```

## Installation and running

Python 3:

```powershell
cd "C:\Users\Admin\Desktop\Projects\Interactive Algorithm Visualizer"
python -m http.server 3000
```

Open `http://localhost:3000`.

With Node.js, `npx serve -l 3000` can be used instead.

## Using the visualizers

1. Choose an algorithm.
2. Generate random input or apply validated custom input.
3. Start playback.
4. Use pause, resume, previous, next, reset, and speed controls.
5. Follow statistics and highlighted pseudocode.

Binary Search automatically sorts its input before searching. BFS and Dijkstra find shortest paths in the current uniform-cost grid; DFS does not guarantee shortest-path output.

## Complexity

| Algorithm | Best | Average | Worst | Auxiliary space |
|---|---|---|---|---|
| Bubble Sort | O(n) | O(n²) | O(n²) | O(1) |
| Selection Sort | O(n²) | O(n²) | O(n²) | O(1) |
| Insertion Sort | O(n) | O(n²) | O(n²) | O(1) |
| Merge Sort | O(n log n) | O(n log n) | O(n log n) | O(n) |
| Quick Sort | O(n log n) | O(n log n) | O(n²) | O(log n) |

## Testing

Node.js tests verify sorting correctness, search outcomes, and pathfinding reachability:

```powershell
npm test
```

## Limitations

- Pathfinding grid display uses uniform movement cost.
- Browser execution timing is not a reliable benchmark for tiny arrays.
- Mobile grid interaction depends on pointer support.

## Future improvements

- Weighted pathfinding edges.
- Additional sorting and graph algorithms.
- Saved user sessions and progress.
- Automated browser interaction tests.
