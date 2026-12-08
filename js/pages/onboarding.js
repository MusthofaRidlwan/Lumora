let currentStep = 1;
const totalSteps = 7;
const nextBtn = document.getElementById("next-btn");
const backBtn = document.getElementById("back-btn");
const dots = document.querySelectorAll(".progress-bar-dot");
const header = document.getElementById("header-progress");
const footer = document.getElementById("footer-container");

// Selections (defaults mirror what is pre-highlighted in the markup)
const choice = { nativeLang: "English", goal: "Travel", level: "B1", levelName: "Intermediate", minutes: 10, reminder: false };

function updateStep() {
  document.querySelectorAll(".step").forEach(s => s.classList.remove("active"));
  document.getElementById(`step-${currentStep}`).classList.add("active");
  header.classList.toggle("hidden", currentStep === 1);
  footer.classList.toggle("hidden", currentStep === 1);
  dots.forEach((dot, index) => dot.classList.toggle("active", index < currentStep - 1));
  nextBtn.textContent = currentStep === 2 ? "Get started" : currentStep === totalSteps ? "Continue" : "Next";
  if (currentStep === totalSteps) renderSummary();
}

function renderSummary() {
  document.getElementById("sum-lang").textContent = choice.nativeLang;
  document.getElementById("sum-goal").textContent = choice.goal;
  document.getElementById("sum-level").textContent = `${choice.level} • ${choice.levelName}`;
  document.getElementById("sum-minutes").textContent = `${choice.minutes} min`;
}

function finishOnboarding() {
  App.update({
    onboarded: true, nativeLang: choice.nativeLang, goal: choice.goal,
    level: choice.level, minutes: choice.minutes, reminder: choice.reminder
  });
  App.go("Shadowing");
}

document.getElementById("look-around-btn").addEventListener("click", () => { currentStep = 2; updateStep(); });
document.getElementById("google-login").addEventListener("click", () => { currentStep = 2; updateStep(); });

nextBtn.addEventListener("click", () => {
  if (currentStep < totalSteps) {
    currentStep++;
    updateStep();
    window.scrollTo(0, 0);
  } else {
    finishOnboarding();
  }
});
backBtn.addEventListener("click", () => {
  if (currentStep > 1) { currentStep--; updateStep(); window.scrollTo(0, 0); }
});

// Goal & level cards (single select)
document.querySelectorAll(".goal-option, .level-option").forEach(card => {
  card.addEventListener("click", () => {
    const parent = card.parentElement;
    parent.querySelectorAll(".card-selected").forEach(c => {
      c.classList.remove("card-selected");
      c.classList.add("border-transparent");
      c.querySelector(".radio-custom")?.classList.remove("checked");
    });
    card.classList.add("card-selected");
    card.classList.remove("border-transparent");
    card.querySelector(".radio-custom")?.classList.add("checked");
    if (card.classList.contains("goal-option")) {
      choice.goal = card.querySelector("span").textContent.trim();
    } else {
      choice.level = card.querySelector(".font-bold").textContent.trim();
      choice.levelName = card.querySelector("h4").textContent.trim();
      parent.querySelectorAll(".level-option").forEach(c => {
        const badge = c.querySelector(".font-bold");
        const on = c === card;
        badge.classList.toggle("bg-[#4A908E]", on);
        badge.classList.toggle("text-white", on);
        badge.classList.toggle("bg-[#F3EFE0]", !on);
        badge.classList.toggle("text-[#888888]", !on);
      });
    }
  });
});

// Meaning language
const langButtons = [...document.querySelectorAll("#step-3 .grid button")];
const langNote = document.getElementById("lang-note");
function paintLang(selected) {
  langButtons.forEach(btn => {
    const name = btn.dataset.lang;
    const on = name === selected;
    btn.className = on
      ? "bg-white p-4 rounded-xl font-semibold text-[#4A908E] text-left border-2 border-[#4A908E] shadow-sm flex items-center justify-between"
      : "bg-white p-4 rounded-xl font-semibold text-[#333333] text-left border-2 border-transparent shadow-sm";
    btn.innerHTML = on ? `${name} <i class="fas fa-check"></i>` : name;
  });
  langNote.style.display = selected === "English" ? "" : "none";
}
langButtons.forEach(btn => {
  btn.dataset.lang = btn.textContent.trim();
  btn.addEventListener("click", () => { choice.nativeLang = btn.dataset.lang; paintLang(choice.nativeLang); });
});
paintLang(choice.nativeLang);

// Minutes per day
const minuteButtons = [...document.querySelectorAll("#step-6 .grid button")];
function paintMinutes(selected) {
  minuteButtons.forEach(btn => {
    const [num, unit] = btn.children;
    const on = Number(num.textContent) === selected;
    btn.classList.toggle("border-[#4A908E]", on);
    btn.classList.toggle("border-transparent", !on);
    num.classList.toggle("text-[#4A908E]", on); num.classList.toggle("text-[#333333]", !on);
    unit.classList.toggle("text-[#4A908E]", on); unit.classList.toggle("text-[#888888]", !on);
  });
}
minuteButtons.forEach(btn => btn.addEventListener("click", () => {
  choice.minutes = Number(btn.children[0].textContent);
  paintMinutes(choice.minutes);
}));
paintMinutes(choice.minutes);

// Daily reminder toggle
const reminderToggle = document.getElementById("reminder-toggle");
reminderToggle.addEventListener("click", () => {
  choice.reminder = !choice.reminder;
  reminderToggle.classList.toggle("bg-[#C4C4C4]", !choice.reminder);
  reminderToggle.classList.toggle("bg-[#4A908E]", choice.reminder);
});

updateStep();
