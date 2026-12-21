export function generatePathSteps(rows,cols,start,destination,walls,type){
  const startKey=`${start.r}-${start.c}`,endKey=`${destination.r}-${destination.c}`;
  const queue=[start];const stack=[start];
  const frontier=type==="dfs"?stack:queue;
  const visited=new Set([startKey]);const parent=new Map();const distances=new Map([[startKey,0]]);const steps=[];let count=0;
  steps.push({kind:"select",r:start.r,c:start.c,visited:0,explanation:"Starting at the source node."});
  while(frontier.length){
    let node;
    if(type==="dfs"){node=frontier.pop();}
    else if(type==="dijkstra"){
      let bestIndex=0;
      for(let i=1;i<frontier.length;i++){
        if((distances.get(`${frontier[i].r}-${frontier[i].c}`)??Infinity)<(distances.get(`${frontier[bestIndex].r}-${frontier[bestIndex].c}`)??Infinity))bestIndex=i;
      }
      node=frontier.splice(bestIndex,1)[0];
    }else{node=frontier.shift();}
    count++;
    steps.push({kind:"visit",r:node.r,c:node.c,visited:count,explanation:`Visiting node (${node.r}, ${node.c}).`});
    if(`${node.r}-${node.c}`===endKey)break;
    for(const [dr,dc] of [[-1,0],[0,1],[1,0],[0,-1]]){
      const r=node.r+dr,c=node.c+dc,key=`${r}-${c}`;
      if(r<0||r>=rows||c<0||c>=cols||walls.has(key)||visited.has(key))continue;
      visited.add(key);parent.set(key,`${node.r}-${node.c}`);
      if(type==="dijkstra")distances.set(key,(distances.get(`${node.r}-${node.c}`)??0)+1);
      if(type==="dfs"){frontier.push({r,c});}else{frontier.push({r,c});}
      steps.push({kind:"frontier",r,c,visited:count,explanation:`Adding node (${r}, ${c}) to the frontier.`});
    }
  }
  if(!visited.has(endKey)){steps.push({kind:"complete",visited:count,pathLength:-1,explanation:"No path exists between the start and destination."});return steps;}
  const path=[];let key=endKey;
  while(key){path.unshift(key);if(key===startKey)break;key=parent.get(key);}
  for(const item of path){const [r,c]=item.split("-").map(Number);steps.push({kind:"path",r,c,visited:count,pathLength:path.length,explanation:`Reconstructing final path through (${r}, ${c}).`});}
  steps.push({kind:"complete",visited:count,pathLength:path.length,explanation:"Destination reached. Final path reconstructed."});
  return steps;
}
