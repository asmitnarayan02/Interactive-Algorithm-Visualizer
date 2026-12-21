import "../main.js";
import {randomArray,parseArray,toast,escapeHtml} from "../utils.js";
import {AnimationController} from "../animationController.js";
import {pseudo,searchSteps} from "./searchingAlgorithms.js";

const el=id=>document.getElementById(id);let original=[],steps=[];
function renderCells(array,states={}){el("cells").innerHTML=array.map((v,i)=>`<div class="search-cell ${states[i]||""}">${v}</div>`).join("");}
function renderPseudocode(type,line=-1){el("pseudocode").innerHTML=pseudo[type].map((lineText,i)=>`<span class="pseudo-line ${i===line?"active":""}">${escapeHtml(lineText)}</span>`).join("");}
function renderDetails(type){const binary=type==="binary";el("complexity").innerHTML=[["Time best",binary?"O(1)":"O(1)"],["Time average",binary?"O(log n)":"O(n)"],["Time worst",binary?"O(log n)":"O(n)"],["Auxiliary space",binary?"O(1)":"O(1)"],["Array requirement",binary?"Sorted":"Any"]].map(([k,v])=>`<div><span>${k}</span><strong>${v}</strong></div>`).join("");}
const controller=new AnimationController({getDelay:()=>[1100,800,500,260,120][Number(el("speed").value)-1],onStep:(step,index)=>{
 if(!step){renderCells(original,{});el("currentStep").textContent="0";return;}
 renderCells(step.array,step.states);el("comparisons").textContent=step.comparisons;el("found").textContent=step.found===null?"—":step.found<0?"Not found":step.found;el("currentStep").textContent=index+1;el("explanation").textContent=step.explanation;renderPseudocode(el("algorithm").value,step.line);
},onComplete:()=>{el("status").textContent="Complete";}});
function prepare(){controller.stop(true);const target=Number(el("target").value);if(!Number.isFinite(target))throw new Error("Enter a target value.");steps=searchSteps(original,target,el("algorithm").value);controller.setSteps(steps);renderPseudocode(el("algorithm").value,-1);el("status").textContent="Ready";}
el("random").addEventListener("click",()=>{original=randomArray(12,1,99);controller.reset();renderCells(original,{});el("comparisons").textContent="0";el("found").textContent="—";el("currentStep").textContent="0";toast("Random array generated.","success");});
el("applyCustom").addEventListener("click",()=>{try{original=parseArray(el("custom").value,1,30,1,999);controller.reset();renderCells(original,{});el("comparisons").textContent="0";el("found").textContent="—";el("currentStep").textContent="0";toast("Custom array applied.","success");}catch(error){toast(error.message,"error");}});
el("algorithm").addEventListener("change",()=>{controller.reset();renderDetails(el("algorithm").value);renderPseudocode(el("algorithm").value,-1);if(el("algorithm").value==="binary"&&original.length)renderCells([...original].sort((a,b)=>a-b),{});});
el("target").addEventListener("input",()=>el("targetStat").textContent=el("target").value||"—");
el("start").addEventListener("click",()=>{if(!original.length){toast("Generate or enter an array first.","error");return;}try{prepare();el("status").textContent="Running";controller.play();}catch(error){toast(error.message,"error");}});
el("pause").addEventListener("click",()=>{controller.pause();el("status").textContent="Paused";});
el("next").addEventListener("click",()=>{if(!steps.length)prepare();controller.pause();controller.next();el("status").textContent="Paused";});
el("previous").addEventListener("click",()=>{if(!steps.length)prepare();controller.pause();controller.previous();el("status").textContent="Paused";});
el("reset").addEventListener("click",()=>{controller.reset();el("status").textContent="Ready";el("comparisons").textContent="0";el("found").textContent="—";el("currentStep").textContent="0";renderCells(original,{});});
original=randomArray(12,1,99);renderCells(original,{});renderPseudocode("linear");renderDetails("linear");
