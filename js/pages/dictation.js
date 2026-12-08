// Speed cycle: 1x -> 0.75x -> 0.8x -> 0.85x -> 0.9x -> 1x
    const speedSequence = [1, 0.75, 0.8, 0.85, 0.9];

    let activeCategory = "All";
    let currentLesson = lessonsData[0];
    let currentSentenceIdx = 0;

    // Interactive Controls State
    let speedIndex = 0;         // index into speedSequence (0 => 1x)
    let loopCount = 1;          // 1..5, then back to 1
    let hintStep = 0;           // 0 = off, 1 = -10% (1 word), 2 = -20% (2 words), ..., max = min(9, words.length - 1)
    let isIpaActive = false;
    let isSaved = false;
    let isSkippedOrAnswered = false;
    let playbackAbortId = 0;

    function sentenceKey() {
      return `${currentLesson.id}:${currentSentenceIdx % currentLesson.sentences.length}`;
    }

    function getCurrentSentenceObj() {
      return currentLesson.sentences[currentSentenceIdx % currentLesson.sentences.length];
    }

    function renderLessonsList() {
      const container = document.getElementById("lessons-list-container");
      container.innerHTML = "";

      const filtered = activeCategory === "All"
        ? lessonsData
        : lessonsData.filter(l => l.category === activeCategory);

      document.getElementById("lessons-count-label").textContent =
        activeCategory === "All" ? "1517 LESSONS" : `${filtered.length} LESSONS`;

      if (!filtered.length) {
        container.innerHTML = `<div class="lesson-card" style="justify-content:center;color:var(--text-secondary);font-size:13px;">No lessons in this category yet.</div>`;
        return;
      }
      filtered.forEach(lesson => {
        const card = document.createElement("div");
        card.className = "lesson-card";
        card.innerHTML = `
          <div class="lesson-card-top">
            <span class="lesson-title">${lesson.title}</span>
            <span class="level-badge">${lesson.level}</span>
          </div>
          <div class="lesson-card-mid">
            <span class="lesson-subtitle">${lesson.subtitle}</span>
            <svg class="lesson-chevron" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">
              <polyline points="9 18 15 12 9 6"/>
            </svg>
          </div>
          <div class="lesson-meta">${lesson.sentences.length} sentences &nbsp;·&nbsp; ${lesson.topic}</div>
        `;
        card.addEventListener("click", () => openLesson(lesson));
        container.appendChild(card);
      });
    }

    function openLesson(lesson) {
      currentLesson = lesson;
      currentSentenceIdx = 0;
      document.getElementById("practice-lesson-title").textContent = lesson.title;
      document.getElementById("view-list").classList.remove("active");
      document.getElementById("view-practice").classList.add("active");
      resetSentenceState();
      window.scrollTo({ top: 0, behavior: "instant" });
    }

    function backToLessonList() {
      stopAudioPlayback();
      document.getElementById("view-practice").classList.remove("active");
      document.getElementById("view-list").classList.add("active");
      window.scrollTo({ top: 0, behavior: "instant" });
    }

    function resetSentenceState() {
      stopAudioPlayback();
      speedIndex = 0;
      loopCount = 1;
      hintStep = 0;
      isIpaActive = false;
      isSaved = false;
      isSkippedOrAnswered = false;

      const sentenceObj = getCurrentSentenceObj();
      const total = currentLesson.sentences.length;
      const num = currentSentenceIdx + 1;

      // Progress
      document.getElementById("sentence-counter-label").innerHTML = `Sentence <strong>${num}</strong>/${total}`;
      document.getElementById("progress-fill-bar").style.width = `${(num / total) * 100}%`;

      // Reset Speed button -> 1x
      const slowBtn = document.getElementById("btn-slow");
      slowBtn.classList.remove("active-teal");
      document.getElementById("slow-label").textContent = "1x";

      // Reset Loop button -> x1
      const loopBtn = document.getElementById("btn-loop");
      loopBtn.classList.remove("active-teal");
      document.getElementById("loop-label").textContent = "×1";

      // Reset Hint button -> Hint (and visible)
      const hintBtn = document.getElementById("btn-hint");
      hintBtn.classList.remove("hidden", "active-teal");
      document.getElementById("hint-label").textContent = "Hint";

      // Reset IPA button -> inactive
      const ipaBtn = document.getElementById("btn-ipa");
      ipaBtn.classList.remove("active-teal");

      // Reset Save button -> bookmark icon only
      const saveBtn = document.getElementById("btn-save");
      saveBtn.classList.remove("saved-outline");
      document.getElementById("save-label").style.display = "none";
      document.getElementById("save-icon").innerHTML = `
        <path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z"/>
      `;

      // Show Skip row & Input card
      document.getElementById("skip-row").classList.remove("hidden");
      document.getElementById("input-card").classList.remove("hidden");
      const textarea = document.getElementById("dictation-input");
      textarea.value = "";

      // Hide hint text, IPA box, skip answer card, feedback card
      document.getElementById("hint-text-display").classList.remove("visible");
      document.getElementById("hint-text-display").textContent = "";

      const ipaBox = document.getElementById("ipa-text-display");
      ipaBox.classList.remove("visible");
      ipaBox.textContent = sentenceObj.ipa;

      document.getElementById("skip-answer-card").classList.remove("visible");
      document.getElementById("skip-answer-main").textContent = sentenceObj.english;
      const transEl = document.getElementById("skip-answer-trans");
      const translated = (sentenceObj.translations || {})[App.state().nativeLang];
      transEl.textContent = translated || "";
      transEl.style.display = translated ? "" : "none";

      document.getElementById("check-feedback-card").classList.remove("visible", "correct");

      // Bottom CTA -> single muted Check button
      document.getElementById("dual-cta-row").classList.remove("visible");
      const checkBtn = document.getElementById("btn-check");
      checkBtn.style.display = "block";
      checkBtn.classList.remove("ready");
      if (App.hasSaved(sentenceKey())) toggleSaveSentence();
    }

    // 1. Slowmo Toggle: 1x -> 0.75x -> 0.8x -> 0.85x -> 0.9x -> 1x
    function cycleSlowSpeed() {
      speedIndex = (speedIndex + 1) % speedSequence.length;
      const rate = speedSequence[speedIndex];
      const slowBtn = document.getElementById("btn-slow");
      const label = document.getElementById("slow-label");

      if (rate === 1) {
        slowBtn.classList.remove("active-teal");
        label.textContent = "1x";
      } else {
        slowBtn.classList.add("active-teal");
        label.textContent = `${rate}x`;
      }
      playSentenceAudio();
    }

    // 2. Loop Toggle: x1 -> x2 -> x3 -> x4 -> x5 -> x1
    function cycleLoopCount() {
      loopCount = loopCount >= 5 ? 1 : loopCount + 1;
      const loopBtn = document.getElementById("btn-loop");
      const label = document.getElementById("loop-label");

      label.textContent = `×${loopCount}`;
      if (loopCount > 1) {
        loopBtn.classList.add("active-teal");
      } else {
        loopBtn.classList.remove("active-teal");
      }
    }

    // 3. Progressive Word Hint: -10% (1 word), -20% (2 words), ..., max = min(90%, totalWords - 1)
    function advanceWordHint() {
      const sentenceObj = getCurrentSentenceObj();
      // Split words while preserving punctuation attached to each word (e.g., ["It", "is", "sunny", "today."])
      const words = sentenceObj.english.trim().split(/\s+/);
      const maxSteps = Math.min(9, Math.max(1, words.length - 1));

      if (hintStep < maxSteps) {
        hintStep += 1;
      } else {
        showToast(`Maximum hint reached (-${maxSteps * 10}%)`);
      }

      const percent = hintStep * 10;
      document.getElementById("hint-label").textContent = `Hint -${percent}%`;

      const revealedWords = words.slice(0, hintStep).join(" ") + "...";
      const hintEl = document.getElementById("hint-text-display");
      hintEl.textContent = revealedWords;
      hintEl.classList.add("visible");
    }

    // 4. IPA Toggle
    function toggleIpa() {
      isIpaActive = !isIpaActive;
      const ipaBtn = document.getElementById("btn-ipa");
      const ipaDisplay = document.getElementById("ipa-text-display");

      ipaBtn.classList.toggle("active-teal", isIpaActive);
      ipaDisplay.classList.toggle("visible", isIpaActive);
    }

    // 5. Bookmark / Saved Toggle
    function toggleSaveSentence() {
      isSaved = !isSaved;
      App.setSaved(sentenceKey(), isSaved);
      const saveBtn = document.getElementById("btn-save");
      const saveLabel = document.getElementById("save-label");
      const saveIcon = document.getElementById("save-icon");

      if (isSaved) {
        saveBtn.classList.add("saved-outline");
        saveLabel.style.display = "inline";
        saveIcon.innerHTML = `
          <path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z"/>
          <polyline points="9 10 11 12 15 8"/>
        `;
      } else {
        saveBtn.classList.remove("saved-outline");
        saveLabel.style.display = "none";
        saveIcon.innerHTML = `
          <path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z"/>
        `;
      }
    }

    // 6. Skip Action (matches Dictation_Skip.jpg)
    function skipSentence() {
      isSkippedOrAnswered = true;
      stopAudioPlayback();

      // Hide Hint button, Skip button, Hint text, IPA box, Input card, and single Check button
      document.getElementById("btn-hint").classList.add("hidden");
      document.getElementById("skip-row").classList.add("hidden");
      document.getElementById("hint-text-display").classList.remove("visible");
      document.getElementById("ipa-text-display").classList.remove("visible");
      document.getElementById("input-card").classList.add("hidden");
      document.getElementById("check-feedback-card").classList.remove("visible");
      document.getElementById("btn-check").style.display = "none";

      // Show "The answer" card + [Retry | Next sentence ->]
      document.getElementById("skip-answer-card").classList.add("visible");
      document.getElementById("dual-cta-row").classList.add("visible");
    }

    // 7. Audio Playback with Speed & Loop support
    function stopAudioPlayback() {
      playbackAbortId += 1;
      document.getElementById("play-sentence-card").classList.remove("playing");
      if ("speechSynthesis" in window) {
        window.speechSynthesis.cancel();
      }
    }

    function playSentenceAudio() {
      const sentenceObj = getCurrentSentenceObj();
      const rate = speedSequence[speedIndex];
      const totalLoops = loopCount;
      const playCard = document.getElementById("play-sentence-card");

      stopAudioPlayback();
      const currentRunId = playbackAbortId;
      playCard.classList.add("playing");

      showToast(`Playing (${rate}x · ×${totalLoops}): "${sentenceObj.english}"`);

      if (!("speechSynthesis" in window)) {
        setTimeout(() => {
          if (playbackAbortId === currentRunId) {
            playCard.classList.remove("playing");
          }
        }, 1200);
        return;
      }

      let played = 0;
      function speakOnce() {
        if (playbackAbortId !== currentRunId) return;
        if (played >= totalLoops) {
          playCard.classList.remove("playing");
          return;
        }
        played += 1;
        const utter = new SpeechSynthesisUtterance(sentenceObj.english);
        utter.lang = "en-US";
        utter.rate = rate;
        utter.onend = () => {
          if (playbackAbortId !== currentRunId) return;
          if (played < totalLoops) {
            setTimeout(speakOnce, 350);
          } else {
            playCard.classList.remove("playing");
          }
        };
        utter.onerror = () => {
          playCard.classList.remove("playing");
        };
        window.speechSynthesis.speak(utter);
      }

      speakOnce();
    }

    // 8. Input & Check Answer
    function handleTextareaInput() {
      const val = document.getElementById("dictation-input").value.trim();
      document.getElementById("btn-check").classList.toggle("ready", val.length > 0);
    }

    function checkTypedAnswer() {
      const val = document.getElementById("dictation-input").value.trim();
      if (!val) {
        showToast("Type what you heard first");
        return;
      }
      const sentenceObj = getCurrentSentenceObj();
      const result = scoreWords(val, sentenceObj.english);
      const fbCard = document.getElementById("check-feedback-card");
      const fbTitle = document.getElementById("check-feedback-title");
      const fbDetail = document.getElementById("check-feedback-detail");
      fbCard.classList.add("visible");
      if (result.pct === 100) {
        fbCard.classList.add("correct");
        fbTitle.textContent = "100% — Exact match!";
        fbDetail.textContent = `Answer: "${sentenceObj.english}"`;
        document.getElementById("btn-check").style.display = "none";
        document.getElementById("dual-cta-row").classList.add("visible");
      } else {
        fbCard.classList.remove("correct");
        fbTitle.textContent = `${result.pct}% — Not quite right, try again or skip`;
        fbDetail.textContent = `${result.matched} of ${result.total} words correct. Listen again and fix the rest.`;
      }
    }

    function nextSentence() {
      currentSentenceIdx = (currentSentenceIdx + 1) % currentLesson.sentences.length;
      resetSentenceState();
      window.scrollTo({ top: 0, behavior: "instant" });
    }

    
    document.addEventListener("DOMContentLoaded", () => {
      // Main List View Events
      document.getElementById("btn-upgrade").addEventListener("click", () => {
        showToast("Pro plans are coming soon");
      });

      document.querySelectorAll(".category-pill").forEach(pill => {
        pill.addEventListener("click", () => {
          activeCategory = pill.dataset.cat;
          document.querySelectorAll(".category-pill").forEach(p => p.classList.remove("active"));
          pill.classList.add("active");
          renderLessonsList();
        });
      });

      // Practice View Events
      document.getElementById("btn-back-list").addEventListener("click", backToLessonList);
      document.getElementById("play-sentence-card").addEventListener("click", playSentenceAudio);
      document.getElementById("btn-slow").addEventListener("click", cycleSlowSpeed);
      document.getElementById("btn-loop").addEventListener("click", cycleLoopCount);
      document.getElementById("btn-hint").addEventListener("click", advanceWordHint);
      document.getElementById("btn-ipa").addEventListener("click", toggleIpa);
      document.getElementById("btn-save").addEventListener("click", toggleSaveSentence);
      document.getElementById("btn-skip").addEventListener("click", skipSentence);
      document.getElementById("dictation-input").addEventListener("input", handleTextareaInput);
      document.getElementById("btn-check").addEventListener("click", checkTypedAnswer);
      document.getElementById("btn-retry").addEventListener("click", resetSentenceState);
      document.getElementById("btn-next-sentence").addEventListener("click", nextSentence);

      document.addEventListener("nav:active", backToLessonList);

      renderLessonsList();
    });
