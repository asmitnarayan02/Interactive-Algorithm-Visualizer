import assert from "node:assert/strict";
import {generateSortingSteps} from "../js/sorting/sortingAlgorithms.js";
import {searchSteps} from "../js/searching/searchingAlgorithms.js";
import {generatePathSteps} from "../js/pathfinding/pathfindingAlgorithms.js";

const cases=[[3,2,1],[1,2,3],[2,2,1,1],[42],[]];
for(const type of ["bubble","selection","insertion","merge","quick"]){
  for(const input of cases){
    if(!input.length)continue;
    const steps=generateSortingSteps(input,type);
    const output=steps.at(-1).array;
    assert.deepEqual(output,[...output].sort((a,b)=>a-b),`${type} failed ${input}`);
  }
}

for(const input of [[1,3,5,7,9],[5],[2,2,2],[9,1,4,4]]){
  const target=input.includes(9)?9:4;
  const linear=searchSteps(input,target,"linear");
  const binary=searchSteps(input,target,"binary");
  assert.ok(linear.at(-1).found===-1||typeof linear.at(-1).found==="number");
  assert.ok(binary.at(-1).found===-1||typeof binary.at(-1).found==="number");
}
assert.equal(searchSteps([1,3,5,7,9],7,"binary").at(-1).found,3);
assert.equal(searchSteps([1,3,5,7,9],2,"binary").at(-1).found,-1);

const walls=new Set(["1-1","1-2"]);
const exists=generatePathSteps(3,4,{r:0,c:0},{r:2,c:3},walls,"bfs");
assert.ok(exists.at(-1).pathLength>0);
const blocked=new Set(["0-1","1-0"]);
const noPath=generatePathSteps(3,3,{r:0,c:0},{r:2,c:2},blocked,"dijkstra");
assert.equal(noPath.at(-1).pathLength,-1);
console.log("AlgoVision algorithm tests passed.");
