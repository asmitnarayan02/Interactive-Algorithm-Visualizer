import "../main.js";
import {randomArray,toast} from "../utils.js";
import {generateSortingSteps,sortingMeta} from "../sorting/sortingAlgorithms.js";

const el=id=>document.getElementById(id);let shared=randomArray(16,5,99),timerA=null,timerB=null,running=false;
function render(container,array,colors={}){const max=Math.max(...array,1);el(container).innerHTML=array.map((v,i)=>`<div class="compare-bar ${colors[i]||""}" style="height:${v/max*100}%"></div>`).join("");}
function resetViews(){render("barsA",shared,{});render("barsB",shared,{});["compA","writesA","compB","writesB","stepsA","stepsB"].forEach(id=>el(id).textContent="0");el("status").textContent="Ready";}
el("generate").addEventListener("click",()=>{clearTimers();shared=randomArray(16,5,99);resetViews();toast("Shared input generated.","success");});
el("reset").addEventListener("click",()=>{clearTimers();resetViews();});
function clearTimers(){clearTimeout(timerA);clearTimeout(timerB);running=false;}
el("algorithmA").addEventListener("change",()=>el("titleA").textContent=sortingMeta[el("algorithmA").value].name);
el("algorithmB").addEventListener("change",()=>el("titleB").textContent=sortingMeta[el("algorithmB").value].name);
el("start").addEventListener("click",()=>{clearTimers();const stepsA=generateSortingSteps(shared,el("algorithmA").value),stepsB=generateSortingSteps(shared,el("algorithmB").value);el("stepsA").textContent=stepsA.length;el("stepsB").textContent=stepsB.length;el("writesLabelA").innerHTML=`${el("algorithmA").value==="merge"?"Writes":"Swaps"}<strong id="writesA">0</strong>`;el("writesLabelB").innerHTML=`${el("algorithmB").value==="merge"?"Writes":"Swaps"}<strong id="writesB">0</strong>`;let i=0,j=0;running=true;el("status").textContent="Running";
 const tick=()=>{
  if(i<stepsA.length){const s=stepsA[i++];render("barsA",s.array,s.colors);el("compA").textContent=s.comparisons;const w=document.getElementById("writesA");if(w)w.textContent=s.writes;}
  if(j<stepsB.length){const s=stepsB[j++];render("barsB",s.array,s.colors);el("compB").textContent=s.comparisons;const w=document.getElementById("writesB");if(w)w.textContent=s.writes;}
  if(i<stepsA.length||j<stepsB.length){timerA=setTimeout(tick,220);}else{running=false;el("status").textContent="Complete";}
 };tick();
});
resetViews();
