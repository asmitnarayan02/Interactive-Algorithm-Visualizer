import {randomArray,parseArray,toast,escapeHtml} from "../utils.js";
import {initTheme} from "../theme.js";
import {AnimationController} from "../animationController.js";
import {sortingMeta,generateSortingSteps} from "./sortingAlgorithms.js";
import "../main.js";

let original=[],steps=[],started=false;
const el=id=>document.getElementById(id);

function renderBars(array,colors={}) {
  const max=Math.max(...array,1);
  el("bars").innerHTML=array.map((value,i)=>`<div class="bar ${colors[i]||""}" style="height:${Math.max(6,value/max*100)}%" title="${value}"><span>${value}</span></div>`).join("");
}
function renderPseudocode(type,line=-1){
  el("pseudocode").innerHTML=sortingMeta[type].pseudo.map((s,i)=>`<span class="pseudo-line ${i===line?"active":""}">${escapeHtml(s)}</span>`).join("");
}
function renderComplexity(type){
  const m=sortingMeta[type];
  el("complexity").innerHTML=[["Best case",m.best],["Average case",m.average],["Worst case",m.worst],["Auxiliary space",m.space],["Stability",m.stable],["Memory method",m.inPlace]].map(([k,v])=>`<div><span>${k}</span><strong>${v}</strong></div>`).join("");
  el("writeLabel").textContent=type==="merge"?"Writes":"Swaps";
}
function renderInitial(){
  renderBars(original,{});
  el("comparisons").textContent="0";el("writes").textContent="0";el("currentStep").textContent="0";el("totalSteps").textContent="0";
  el("explanation").textContent="Generate an array and select Start to begin.";
  el("status").textContent="Ready";
}

const controller=new AnimationController({
  getDelay:()=>[1100,800,500,260,120][Number(el("speed").value)-1],
  onStep:(step,index)=>{
    if(!step){renderBars(original,{});el("currentStep").textContent="0";return;}
    renderBars(step.array,step.colors);
    el("comparisons").textContent=step.comparisons;el("writes").textContent=step.writes;
    el("currentStep").textContent=String(index+1);el("explanation").textContent=step.explanation;
    renderPseudocode(el("algorithm").value,step.line);
  },
  onComplete:()=>{started=false;el("status").textContent="Complete";setControls(false);}
});

function setControls(playing){
  el("start").disabled=playing;el("algorithm").disabled=playing;el("random").disabled=playing;el("applyCustom").disabled=playing;el("size").disabled=playing;
  el("status").textContent=playing?"Running":el("status").textContent;
}
function prepare(){
  controller.stop(true);started=true;steps=generateSortingSteps(original,el("algorithm").value);controller.setSteps(steps);
  el("totalSteps").textContent=steps.length;el("status").textContent="Ready";
  renderPseudocode(el("algorithm").value,-1);
}

el("random").addEventListener("click",()=>{const size=Number(el("size").value);original=randomArray(size,5,99);controller.reset();renderInitial();renderBars(original,{});el("status").textContent="Ready";toast("Random array generated.","success");});
el("size").addEventListener("input",()=>el("sizeValue").textContent=el("size").value);
el("speed").addEventListener("input",()=>el("speedValue").textContent=["","Slow","","Medium","Fast","Very Fast"][Number(el("speed").value)]);
el("applyCustom").addEventListener("click",()=>{try{original=parseArray(el("custom").value,1,40,1,999);controller.reset();renderInitial();renderBars(original,{});toast("Custom array applied.","success");}catch(error){toast(error.message,"error");}});
el("algorithm").addEventListener("change",()=>{controller.reset();prepare();renderComplexity(el("algorithm").value);el("status").textContent="Ready";});
el("start").addEventListener("click",()=>{if(!original.length){toast("Generate or enter an array first.","error");return;}prepare();setControls(true);controller.play();});
el("pause").addEventListener("click",()=>{if(controller.playing){controller.pause();el("status").textContent="Paused";}});
el("next").addEventListener("click",()=>{if(!steps.length)prepare();controller.pause();el("status").textContent="Paused";controller.next();});
el("previous").addEventListener("click",()=>{if(!steps.length)prepare();controller.pause();el("status").textContent="Paused";controller.previous();});
el("reset").addEventListener("click",()=>{controller.reset();setControls(false);renderInitial();if(original.length)renderBars(original,{});});
document.querySelector("#navbar");

original=randomArray(20,5,99);renderInitial();renderBars(original,{});renderPseudocode("bubble");renderComplexity("bubble");
