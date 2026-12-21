import { PACKS, SKILLS } from "./data.js";
import { mountBrackets, mountMap } from "./scene.js";
const $ = s => document.querySelector(s), REPO = "https://github.com/tripathiadityap/claude-skills";
const label = id => PACKS.find(p => p.id === id).label, get = n => SKILLS.find(s => s.name === n);
const esc = s => s.replace(/&/g, "&amp;").replace(/</g, "&lt;");
await document.fonts?.load('400 12px "JetBrains Mono"').catch(() => {});

mountBrackets($("#stage canvas"));
$("#legend").innerHTML = "<li><i></i>pack</li><li><i></i>skill</li>";
const map = mountMap($("#graph"), n => {
  const el = $("#peek"); el.hidden = !n; if (!n) return;
  if (n.hub) { const list = SKILLS.filter(s => "pack:" + s.pack === n.id); el.innerHTML = `<h3>${n.label}</h3><p>${list.length} skills: ${list.map(s => s.name).join(", ")}</p><button class="btn sm" data-pack="${n.id.slice(5)}">Show them</button>`; }
  else el.innerHTML = `<h3>${n.id}</h3><p>${esc(n.s.line)}</p><button class="btn sm solid" data-open="${n.id}">Open skill</button>`;
});
window.__map = map;

let pack = "all";
$("#chips").innerHTML = [{ id: "all", label: "All" }, ...PACKS].map(p => `<button data-pack="${p.id}">${p.label}</button>`).join("");
function render() {
  const words = $("#q").value.toLowerCase().split(/\s+/).filter(Boolean);
  const hit = SKILLS.filter(s => (pack === "all" || s.pack === pack) && words.every(w => (s.name + " " + s.line + " " + s.desc + " " + label(s.pack)).toLowerCase().includes(w)));
  $("#grid").innerHTML = hit.map(s => `<button class="card" data-open="${s.name}"><b>${s.name}</b><span>${esc(s.line)}</span><small>${label(s.pack)}${s.new ? "<i>new in 1.1</i>" : ""}</small></button>`).join("");
  $("#count").textContent = hit.length ? `${hit.length} of ${SKILLS.length} skills` : "Nothing matches that. Try a shorter word, or pick All.";
  document.querySelectorAll("#chips button").forEach(b => b.setAttribute("aria-pressed", b.dataset.pack === pack));
}
$("#q").addEventListener("input", render); render();

const dlg = $("#dlg");
function open(name) {
  const s = get(name), used = SKILLS.filter(o => o.links.includes(name)).map(o => o.name), all = [...new Set([...s.links, ...used])];
  dlg.innerHTML = `<button class="x" aria-label="Close">×</button><h3 id="dlgT">${s.name}</h3><p>${esc(s.desc)}</p>
  ${all.length ? `<h4>Works with</h4><div class="chips">${all.slice(0, 12).map(l => `<button data-open="${l}">${l}</button>`).join("")}</div>` : ""}
  <div class="row"><a class="btn sm solid" href="${REPO}/releases/latest/download/${s.name}.zip">Download zip</a><a class="btn sm" href="${REPO}/blob/main/${s.path}">Read it on GitHub</a></div>`;
  if (!dlg.open) dlg.showModal();
}
document.addEventListener("click", async e => {
  const b = e.target.closest("button"); if (e.target === dlg || b?.classList.contains("x")) return dlg.close(); if (!b) return;
  if (b.dataset.open) open(b.dataset.open);
  if (b.dataset.pack) { pack = b.dataset.pack; render(); if (b.closest("#peek")) $("#skills").scrollIntoView(); }
  if (b.dataset.copy) { try { await navigator.clipboard.writeText($("#" + b.dataset.copy).textContent); b.textContent = "Copied"; } catch { b.textContent = "Select and copy it"; } setTimeout(() => { b.textContent = "Copy"; }, 1800); }
});
const search = () => { $("#skills").scrollIntoView(); $("#q").focus({ preventScroll: true }); };
$("#openSearch").addEventListener("click", search);
document.addEventListener("keydown", e => { if ((e.key === "/" || (e.key === "k" && (e.metaKey || e.ctrlKey))) && !/INPUT|TEXTAREA/.test(document.activeElement.tagName) && !dlg.open) { e.preventDefault(); search(); } });
