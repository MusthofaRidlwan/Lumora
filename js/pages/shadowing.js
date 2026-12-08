let currentLevel = "All";

    function getThumbnailSVG(type) {
      switch (type) {
        case "meeting":
          return `<svg viewBox="0 0 110 72">
            <rect width="110" height="72" fill="#D5C8B8"/>
            <circle cx="22" cy="14" r="5" fill="#FFF2CC"/>
            <circle cx="55" cy="12" r="5" fill="#FFF2CC"/>
            <circle cx="88" cy="14" r="5" fill="#FFF2CC"/>
            <circle cx="36" cy="28" r="10" fill="#F0C4A4"/>
            <path d="M26 28 C26 16, 46 16, 46 34 L44 44 L27 42 Z" fill="#4A2E20"/>
            <rect x="24" y="40" width="24" height="32" rx="6" fill="#E8E2D8"/>
            <circle cx="72" cy="26" r="10.5" fill="#E8B896"/>
            <path d="M61 25 C61 14, 83 14, 83 25 Z" fill="#2A2623"/>
            <rect x="59" y="38" width="26" height="34" rx="6" fill="#8C939B"/>
          </svg>`;
        case "latte":
          return `<svg viewBox="0 0 110 72">
            <rect width="110" height="72" fill="#6F5643"/>
            <rect x="8" y="8" width="42" height="34" fill="#3B3A38"/>
            <circle cx="32" cy="27" r="9.5" fill="#EBC0A0"/>
            <path d="M22 25 C22 16, 42 16, 42 25 Z" fill="#221F1D"/>
            <rect x="20" y="38" width="24" height="24" rx="5" fill="#2E363B"/>
            <circle cx="74" cy="26" r="10" fill="#F2C8A8"/>
            <path d="M64 26 C64 14, 84 14, 84 34 L82 42 L65 40 Z" fill="#6D432A"/>
            <rect x="62" y="38" width="26" height="34" rx="6" fill="#8D8B74"/>
            <rect x="0" y="56" width="110" height="16" fill="#A8794E"/>
          </svg>`;
        case "flight":
          return `<svg viewBox="0 0 110 72">
            <rect width="110" height="72" fill="#CBD8E4"/>
            <rect x="6" y="8" width="98" height="38" fill="#E8F1F8"/>
            <circle cx="34" cy="28" r="9.5" fill="#F0C6A6"/>
            <path d="M24 27 C24 16, 44 16, 44 27 Z" fill="#262830"/>
            <rect x="22" y="39" width="24" height="25" rx="5" fill="#273D59"/>
            <circle cx="74" cy="25" r="10.5" fill="#EABFA0"/>
            <path d="M63 24 C63 13, 85 13, 85 24 Z" fill="#4B392C"/>
            <rect x="61" y="37" width="26" height="35" rx="6" fill="#6B727A"/>
            <rect x="0" y="56" width="110" height="16" fill="#8B96A1"/>
          </svg>`;
        case "team":
          return `<svg viewBox="0 0 110 72">
            <rect width="110" height="72" fill="#B8C2C9"/>
            <circle cx="35" cy="26" r="10" fill="#EBC0A0"/>
            <path d="M25 25 C25 14, 45 14, 45 25 Z" fill="#3B2E26"/>
            <rect x="22" y="38" width="26" height="28" rx="6" fill="#4E667A"/>
            <circle cx="74" cy="27" r="10" fill="#F3CBB0"/>
            <path d="M64 27 C64 15, 84 15, 84 35 L82 42 L65 40 Z" fill="#5A3825"/>
            <rect x="61" y="39" width="26" height="27" rx="6" fill="#2A3342"/>
            <polygon points="16,58 46,58 42,45 12,45" fill="#42474F"/>
            <rect x="0" y="58" width="110" height="14" fill="#9A7B5C"/>
          </svg>`;
        case "booking":
          return `<svg viewBox="0 0 110 72">
            <rect width="110" height="72" fill="#B79E84"/>
            <rect x="44" y="12" width="22" height="26" fill="#E8DFD1" stroke="#6E5742" stroke-width="2"/>
            <circle cx="32" cy="25" r="10.5" fill="#EFC3A2"/>
            <path d="M21 24 C21 13, 43 13, 43 24 Z" fill="#3B281D"/>
            <rect x="19" y="37" width="26" height="35" rx="6" fill="#69849B"/>
            <circle cx="76" cy="27" r="10" fill="#EABFA0"/>
            <path d="M66 26 C66 15, 86 15, 86 26 Z" fill="#221F1D"/>
            <rect x="63" y="39" width="26" height="33" rx="6" fill="#26282C"/>
            <rect x="38" y="55" width="38" height="17" fill="#5C4432"/>
          </svg>`;
        case "clothes":
          return `<svg viewBox="0 0 110 72">
            <rect width="110" height="72" fill="#DDD6CC"/>
            <rect x="8" y="12" width="18" height="46" fill="#8C99A6"/>
            <circle cx="38" cy="25" r="10" fill="#EFC4A4"/>
            <path d="M28 24 C28 13, 48 13, 48 24 Z" fill="#4B3424"/>
            <rect x="26" y="37" width="24" height="35" rx="6" fill="#7D8C75"/>
            <rect x="36" y="42" width="18" height="24" rx="3" fill="#2B3D52"/>
            <circle cx="74" cy="27" r="10" fill="#F5CFB4"/>
            <path d="M64 27 C64 15, 84 15, 84 36 L82 43 L65 41 Z" fill="#D4AA5A"/>
            <rect x="62" y="39" width="24" height="33" rx="6" fill="#EFEAE1"/>
          </svg>`;
        case "directions":
          return `<svg viewBox="0 0 110 72">
            <rect width="110" height="72" fill="#9BB39E"/>
            <rect x="0" y="0" width="34" height="72" fill="#7B6A5E"/>
            <circle cx="34" cy="29" r="9.5" fill="#F2C9AC"/>
            <path d="M24 28 C24 17, 44 17, 44 34 L42 42 L25 40 Z" fill="#252322"/>
            <rect x="22" y="40" width="24" height="32" rx="6" fill="#496885"/>
            <circle cx="70" cy="25" r="10.5" fill="#EBC0A0"/>
            <path d="M59 24 C59 13, 81 13, 81 24 Z" fill="#2D2723"/>
            <rect x="57" y="37" width="26" height="35" rx="6" fill="#C9BC9F"/>
            <line x1="82" y1="44" x2="102" y2="36" stroke="#C9BC9F" stroke-width="6" stroke-linecap="round"/>
          </svg>`;
        case "thsound":
        default:
          return `<svg viewBox="0 0 110 72">
            <rect width="110" height="38" fill="#A9D4F5"/>
            <rect x="0" y="32" width="110" height="16" fill="#78B568"/>
            <rect x="0" y="48" width="110" height="24" fill="#C9B28B"/>
            <!-- Mini Easel Board -->
            <rect x="10" y="16" width="26" height="34" rx="2" fill="#FFFFFF" stroke="#5A4634" stroke-width="2"/>
            <rect x="14" y="21" width="8" height="8" fill="#67A85B"/>
            <rect x="24" y="21" width="8" height="8" fill="#E89A54"/>
            <!-- Illustrated Girl -->
            <circle cx="62" cy="24" r="11" fill="#F7D3B8"/>
            <path d="M50 24 C50 11, 74 11, 74 32 L72 40 L51 38 Z" fill="#A46238"/>
            <rect x="49" y="36" width="26" height="24" rx="6" fill="#4B7BA6"/>
            <rect x="44" y="54" width="36" height="8" rx="2" fill="#F4F2ED"/>
          </svg>`;
      }
    }

    function selectLevel(level) {
      currentLevel = level;

      // Update active pill styling
      document.querySelectorAll(".level-pill").forEach(btn => {
        btn.classList.toggle("active", btn.dataset.level === level);
      });

      // Show "Browse by topic" ONLY when "All" is selected
      const browseBanner = document.getElementById("browse-topic-banner");
      if (level === "All") {
        browseBanner.classList.remove("hidden");
      } else {
        browseBanner.classList.add("hidden");
      }

      renderLessons();
    }

    function renderLessons() {
      const container = document.getElementById("lessons-list-container");
      const countHeader = document.getElementById("lessons-count-label");
      const emptyMsg = document.getElementById("empty-lessons-msg");
      const searchQuery = document.getElementById("lesson-search-input").value.trim().toLowerCase();

      container.innerHTML = "";

      // Filter by level & search
      let filtered = lessonsData.filter(item => {
        const matchesLevel = currentLevel === "All" || item.level === currentLevel;
        const matchesSearch =
          item.title.toLowerCase().includes(searchQuery) ||
          item.level.toLowerCase().includes(searchQuery);
        return matchesLevel && matchesSearch;
      });

      // Order matching the two screenshots:
      // On "All": Meeting someone new (A1), Ordering a latte (A2), Checking in for a flight (B1), A team meeting (B2)...
      // On "A2": Ordering a latte, Booking a table, Buying clothes, Asking for directions, The 'th' sound (θ/ð)
      if (!searchQuery) {
        if (currentLevel === "All") {
          const allOrder = [
            "Meeting someone new",
            "Ordering a latte",
            "Checking in for a flight",
            "A team meeting",
            "Booking a table",
            "Buying clothes",
            "Asking for directions",
            "The 'th' sound (θ/ð)"
          ];
          filtered.sort((a, b) => allOrder.indexOf(a.title) - allOrder.indexOf(b.title));
          countHeader.textContent = `${levelCounts.All} LESSONS`;
        } else {
          const totalForLevel = levelCounts[currentLevel] || filtered.length;
          countHeader.textContent = `${totalForLevel} LESSONS`;
        }
      } else {
        countHeader.textContent = `${filtered.length} LESSON${filtered.length === 1 ? "" : "S"}`;
      }

      filtered.forEach(lesson => {
        const card = document.createElement("div");
        card.className = "lesson-card";
        card.onclick = () => showToast(`"${lesson.title}" — lesson player coming soon`);
        card.innerHTML = `
          <div class="lesson-thumb">${getThumbnailSVG(lesson.thumbType)}</div>
          <div class="lesson-info">
            <div class="lesson-title">${lesson.title}</div>
            <div class="lesson-meta">
              <span class="lesson-level-pill">${lesson.level}</span>
              <span class="lesson-sentences">${lesson.sentences} sentences</span>
            </div>
          </div>
          <svg class="card-chevron" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">
            <polyline points="9 18 15 12 9 6"/>
          </svg>
        `;
        container.appendChild(card);
      });

      emptyMsg.style.display = filtered.length === 0 ? "block" : "none";
    }

    function openBrowseTopics() {
      document.getElementById("view-shadowing-main").classList.remove("active");
      document.getElementById("view-browse-topics").classList.add("active");
      window.scrollTo({ top: 0, behavior: "instant" });
    }

    function closeBrowseTopics() {
      document.getElementById("view-browse-topics").classList.remove("active");
      document.getElementById("view-shadowing-main").classList.add("active");
      window.scrollTo({ top: 0, behavior: "instant" });
    }

    function resetToShadowingAll() {
      closeBrowseTopics();
      selectLevel("All");
    }

    function selectTopicFromBrowse(topicTitle, level) {
      showToast(`Selected topic: ${topicTitle} (${level})`);
    }

    
    // Initialize with "All" selected
    selectLevel("All");

document.addEventListener("nav:active", resetToShadowingAll);
