export const sortingMeta={
 bubble:{name:"Bubble Sort",pseudo:["for i = 0 to n - 1","  for j = 0 to n - i - 2","    if a[j] > a[j + 1]","      swap(a[j], a[j + 1])","mark remaining range sorted"],best:"O(n)",average:"O(n²)",worst:"O(n²)",space:"O(1)",stable:"Stable",inPlace:"In-place"},
 selection:{name:"Selection Sort",pseudo:["for i = 0 to n - 1","  minIndex = i","  for j = i + 1 to n - 1","    if a[j] < a[minIndex]","      minIndex = j","  swap(a[i], a[minIndex])","mark position i sorted"],best:"O(n²)",average:"O(n²)",worst:"O(n²)",space:"O(1)",stable:"Unstable",inPlace:"In-place"},
 insertion:{name:"Insertion Sort",pseudo:["for i = 1 to n - 1","  key = a[i]","  j = i - 1","  while j >= 0 and a[j] > key","    a[j + 1] = a[j]","    j = j - 1","  a[j + 1] = key","mark prefix sorted"],best:"O(n)",average:"O(n²)",worst:"O(n²)",space:"O(1)",stable:"Stable",inPlace:"In-place"},
 merge:{name:"Merge Sort",pseudo:["mergeSort(a, left, right)","  if left >= right return","  mid = (left + right) / 2","  mergeSort(left, mid)","  mergeSort(mid + 1, right)","  merge sorted halves into a","  mark merged range sorted"],best:"O(n log n)",average:"O(n log n)",worst:"O(n log n)",space:"O(n)",stable:"Stable",inPlace:"Not in-place"},
 quick:{name:"Quick Sort",pseudo:["quickSort(a, low, high)","  if low >= high return","  pivot = a[high]","  partition low to high","  swap pivot into partition position","  quickSort(low, pivot - 1)","  quickSort(pivot + 1, high)","mark partition index sorted"]
 ,best:"O(n log n)",average:"O(n log n)",worst:"O(n²)",space:"O(log n)",stable:"Unstable",inPlace:"In-place"}
};

function makeStep(array,{comp=0,writes=0,colors={},line=0,explanation=""}={}) {
  return {array:[...array],colors:{...colors},comparisons:comp,writes,line,explanation};
}

export function generateSortingSteps(input,type){
  if(type==="bubble")return bubble(input);
  if(type==="selection")return selection(input);
  if(type==="insertion")return insertion(input);
  if(type==="merge")return mergeSort(input);
  return quickSort(input);
}

