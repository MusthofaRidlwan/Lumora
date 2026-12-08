// Question pools per level ("All" + "A1" to "C2")

    questionPools.All = (() => {
      const seen = new Set();
      return [...["A1", "A2", "B1", "B2", "C1", "C2"].flatMap(l => questionPools[l] || []), ...questionPools.All]
        .filter(q => !seen.has(q.english) && seen.add(q.english));
    })();

    let currentLevel = "All";
    let currentSentenceIndex = 0;
    let selectedLanguage = supportedLanguages.includes(App.state().nativeLang) ? App.state().nativeLang : "Français";
    let activeRecognition = null;
    let isHintRevealed = false;
    let isLangMenuOpen = false;

    function getCurrentItem() {
      const pool = questionPools[currentLevel] || questionPools.All;
      return pool[currentSentenceIndex % pool.length];
    }

    function renderLanguageList() {
      const container = document.getElementById("language-dropdown-card");
      container.innerHTML = "";
      supportedLanguages.forEach(lang => {
        const row = document.createElement("div");
        row.className = "lang-option-row" + (lang === selectedLanguage ? " selected" : "");
        row.addEventListener("click", () => selectLanguage(lang));
        row.innerHTML = `
          <span>${lang}</span>
          ${lang === selectedLanguage ? `
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round">
              <polyline points="20 6 9 17 4 12"/>
            </svg>
          ` : ""}
        `;
        container.appendChild(row);
      });
    }

    function selectLanguage(lang) {
      selectedLanguage = lang;
      App.update({ nativeLang: lang });
      document.getElementById("current-lang-label").textContent = lang;
      isLangMenuOpen = false;
      document.getElementById("language-dropdown-card").classList.remove("visible");
      renderLanguageList();
      updateSentenceDisplay();
    }

    function toggleLanguageMenu() {
      isLangMenuOpen = !isLangMenuOpen;
      const dropdown = document.getElementById("language-dropdown-card");
      if (isLangMenuOpen) {
        renderLanguageList();
        dropdown.classList.add("visible");
      } else {
        dropdown.classList.remove("visible");
      }
    }

    function selectLevel(level) {
      currentLevel = level;
      currentSentenceIndex = 0;

      document.querySelectorAll(".level-pill").forEach(btn => {
        btn.classList.toggle("active", btn.dataset.level === level);
      });

      retryCurrentSentence();
    }

    function updateSentenceDisplay() {
      const item = getCurrentItem();
      const poolSize = (questionPools[currentLevel] || questionPools.All).length;
      const stepNum = (currentSentenceIndex % poolSize) + 1;
      document.getElementById("current-lang-label").textContent = selectedLanguage;

      document.getElementById("sentence-counter-label").innerHTML = `Sentence <strong>${stepNum}</strong>/${poolSize}`;
      document.getElementById("progress-fill-bar").style.width = `${(stepNum / poolSize) * 100}%`;

      const promptText = item.prompts[selectedLanguage] || item.prompts["Français"];
      document.getElementById("prompt-text").textContent = promptText;
      document.getElementById("hint-display-box").innerHTML = item.hintMask;
      document.getElementById("answer-reveal-text").textContent = item.english;
      document.getElementById("answer-reveal-source").textContent = `From: ${item.source}`;
    }

    function handleInputChange() {
      const val = document.getElementById("answer-input").value.trim();
      const checkBtn = document.getElementById("single-check-btn");
      checkBtn.classList.toggle("ready", val.length > 0);
    }

    function handleHintOrHearIt() {
      if (!isHintRevealed) {
        isHintRevealed = true;
        document.getElementById("hint-display-box").classList.add("visible");

        const hintBtn = document.getElementById("hint-toggle-btn");
        hintBtn.classList.add("active-pill");
        document.getElementById("hint-btn-label").textContent = "Hear it";
        document.getElementById("hint-btn-icon").innerHTML = `
          <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/>
          <path d="M15.54 8.46a5 5 0 0 1 0 7.07"/>
          <path d="M19.07 4.93a10 10 0 0 1 0 14.14"/>
        `;
      } else {
        speakEnglishAnswer();
      }
    }

    function speakEnglishAnswer() {
      const item = getCurrentItem();
      showToast(`Playing: "${item.english}"`);
      if ("speechSynthesis" in window) {
        window.speechSynthesis.cancel();
        const utter = new SpeechSynthesisUtterance(item.english);
        utter.lang = "en-US";
        utter.rate = 0.95;
        window.speechSynthesis.speak(utter);
      }
    }

    function revealAnswer() {
      isLangMenuOpen = false;

      document.getElementById("speak-card").classList.add("hidden");
      document.getElementById("input-card").classList.add("hidden");
      document.getElementById("hint-display-box").classList.remove("visible");
      document.getElementById("feedback-card").classList.remove("visible");
      document.getElementById("action-pills-row").classList.add("hidden");
      document.getElementById("language-dropdown-card").classList.remove("visible");
      document.getElementById("single-check-btn").style.display = "none";
      document.getElementById("feedback-dual-cta").classList.remove("visible");

      document.getElementById("answer-reveal-card").classList.add("visible");
      document.getElementById("answer-dual-cta").classList.add("visible");
    }

    function handleTapToSpeak() {
      const speakCard = document.getElementById("speak-card");
      const titleEl = document.getElementById("speak-title");
      const subEl = document.getElementById("speak-subtitle");
      const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
      if (!SR) {
        showToast("Speech recognition isn't supported in this browser — type your answer");
        return;
      }
      if (activeRecognition) { activeRecognition.stop(); return; }
      const rec = new SR();
      activeRecognition = rec;
      rec.lang = "en-US";
      rec.interimResults = false;
      rec.maxAlternatives = 1;
      const resetUI = () => {
        activeRecognition = null;
        speakCard.classList.remove("recording");
        titleEl.textContent = "Tap, then speak";
        subEl.textContent = "Or type your answer below.";
      };
      rec.onstart = () => {
        speakCard.classList.add("recording");
        titleEl.textContent = "Listening...";
        subEl.textContent = "Speak the English sentence now.";
      };
      rec.onresult = (e) => {
        const heard = e.results[0][0].transcript.trim();
        document.getElementById("answer-input").value = heard;
        handleInputChange();
        evaluateAttempt(heard);
      };
      rec.onerror = (e) => {
        resetUI();
        showToast(e.error === "not-allowed" ? "Microphone access was blocked" : "Couldn't hear you — try again or type");
      };
      rec.onend = resetUI;
      try { rec.start(); } catch (err) { resetUI(); }
    }

    function checkUserAnswer() {
      const val = document.getElementById("answer-input").value.trim();
      if (!val) {
        showToast("Type or speak your answer first");
        return;
      }
      evaluateAttempt(val);
    }

    function evaluateAttempt(userText) {
      const item = getCurrentItem();
      const result = scoreWords(userText, item.english);
      const feedbackCard = document.getElementById("feedback-card");
      const scoreTitle = document.getElementById("feedback-score-title");
      const dotsLine = document.getElementById("feedback-dots-line");
      const subText = document.getElementById("feedback-subtext");
      feedbackCard.classList.add("visible");
      const perfect = result.pct === 100;
      feedbackCard.classList.toggle("success", result.pct >= 80);
      scoreTitle.textContent = perfect ? "100% — spot on!" : result.pct >= 80 ? `${result.pct}% — almost there!` : `${result.pct}% — not yet`;
      dotsLine.innerHTML = result.target
        .map(w => w.ok ? `<span class="feedback-user-right">${escapeHTML(w.word)}</span>` : "•••")
        .join(" ") + result.extra.map(w => ` <span class="feedback-user-wrong">${escapeHTML(w)}</span>`).join("");
      subText.textContent = perfect ? "Great job! Continue to the next sentence." : "Fix it and check again, or reveal the answer.";
      document.getElementById("single-check-btn").style.display = "none";
      document.getElementById("answer-dual-cta").classList.toggle("visible", perfect);
      document.getElementById("feedback-dual-cta").classList.toggle("visible", !perfect);
    }

    function retryCurrentSentence() {
      isHintRevealed = false;
      isLangMenuOpen = false;

      const inputEl = document.getElementById("answer-input");
      inputEl.value = "";

      document.getElementById("speak-card").classList.remove("hidden", "recording");
      document.getElementById("speak-title").textContent = "Tap, then speak";
      document.getElementById("speak-subtitle").textContent = "Or type your answer below.";

      document.getElementById("input-card").classList.remove("hidden");
      document.getElementById("feedback-card").classList.remove("visible", "success");
      document.getElementById("hint-display-box").classList.remove("visible");
      document.getElementById("answer-reveal-card").classList.remove("visible");
      document.getElementById("action-pills-row").classList.remove("hidden");
      document.getElementById("language-dropdown-card").classList.remove("visible");

      const hintBtn = document.getElementById("hint-toggle-btn");
      hintBtn.classList.remove("active-pill");
      document.getElementById("hint-btn-label").textContent = "Hint";
      document.getElementById("hint-btn-icon").innerHTML = `
        <path d="M9 18h6"/><path d="M10 22h4"/>
        <path d="M12 2a7 7 0 0 0-4 12.7c.7.6 1 1.3 1 2.3h6c0-1 .3-1.7 1-2.3A7 7 0 0 0 12 2z"/>
      `;

      document.getElementById("answer-dual-cta").classList.remove("visible");
      document.getElementById("feedback-dual-cta").classList.remove("visible");
      const checkBtn = document.getElementById("single-check-btn");
      checkBtn.style.display = "block";
      checkBtn.classList.remove("ready");

      updateSentenceDisplay();
    }

    function goToNextSentence() {
      currentSentenceIndex = (currentSentenceIndex + 1) % (questionPools[currentLevel] || questionPools.All).length;
      retryCurrentSentence();
      window.scrollTo({ top: 0, behavior: "instant" });
    }

    
    // Bind all DOM event listeners cleanly on load
    document.addEventListener("DOMContentLoaded", () => {
      document.getElementById("btn-upgrade").addEventListener("click", () => {
        showToast("Pro plans are coming soon");
      });

      document.querySelectorAll(".level-pill").forEach(btn => {
        btn.addEventListener("click", () => selectLevel(btn.dataset.level));
      });

      document.getElementById("speak-card").addEventListener("click", handleTapToSpeak);
      document.getElementById("answer-input").addEventListener("input", handleInputChange);
      document.getElementById("btn-audio-play").addEventListener("click", speakEnglishAnswer);
      document.getElementById("hint-toggle-btn").addEventListener("click", handleHintOrHearIt);
      document.getElementById("answer-toggle-btn").addEventListener("click", revealAnswer);
      document.getElementById("lang-toggle-btn").addEventListener("click", toggleLanguageMenu);
      document.getElementById("single-check-btn").addEventListener("click", checkUserAnswer);
      document.getElementById("btn-retry-answer").addEventListener("click", retryCurrentSentence);
      document.getElementById("btn-next-sentence").addEventListener("click", goToNextSentence);
      document.getElementById("btn-retry-feedback").addEventListener("click", retryCurrentSentence);
      document.getElementById("btn-check-feedback").addEventListener("click", checkUserAnswer);

      document.addEventListener("nav:active", retryCurrentSentence);

      updateSentenceDisplay();
    });
