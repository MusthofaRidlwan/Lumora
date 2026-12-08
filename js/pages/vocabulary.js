let savedCustomWords = App.state().savedWords.slice();
    let activeCategory = "All";
    let searchQuery = "";
    let totalWordsCount = 7407 + savedCustomWords.length;

    function formatDotNumber(num) {
      return num.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ".");
    }

    function renderSetsList() {
      const container = document.getElementById("sets-list-container");
      container.innerHTML = "";

      const query = searchQuery.trim().toLowerCase();

      // Build list including Saved words set if user has added any words
      let displaySets = [...vocabularySets];
      if (savedCustomWords.length > 0) {
        displaySets.unshift({
          id: "saved-words",
          title: "Saved words",
          band: "custom",
          wordsCount: savedCustomWords.length,
          category: "Saved words",
          sampleWords: savedCustomWords.map(w => w.word)
        });
      }

      const filtered = displaySets.filter(item => {
        const matchesCat = activeCategory === "All" || item.category === activeCategory;
        const matchesSearch = !query ||
          item.title.toLowerCase().includes(query) ||
          item.category.toLowerCase().includes(query) ||
          item.sampleWords.some(w => w.toLowerCase().includes(query));
        return matchesCat && matchesSearch;
      });

      const countLabel = document.getElementById("sets-count-label");
      if (activeCategory === "All" && !query) {
        countLabel.textContent = "384 SETS";
      } else {
        countLabel.textContent = `${filtered.length} ${filtered.length === 1 ? "SET" : "SETS"}`;
      }

      if (filtered.length === 0) {
        const empty = document.createElement("div");
        empty.className = "set-card";
        empty.style.justifyContent = "center";
        empty.style.color = "var(--text-secondary)";
        empty.style.fontSize = "13px";
        empty.textContent = "No matching sets found.";
        container.appendChild(empty);
        return;
      }

      filtered.forEach(setItem => {
        const card = document.createElement("div");
        card.className = "set-card";
        card.innerHTML = `
          <div class="set-card-left">
            <div class="set-title">${setItem.title}</div>
            <div class="set-meta-row">
              <span class="band-badge">${setItem.band}</span>
              <span class="set-meta-text">${setItem.wordsCount} ${setItem.wordsCount === 1 ? "word" : "words"} &nbsp;·&nbsp; ${setItem.category}</span>
            </div>
          </div>
          <svg class="set-chevron" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">
            <polyline points="9 18 15 12 9 6"/>
          </svg>
        `;
        card.addEventListener("click", () => {
          showToast(`${setItem.title} (${setItem.wordsCount} words)`);
        });
        container.appendChild(card);
      });
    }

    function refreshSavedSummary() {
      if (!savedCustomWords.length) return;
      document.getElementById("total-words-subtitle").textContent = `${formatDotNumber(totalWordsCount)} words, grouped into sets`;
      document.getElementById("due-card-title").textContent =
        `${savedCustomWords.length} ${savedCustomWords.length === 1 ? "word" : "words"} ready to review`;
      document.getElementById("due-card-sub").textContent = `Latest saved: "${savedCustomWords[0].word}"`;
    }

    function openAddWordModal() {
      const modal = document.getElementById("add-word-modal");
      modal.classList.add("open");
      modal.setAttribute("aria-hidden", "false");
      setTimeout(() => {
        document.getElementById("input-english-word").focus();
      }, 240);
    }

    function closeAddWordModal() {
      const modal = document.getElementById("add-word-modal");
      modal.classList.remove("open");
      modal.setAttribute("aria-hidden", "true");
    }

    function updateSubmitButtonState() {
      const wordVal = document.getElementById("input-english-word").value.trim();
      const submitBtn = document.getElementById("btn-submit-word");
      submitBtn.classList.toggle("ready", wordVal.length > 0);
    }

    function handleAddWordSubmit(e) {
      e.preventDefault();
      const wordInput = document.getElementById("input-english-word");
      const meaningInput = document.getElementById("input-word-meaning");
      const word = wordInput.value.trim();
      const meaning = meaningInput.value.trim();

      if (!word) {
        showToast("Please enter an English word or phrase");
        wordInput.focus();
        return;
      }

      if (savedCustomWords.some(w => w.word.toLowerCase() === word.toLowerCase())) {
        showToast(`"${word}" is already in Saved words`);
        return;
      }
      savedCustomWords.unshift({ word, meaning });
      App.update({ savedWords: savedCustomWords });

      totalWordsCount += 1;
      document.getElementById("total-words-subtitle").textContent =
        `${formatDotNumber(totalWordsCount)} words, grouped into sets`;

      // Update top due card to reflect saved review item
      document.getElementById("due-card-title").textContent =
        `${savedCustomWords.length} ${savedCustomWords.length === 1 ? "word" : "words"} ready to review`;
      document.getElementById("due-card-sub").textContent =
        `Latest saved: "${word}"`;

      wordInput.value = "";
      meaningInput.value = "";
      updateSubmitButtonState();
      closeAddWordModal();
      renderSetsList();
      showToast(`Added "${word}" to Saved words`);
    }

    
    document.addEventListener("DOMContentLoaded", () => {
      // Upgrade button
      document.getElementById("btn-upgrade").addEventListener("click", () => {
        showToast("Upgrade to Pro unlocked!");
      });

      // Due today card
      document.getElementById("card-due-today").addEventListener("click", () => {
        if (savedCustomWords.length > 0) {
          showToast(`Reviewing ${savedCustomWords.length} saved word(s)`);
        } else {
          showToast("Nothing due today — select a set below");
        }
      });

      // Add word card -> open bottom sheet
      document.getElementById("card-add-word").addEventListener("click", openAddWordModal);

      // Modal close triggers
      document.getElementById("btn-close-modal").addEventListener("click", closeAddWordModal);
      document.getElementById("add-word-modal").addEventListener("click", (e) => {
        if (e.target === e.currentTarget) {
          closeAddWordModal();
        }
      });

      // Modal form inputs & submit
      document.getElementById("input-english-word").addEventListener("input", updateSubmitButtonState);
      document.getElementById("add-word-form").addEventListener("submit", handleAddWordSubmit);

      // Search input
      document.getElementById("search-sets-input").addEventListener("input", (e) => {
        searchQuery = e.target.value;
        renderSetsList();
      });

      // Category filter pills
      document.querySelectorAll(".category-pill").forEach(pill => {
        pill.addEventListener("click", () => {
          activeCategory = pill.dataset.cat;
          document.querySelectorAll(".category-pill").forEach(p => p.classList.remove("active"));
          pill.classList.add("active");
          renderSetsList();
        });
      });

      document.addEventListener("nav:active", closeAddWordModal);

      refreshSavedSummary();
      renderSetsList();
    });
