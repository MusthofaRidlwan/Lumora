// Sample data — replace with API/CMS content.
const topicGroups = [
      {
        category: "VERB TENSES",
        items: [
          { title: "Present simple", level: "A1" },
          { title: "Present continuous", level: "A1" },
          { title: "Past simple", level: "A1" },
          { title: "Past continuous", level: "A2" },
          { title: "Present perfect", level: "A2" },
          { title: "Present perfect continuous", level: "B1" },
          { title: "Past perfect", level: "B1" },
          { title: "Past perfect continuous", level: "B2" },
          { title: "Future with will", level: "A1" },
          { title: "Future with be going to", level: "A2" },
          { title: "Future continuous", level: "B1" },
          { title: "Future perfect", level: "B2" },
          { title: "Past habits: used to and would", level: "B1" }
        ]
      },
      {
        category: "MODAL VERBS",
        items: [
          { title: "Ability: can, could, be able to", level: "A1" },
          { title: "Permission and polite requests", level: "A2" }
        ]
      }
    ];

const topicDetailsMap = {
      "Present simple": {
        level: "A1",
        explanation: `The present simple is used for habits, general truths, and long-term states. The core pattern is <strong>S + V</strong> with <strong>V+s</strong> for third person singular, or <strong>do/does + not + V</strong> for negatives and <strong>Do/Does + S + V?</strong> for questions. Distinguish it from <strong>present continuous</strong>: use present simple for repeated or factual situations, present continuous for actions happening now.`,
        caption: "every morning",
        example: `I <span>drink</span> coffee every morning.`
      }
    };
