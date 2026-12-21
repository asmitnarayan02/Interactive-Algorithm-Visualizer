import "../main.js";
import {toast} from "../utils.js";
import {generatePathSteps} from "./pathfindingAlgorithms.js";

const ROWS=14,COLS=24,el=id=>document.getElementById(id);
let walls=new Set(),start={r:7,c:3},destination={r:7,c:20},tool="wall",steps=[],stepIndex=-1,timer=null,running=false,dragging=false;
function key(r,c){return `${r}-${c}`;}
function buildGrid(){
 el("grid").innerHTML="";
 for(let r=0;r<ROWS;r++)for(let c=0;c<COLS;c++){const cell=document.createElement("div");cell.className="cell";cell.dataset.r=r;cell.dataset.c=c;cell.title=`${r}, ${c}`;el("grid").append(cell);}
 renderGrid();
}
function renderGrid(){
 el("grid").querySelectorAll(".cell").forEach(cell=>{const r=+cell.dataset.r,c=+cell.dataset.c,k=key(r,c);cell.className="cell";if(walls.has(k))cell.classList.add("wall");if(r===start.r&&c===start.c)cell.classList.add("start");if(r===destination.r&&c===destination.c)cell.classList.add("destination");});
}
function applyTool(cell){
 if(running)return;
 const r=+cell.dataset.r,c=+cell.dataset.c,k=key(r,c);
 if(r===start.r&&c===start.c||r===destination.r&&c===destination.c)return;
 if(tool==="wall"){walls.add(k);}
 if(tool==="erase"){walls.delete(k);}
 if(tool==="start"){walls.delete(k);start={r,c};}
 if(tool==="destination"){walls.delete(k);destination={r,c};}
 renderGrid();
}
el("grid").addEventListener("pointerdown",event=>{const cell=event.target.closest(".cell");if(!cell)return;dragging=true;applyTool(cell);cell.setPointerCapture?.(event.pointerId);});
el("grid").addEventListener("pointermove",event=>{if(!dragging||tool==="start"||tool==="destination")return;const cell=document.elementFromPoint(event.clientX,event.clientY)?.closest(".cell");if(cell)applyTool(cell);});
window.addEventListener("pointerup",()=>dragging=false);
document.querySelectorAll(".tool").forEach(button=>button.addEventListener("click",()=>{document.querySelectorAll(".tool").forEach(b=>b.classList.remove("active"));button.classList.add("active");tool=button.dataset.tool;}));
el("maze").addEventListener("click",()=>{if(running)return;walls.clear();for(let r=0;r<ROWS;r++)for(let c=0;c<COLS;c++){if(Math.random()<.28&&!(r===start.r&&c===start.c)&&!(r===destination.r&&c===destination.c)&&Math.random()>.1)walls.add(key(r,c));}renderGrid();toast("Random maze generated.","success");});
el("clearWalls").addEventListener("click",()=>{if(running)return;walls.clear();renderGrid();clearPlay();});
function clearPlay(){clearTimeout(timer);timer=null;running=false;stepIndex=-1;steps=[];el("status").textContent="Ready";el("execution").textContent="Ready";el("visited").textContent="0";el("pathLength").textContent="—";el("currentStep").textContent="0";renderGrid();}
el("reset").addEventListener("click",()=>clearPlay());
el("pause").addEventListener("click",()=>{if(running){clearTimeout(timer);timer=null;running=false;el("status").textContent="Paused";el("execution").textContent="Paused";}});
el("start").addEventListener("click",()=>{if(running)return;clearTimeout(timer);renderGrid();steps=generatePathSteps(ROWS,COLS,start,destination,walls,el("algorithm").value);stepIndex=-1;running=true;el("status").textContent="Running";el("execution").textContent="Running";play();});
function play(){if(!running)return;timer=setTimeout(()=>{stepIndex++;if(stepIndex>=steps.length){running=false;el("status").textContent="Complete";el("execution").textContent="Complete";return;}applyStep(steps[stepIndex]);if(stepIndex<steps.length-1)play();else{running=false;el("status").textContent="Complete";el("execution").textContent="Complete";}},Number(el("speed").value));}
function applyStep(step){const cell=el("grid").querySelector(`[data-r="${step.r}"][data-c="${step.c}"]`);if(cell&&step.kind==="visit")cell.classList.add("visited");if(cell&&step.kind==="frontier")cell.classList.add("frontier");if(cell&&step.kind==="path")cell.classList.add("path");el("visited").textContent=step.visited||el("visited").textContent;el("pathLength").textContent=step.pathLength>=0?step.pathLength:(step.pathLength===-1?"No path":"—");el("currentStep").textContent=stepIndex+1;if(step.kind==="complete")el("execution").textContent="Complete";}
el("algorithm").addEventListener("change",()=>{const v=el("algorithm").value;el("algoTitle").textContent=v==="bfs"?"Breadth-First Search":v==="dfs"?"Depth-First Search":"Dijkstra's Algorithm";el("algoDescription").textContent=v==="bfs"?"BFS explores neighbors level by level and guarantees a shortest path in an unweighted grid.":v==="dfs"?"DFS explores deep branches before backtracking; it does not guarantee the shortest path.":"Dijkstra guarantees a shortest path for nonnegative edge weights; uniform grid movement costs are used here.";});
buildGrid();
