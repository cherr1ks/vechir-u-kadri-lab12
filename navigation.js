const toggle = document.querySelector("#toggle");
const menu = document.querySelector("#menu");
const dropdown = document.querySelector("#dropdown");
function setOpen(open) {
  toggle.setAttribute("aria-expanded", String(open));
  menu.classList.toggle("hidden", !open);
  menu.classList.toggle("flex", open);
  if (!open) dropdown.open = false;
}
toggle.addEventListener("click", () => setOpen(toggle.getAttribute("aria-expanded") !== "true"));
document.addEventListener("keydown", (e) => {
  if (e.key !== "Escape") return;
  if (dropdown.open) {
    dropdown.open = false;
    dropdown.querySelector("summary").focus();
  } else if (toggle.getAttribute("aria-expanded") === "true") {
    setOpen(false);
    toggle.focus();
  }
});
document.addEventListener("click", (e) => {
  if (!dropdown.contains(e.target)) dropdown.open = false;
  if (!e.target.closest("header") || e.target.closest("a")) setOpen(false);
});
document.querySelector("header").addEventListener("focusout", (event) => {
  if (event.relatedTarget && !event.currentTarget.contains(event.relatedTarget)) setOpen(false);
});
matchMedia("(min-width: 48rem)").addEventListener("change", () => setOpen(false));
// Меню і картки запускають один і той самий підбір.
function applyPreset(preset) {
  const picker = document.querySelector("#quiz");
  const keys = ["mood", "time", "who", "age"];
  keys.forEach((key, i) => {
    picker.elements[key].value = preset === "random" ? String(Math.floor(Math.random() * 4)) : preset[i];
  });
  picker.requestSubmit();
}

for (const btn of document.querySelectorAll("[data-preset]")) {
  btn.addEventListener("click", () => applyPreset(btn.dataset.preset));
}

for (const link of dropdown.querySelectorAll('a[href^="#set-"]')) {
  link.addEventListener("click", (event) => {
    if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
    const button = document.getElementById(link.hash.slice(1))?.querySelector("[data-preset]");
    if (!button) return;
    event.preventDefault();
    setOpen(false);
    applyPreset(button.dataset.preset);
  });
}
