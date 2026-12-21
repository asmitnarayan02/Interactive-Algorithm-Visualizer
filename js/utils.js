export function randomArray(size=20,min=5,max=99) {
  return Array.from({length:size},()=>Math.floor(Math.random()*(max-min+1))+min);
}

export function parseArray(value,minSize=1,maxSize=40,min=1,max=999) {
  const text=value.trim();
  if(!text) throw new Error("Enter at least one number.");
  if(!/^[-+]?\d+(?:\s*[, ]\s*[-+]?\d+)*$/.test(text)) throw new Error("Use numbers separated by commas or spaces.");
  const parts=text.split(/[\s,]+/).filter(Boolean).map(Number);
  if(parts.length<minSize || parts.length>maxSize) throw new Error(`Enter between ${minSize} and ${maxSize} values.`);
  if(parts.some(n=>!Number.isFinite(n)||n<min||n>max)) throw new Error(`Values must be between ${min} and ${max}.`);
  return parts;
}

export function escapeHtml(value) {
  return String(value).replace(/[&<>"']/g,char=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#039;"})[char]);
}

export function toast(message,type="") {
  let stack=document.querySelector(".toast-stack");
  if(!stack){ stack=document.createElement("div"); stack.className="toast-stack"; document.body.append(stack); }
  const item=document.createElement("div");
  item.className=`toast ${type}`; item.textContent=message;
  stack.append(item);
  setTimeout(()=>item.remove(),3200);
}
