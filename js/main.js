import {initTheme} from "./theme.js";

const links=[
  ["index.html","Dashboard"],["sorting.html","Sorting"],["searching.html","Searching"],
  ["pathfinding.html","Pathfinding"],["comparison.html","Compare"],["learn.html","Learn"],["about.html","About"]
];
const page=document.body.dataset.page||"";

const navbar=document.querySelector("#navbar");
if(navbar){
  navbar.innerHTML=`<nav class="container nav-inner">
    <a class="brand" href="index.html"><span class="brand-mark">A</span><span>AlgoVision</span></a>
    <button class="icon-btn menu-toggle" id="menuToggle" aria-label="Toggle menu">☰</button>
    <div class="nav-links" id="navLinks">${links.map(([href,label])=>`<a href="${href}" class="${page===href.replace(".html","")?"active":""}">${label}</a>`).join("")}</div>
    <button class="icon-btn theme-toggle" id="themeToggle" aria-label="Toggle theme">☀</button>
  </nav>`;
  document.querySelector("#menuToggle")?.addEventListener("click",()=>document.querySelector("#navLinks").classList.toggle("open"));
}
const footer=document.querySelector("#footer");
if(footer){
  footer.innerHTML=`<div class="container footer-inner"><strong>AlgoVision</strong><span>Visualize Algorithms. Understand Logic. Master DSA.</span><small>© ${new Date().getFullYear()}</small></div>`;
}
initTheme();
