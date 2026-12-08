/* TryShadowing — shared runtime: state, navigation, toast, word scoring. */
const App = (() => {
  const KEY = "tryshadowing:v1";
  const defaults = {
    onboarded: false, nativeLang: "English", goal: "Travel", level: "B1",
    minutes: 10, reminder: false, savedSentences: [], savedWords: []
  };
  const ROUTES = {
    "Shadowing": "shadowing.html", "Dictation": "dictation.html", "Say It": "sayit.html",
    "Grammar": "grammar.html", "Vocabulary": "vocabulary.html", "Onboarding": "onboarding.html"
  };
  let cache = null;
  function state() {
    if (cache) return cache;
    try { cache = { ...defaults, ...JSON.parse(localStorage.getItem(KEY) || "{}") }; }
    catch (e) { cache = { ...defaults }; }
    return cache;
  }
  function update(patch) {
    cache = { ...state(), ...patch };
    try { localStorage.setItem(KEY, JSON.stringify(cache)); } catch (e) { /* storage unavailable */ }
    return cache;
  }
  function go(section) {
    const url = ROUTES[section];
    if (url) window.location.href = url;
  }
  function hasSaved(key) { return state().savedSentences.includes(key); }
  function setSaved(key, on) {
    const list = state().savedSentences.filter(k => k !== key);
    if (on) list.push(key);
    update({ savedSentences: list });
  }
  return { state, update, go, hasSaved, setSaved, ROUTES };
})();

/* ---------- Toast ---------- */
let toastTimer = null;
function showToast(msg) {
  const el = document.getElementById("toast");
  if (!el) return;
  el.textContent = msg;
  el.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => el.classList.remove("show"), 2100);
}

/* ---------- Word-by-word scoring (Dictation + Say It) ---------- */
function scoreWords(userText, targetText) {
  const tok = t => t.trim().split(/\s+/).filter(Boolean).map(raw => ({
    raw, norm: raw.toLowerCase().replace(/['’]/g, "").replace(/[^\p{L}\p{N}]/gu, "")
  })).filter(x => x.norm);
  const u = tok(userText), t = tok(targetText);
  const dp = Array.from({ length: t.length + 1 }, () => new Array(u.length + 1).fill(0));
  for (let i = 1; i <= t.length; i++)
    for (let j = 1; j <= u.length; j++)
      dp[i][j] = t[i - 1].norm === u[j - 1].norm ? dp[i - 1][j - 1] + 1 : Math.max(dp[i - 1][j], dp[i][j - 1]);
  const tOk = new Array(t.length).fill(false), uOk = new Array(u.length).fill(false);
  for (let i = t.length, j = u.length; i > 0 && j > 0;) {
    if (t[i - 1].norm === u[j - 1].norm) { tOk[i - 1] = true; uOk[j - 1] = true; i--; j--; }
    else if (dp[i - 1][j] >= dp[i][j - 1]) i--; else j--;
  }
  const matched = dp[t.length][u.length];
  const denom = Math.max(t.length, u.length) || 1;
  return {
    pct: Math.round((matched / denom) * 100),
    matched, total: t.length,
    target: t.map((x, i) => ({ word: x.raw, ok: tOk[i] })),
    extra: u.filter((_, j) => !uOk[j]).map(x => x.raw)
  };
}
const escapeHTML = s => s.replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

/* ---------- Bottom navigation (real routing) ---------- */
document.addEventListener("DOMContentLoaded", () => {
  const current = document.body.dataset.page;
  document.querySelectorAll(".nav-item").forEach(btn => {
    const label = btn.dataset.nav || btn.querySelector("span")?.textContent.trim();
    btn.dataset.nav = label;
    btn.addEventListener("click", () => {
      const isCurrent = App.ROUTES[label] === `${current}.html`;
      if (isCurrent) {
        window.scrollTo({ top: 0, behavior: "smooth" });
        document.dispatchEvent(new CustomEvent("nav:active"));
      } else {
        App.go(label);
      }
    });
  });
});
