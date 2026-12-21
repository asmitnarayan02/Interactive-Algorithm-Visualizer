export function applyTheme(theme) {
  document.body.classList.toggle("light",theme==="light");
  localStorage.setItem("algovision-theme",theme);
  const button=document.querySelector("#themeToggle");
  if(button) button.textContent=theme==="light"?"☾":"☀";
  if(button) button.setAttribute("aria-label",`Switch to ${theme==="light"?"dark":"light"} theme`);
}

export function initTheme() {
  const saved=localStorage.getItem("algovision-theme");
  const theme=saved||(matchMedia("(prefers-color-scheme:light)").matches?"light":"dark");
  applyTheme(theme);
  document.querySelector("#themeToggle")?.addEventListener("click",()=>{
    applyTheme(document.body.classList.contains("light")?"dark":"light");
  });
}