function bubble(input){
  const a=[...input],n=a.length,steps=[];let comps=0,writes=0;
  steps.push(makeStep(a,{comp:comps,writes,line:0,explanation:"Starting Bubble Sort."}));
  for(let i=0;i<n;i++){
    let changed=false;
    for(let j=0;j<n-i-1;j++){
      comps++;steps.push(makeStep(a,{comp:comps,writes,colors:{[j]: "compare",[j+1]: "compare"},line:2,explanation:`Comparing ${a[j]} and ${a[j+1]}.`}));
      if(a[j]>a[j+1]){
        [a[j],a[j+1]]=[a[j+1],a[j]];writes++;changed=true;
        steps.push(makeStep(a,{comp:comps,writes,colors:{[j]: "swap",[j+1]: "swap"},line:3,explanation:`Swapping ${a[j]} and ${a[j+1]}.`}));
      }
    }
    const sorted={};for(let k=n-i-1;k<n;k++)sorted[k]="sorted";
    steps.push(makeStep(a,{comp:comps,writes,colors:sorted,line:4,explanation:`Pass ${i+1} complete; the largest remaining value is settled.`}));
    if(!changed)break;
  }
  steps.push(makeStep(a,{comp:comps,writes,colors:Object.fromEntries(a.map((_,i)=>[i,"sorted"])),line:4,explanation:"Array sorted."}));
  return steps;
}
function selection(input){
  const a=[...input],n=a.length,steps=[];let comps=0,writes=0;
  const sorted=[];
  for(let i=0;i<n-1;i++){
    let min=i;steps.push(makeStep(a,{comp:comps,writes,colors:{[i]: "pivot",...Object.fromEntries(sorted.map(k=>[k,"sorted"]))},line:1,explanation:`Selecting minimum starting at index ${i}.`}));
    for(let j=i+1;j<n;j++){comps++;steps.push(makeStep(a,{comp:comps,writes,colors:{[min]: "pivot",[j]: "compare",...Object.fromEntries(sorted.map(k=>[k,"sorted"]))},line:3,explanation:`Comparing ${a[j]} with current minimum ${a[min]}.`}));
      if(a[j]<a[min]){min=j;steps.push(makeStep(a,{comp:comps,writes,colors:{[min]: "pivot",...Object.fromEntries(sorted.map(k=>[k,"sorted"]))},line:4,explanation:`New minimum selected: ${a[min]}.`}));
      }
    }
    if(min!==i){[a[i],a[min]]=[a[min],a[i]];writes++;steps.push(makeStep(a,{comp:comps,writes,colors:{[i]: "swap",[min]: "swap",...Object.fromEntries(sorted.map(k=>[k,"sorted"]))},line:5,explanation:`Moving minimum ${a[i]} to position ${i}.`}));
    }
    sorted.push(i);steps.push(makeStep(a,{comp:comps,writes,colors:Object.fromEntries(sorted.map(k=>[k,"sorted"])),line:6,explanation:`Position ${i} is sorted.`}));
  }
  sorted.push(n-1);steps.push(makeStep(a,{comp:comps,writes,colors:Object.fromEntries(sorted.map(k=>[k,"sorted"])),line:6,explanation:"Array sorted."}));
  return steps;
}
function insertion(input){
  const a=[...input],n=a.length,steps=[];let comps=0,writes=0;
  steps.push(makeStep(a,{comp:0,writes,line:0,explanation:"Starting Insertion Sort."}));
  for(let i=1;i<n;i++){
    const key=a[i], keyIndex=i;let j=i-1;
    steps.push(makeStep(a,{comp:comps,writes,colors:{[i]: "pivot"},line:1,explanation:`Selecting ${key} for insertion.`}));
    while(j>=0){comps++;steps.push(makeStep(a,{comp:comps,writes,colors:{[j]: "compare",[keyIndex]: "pivot"},line:3,explanation:`Comparing ${a[j]} with key ${key}.`}));
      if(a[j]<=key)break;
      a[j+1]=a[j];writes++;steps.push(makeStep(a,{comp:comps,writes,colors:{[j]: "swap",[j+1]: "swap"},line:4,explanation:`Shifting ${a[j]} one position right.`}));
      j--;
    }
    a[j+1]=key;writes++;
    const sorted={};for(let k=0;k<=i;k++)sorted[k]="sorted";
    steps.push(makeStep(a,{comp:comps,writes,colors:sorted,line:6,explanation:`Inserted ${key} at position ${j+1}; sorted prefix expanded.`}));
  }
  steps.push(makeStep(a,{comp:comps,writes,colors:Object.fromEntries(a.map((_,i)=>[i,"sorted"])),line:7,explanation:"Array sorted."}));
  return steps;
}
function mergeSort(input){
  const a=[...input],aux=[...a],steps=[];let comps=0,writes=0;
  function merge(left,mid,right){
    let i=left,j=mid+1,k=left;
    for(let p=left;p<=right;p++)aux[p]=a[p];
    steps.push(makeStep(a,{comp:comps,writes,colors:Object.fromEntries(Array.from({length:right-left+1},(_,x)=>[left+x,"pivot"])),line:5,explanation:`Merging ranges ${left}–${mid} and ${mid+1}–${right}.`}));
    while(i<=mid&&j<=right){
      comps++;steps.push(makeStep(a,{comp:comps,writes,colors:{[i]: "compare",[j]: "compare"},line:5,explanation:`Comparing ${aux[i]} and ${aux[j]}.`}));
      if(aux[i]<=aux[j]){a[k]=aux[i];i++;}else{a[k]=aux[j];j++;}
      writes++;steps.push(makeStep(a,{comp:comps,writes,colors:{[k]: "swap"},line:5,explanation:`Writing ${a[k]} into index ${k}.`}));
      k++;
    }
    while(i<=mid){a[k]=aux[i];i++;k++;writes++;steps.push(makeStep(a,{comp:comps,writes,colors:{[k-1]: "swap"},line:5,explanation:`Writing remaining left value ${a[k-1]}.`}));}
    while(j<=right){a[k]=aux[j];j++;k++;writes++;steps.push(makeStep(a,{comp:comps,writes,colors:{[k-1]: "swap"},line:5,explanation:`Writing remaining right value ${a[k-1]}.`}));}
  }
  function divide(left,right){
    if(left>=right)return;
    const mid=Math.floor((left+right)/2);
    steps.push(makeStep(a,{comp:comps,writes,colors:Object.fromEntries(Array.from({length:right-left+1},(_,x)=>[left+x,"pivot"])),line:2,explanation:`Dividing range ${left}–${right} at index ${mid}.`}));
    divide(left,mid);divide(mid+1,right);merge(left,mid,right);
  }
  divide(0,a.length-1);
  steps.push(makeStep(a,{comp:comps,writes,colors:Object.fromEntries(a.map((_,i)=>[i,"sorted"])),line:6,explanation:"Merge Sort complete."}));
  return steps;
}
function quickSort(input){
  const a=[...input],steps=[];let comps=0,writes=0;const sorted=new Set();
  function partition(low,high){
    const pivot=a[high];let i=low;
    steps.push(makeStep(a,{comp:comps,writes,colors:{[high]: "pivot"},line:2,explanation:`Selected pivot ${pivot} at index ${high}.`}));
    for(let j=low;j<high;j++){comps++;steps.push(makeStep(a,{comp:comps,writes,colors:{[j]: "compare",[high]: "pivot"},line:3,explanation:`Comparing ${a[j]} with pivot ${pivot}.`}));
      if(a[j]<pivot){if(i!==j){[a[i],a[j]]=[a[j],a[i]];writes++;steps.push(makeStep(a,{comp:comps,writes,colors:{[i]: "swap",[j]: "swap",[high]: "pivot"},line:4,explanation:`Moving ${a[i]} to the lower partition.`}));}i++;}
    }
    if(i!==high){[a[i],a[high]]=[a[high],a[i]];writes++;steps.push(makeStep(a,{comp:comps,writes,colors:{[i]: "swap",[high]: "swap"},line:4,explanation:`Placed pivot ${pivot} at index ${i}.`}));
    }
    sorted.add(i);steps.push(makeStep(a,{comp:comps,writes,colors:Object.fromEntries([...sorted].map(k=>[k,"sorted"])),line:7,explanation:`Pivot ${pivot} is now at its final position ${i}.`}));
    return i;
  }
  function divide(low,high){if(low>high)return;if(low===high){sorted.add(low);return;}const p=partition(low,high);divide(low,p-1);divide(p+1,high);}
  divide(0,a.length-1);
  steps.push(makeStep(a,{comp:comps,writes,colors:Object.fromEntries(a.map((_,i)=>[i,"sorted"])),line:7,explanation:"Array sorted."}));
  return steps;
}
