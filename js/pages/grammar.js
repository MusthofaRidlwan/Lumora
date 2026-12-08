let previousView = 'by-topic';

    function renderTopics(filterText = "") {
      const container = document.getElementById("topics-container");
      const emptyMsg = document.getElementById("empty-search");
      container.innerHTML = "";
      const query = filterText.trim().toLowerCase();
      let totalVisible = 0;

      topicGroups.forEach(group => {
        const filtered = group.items.filter(item =>
          item.title.toLowerCase().includes(query) ||
          item.level.toLowerCase().includes(query)
        );

        if (filtered.length > 0) {
          totalVisible += filtered.length;
          const header = document.createElement("div");
          header.className = "topic-group-header";
          header.textContent = group.category;
          container.appendChild(header);

          const list = document.createElement("div");
          list.className = "topic-list";

          filtered.forEach(item => {
            const card = document.createElement("div");
            card.className = "topic-card";
            card.onclick = () => openTopicDetail(item.title, item.level, 'by-topic');
            card.innerHTML = `
              <div class="topic-card-title">${item.title}</div>
              <div class="topic-card-right">
                <span class="topic-level-pill">${item.level}</span>
                <svg class="topic-chevron" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">
                  <polyline points="9 18 15 12 9 6"/>
                </svg>
              </div>
            `;
            list.appendChild(card);
          });

          container.appendChild(list);
        }
      });

      emptyMsg.style.display = totalVisible === 0 ? "block" : "none";
    }

    function filterTopics() {
      const val = document.getElementById("topic-search-input").value;
      renderTopics(val);
    }

    function switchTab(tabName) {
      document.querySelectorAll(".view").forEach(v => v.classList.remove("active"));
      if (tabName === "learning-path") {
        document.getElementById("view-learning-path").classList.add("active");
      } else if (tabName === "by-topic") {
        document.getElementById("view-by-topic").classList.add("active");
      }
      window.scrollTo({ top: 0, behavior: "instant" });
    }

    function openTopicDetail(title, level, sourceView) {
      previousView = sourceView || 'by-topic';
      document.getElementById("detail-topic-title").textContent = title;
      document.getElementById("detail-topic-level").textContent = level;

      const data = topicDetailsMap[title] || {
        explanation: `The <strong>${title}</strong> structure helps express clear meaning in everyday English. Study the core pattern <strong>S + V</strong>, practice affirmative, negative, and question forms, and compare it with related tenses so you know exactly when to use it naturally.`,
        caption: "regular pattern",
        example: `We <span>practise</span> ${title.toLowerCase()} every day.`
      };

      document.getElementById("detail-explanation-box").innerHTML = data.explanation;
      document.getElementById("detail-timeline-caption").textContent = data.caption;
      document.getElementById("detail-example-sentence").innerHTML = data.example;

      document.querySelectorAll(".view").forEach(v => v.classList.remove("active"));
      document.getElementById("view-topic-detail").classList.add("active");
      window.scrollTo({ top: 0, behavior: "instant" });
    }

    function goBackFromDetail() {
      switchTab(previousView);
    }

    
    // Initialize By Topic list
    renderTopics();

document.addEventListener("nav:active", () => switchTab("learning-path"));
