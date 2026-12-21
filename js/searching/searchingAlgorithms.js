export const pseudo={
 linear:["for i = 0 to n - 1","  compare a[i] with target","  if equal return i","continue to next element","target not found"],
 binary:["low = 0, high = n - 1","while low <= high","  mid = (low + high) / 2","  if a[mid] == target return mid","  if a[mid] < target low = mid + 1","  else high = mid - 1","target not found"]
};

export function searchSteps(input,target,type){
  if(type==="binary")return binarySteps([...input].sort((a,b)=>a-b),target);
  return linearSteps(input,target);
}
function linearSteps(input,target){
  const steps=[];let comparisons=0;
  steps.push({array:[...input],states:{},comparisons:0,found:null,line:0,explanation:"Starting Linear Search from the first element."});
  for(let i=0;i<input.length;i++){
    comparisons++;const states={};states[i]="current";
    steps.push({array:[...input],states,comparisons,found:null,line:1,explanation:`Comparing index ${i} (${input[i]}) with target ${target}.`});
    if(input[i]===target){const foundStates={};foundStates[i]="found";steps.push({array:[...input],states:foundStates,comparisons,found:i,line:2,explanation:`Target ${target} found at index ${i}.`});return steps;}
  }
  steps.push({array:[...input],states:Object.fromEntries(input.map((_,i)=>[i,"eliminated"])),comparisons,found:-1,line:4,explanation:`Target ${target} was not found.`});
  return steps;
}
function binarySteps(input,target){
  const steps=[];let low=0,high=input.length-1,comparisons=0;
  steps.push({array:[...input],states:{},comparisons:0,found:null,line:0,explanation:"Binary Search starts with the full sorted array."});
  while(low<=high){
    const mid=Math.floor((low+high)/2);comparisons++;
    const states={};for(let i=0;i<input.length;i++)states[i]=i<low||i>high?"eliminated":"";
    states[mid]="mid";
    steps.push({array:[...input],states,comparisons,found:null,line:2,explanation:`Search range [${low}, ${high}]; middle index is ${mid}.`});
    if(input[mid]===target){const foundStates={...states};foundStates[mid]="found";steps.push({array:[...input],states:foundStates,comparisons,found:mid,line:3,explanation:`Target ${target} found at index ${mid}.`});return steps;}
    if(input[mid]<target){low=mid+1;const next={};for(let i=0;i<=mid;i++)next[i]="eliminated";steps.push({array:[...input],states:next,comparisons,found:null,line:4,explanation:`${input[mid]} is smaller than ${target}; eliminating left side.`});}
    else{high=mid-1;const next={};for(let i=mid;i<input.length;i++)next[i]="eliminated";steps.push({array:[...input],states:next,comparisons,found:null,line:5,explanation:`${input[mid]} is larger than ${target}; eliminating right side.`});}
  }
  steps.push({array:[...input],states:Object.fromEntries(input.map((_,i)=>[i,"eliminated"])),comparisons,found:-1,line:6,explanation:`Target ${target} was not found.`});
  return steps;
}
