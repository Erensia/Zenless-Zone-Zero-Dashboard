const agents = [
  {
    name: "Ellen",
    rank: "S",
    role: "Attack",
    element: "Ice",
    faction: "Victoria Housekeeping",
    discs: ["Polar Metal 4", "Woodpecker Electro 2"],
    mainStats: "Crit Rate / Ice DMG / ATK",
    subStats: "Crit Rate, Crit DMG, ATK%, PEN",
    lastBanner: "2024-07-04",
    gap: 168,
    status: "High",
  },
  {
    name: "Zhu Yuan",
    rank: "S",
    role: "Attack",
    element: "Ether",
    faction: "Criminal Investigation",
    discs: ["Chaotic Metal 4", "Woodpecker Electro 2"],
    mainStats: "Crit Rate / Ether DMG / ATK",
    subStats: "Crit DMG, Crit Rate, ATK%, PEN",
    lastBanner: "2024-07-24",
    gap: 148,
    status: "High",
  },
  {
    name: "Qingyi",
    rank: "S",
    role: "Stun",
    element: "Electric",
    faction: "Criminal Investigation",
    discs: ["Shockstar Disco 4", "Swing Jazz 2"],
    mainStats: "Impact / Electric DMG / Energy Regen",
    subStats: "Impact, ATK%, PEN, Crit Rate",
    lastBanner: "2024-08-14",
    gap: 127,
    status: "Watch",
  },
  {
    name: "Jane",
    rank: "S",
    role: "Anomaly",
    element: "Physical",
    faction: "Criminal Investigation",
    discs: ["Fanged Metal 4", "Freedom Blues 2"],
    mainStats: "Anomaly Proficiency / Physical DMG / Anomaly Mastery",
    subStats: "Anomaly Proficiency, ATK%, PEN",
    lastBanner: "2024-09-04",
    gap: 106,
    status: "Watch",
  },
  {
    name: "Caesar",
    rank: "S",
    role: "Support",
    element: "Physical",
    faction: "Sons of Calydon",
    discs: ["Proto Punk 4", "Shockstar Disco 2"],
    mainStats: "Impact / Physical DMG / Energy Regen",
    subStats: "Impact, ATK%, Crit Rate, PEN",
    lastBanner: "2024-09-25",
    gap: 85,
    status: "Medium",
  },
  {
    name: "Burnice",
    rank: "S",
    role: "Anomaly",
    element: "Fire",
    faction: "Sons of Calydon",
    discs: ["Chaos Jazz 4", "Freedom Blues 2"],
    mainStats: "Anomaly Proficiency / Fire DMG / Anomaly Mastery",
    subStats: "Anomaly Proficiency, ATK%, PEN",
    lastBanner: "2024-10-16",
    gap: 64,
    status: "Medium",
  },
];

const saved = new Set(JSON.parse(localStorage.getItem("zzz-watchlist") || "[]"));
let activeRole = "All";

const grid = document.querySelector("#agent-grid");
const timeline = document.querySelector("#timeline");
const searchInput = document.querySelector("#search-input");
const roleButtons = document.querySelectorAll("[data-role]");
const count = document.querySelector("#agent-count");

count.textContent = agents.length;

function saveWatchlist() {
  localStorage.setItem("zzz-watchlist", JSON.stringify([...saved]));
}

function matchesSearch(agent, term) {
  if (!term) return true;
  const source = [
    agent.name,
    agent.role,
    agent.element,
    agent.faction,
    agent.discs.join(" "),
    agent.mainStats,
    agent.subStats,
  ]
    .join(" ")
    .toLowerCase();
  return source.includes(term);
}

function renderAgents() {
  const term = searchInput.value.trim().toLowerCase();
  const visibleAgents = agents.filter((agent) => {
    const roleMatch = activeRole === "All" || agent.role === activeRole;
    return roleMatch && matchesSearch(agent, term);
  });

  grid.innerHTML = visibleAgents
    .map(
      (agent) => `
        <article class="agent-card">
          <header>
            <div>
              <h3 class="agent-name">${agent.name}</h3>
              <p class="agent-meta">${agent.element} · ${agent.role} · ${agent.faction}</p>
            </div>
            <span class="rank-badge">${agent.rank}</span>
          </header>
          <div class="agent-body">
            <div class="disc-row">
              ${agent.discs.map((disc) => `<span class="disc">${disc}</span>`).join("")}
            </div>
            <div class="build-line">
              <span>Main slots</span>
              <strong>${agent.mainStats}</strong>
            </div>
            <div class="build-line">
              <span>Sub priority</span>
              <strong>${agent.subStats}</strong>
            </div>
            <div class="tag-row">
              <span class="tag">${agent.status} rerun</span>
              <span class="tag">Last: ${agent.lastBanner}</span>
            </div>
            <footer class="agent-footer">
              <span class="gap-days"><strong>${agent.gap}</strong> days since banner</span>
              <button class="watch-button ${saved.has(agent.name) ? "is-saved" : ""}" type="button" data-watch="${agent.name}">
                ${saved.has(agent.name) ? "Saved" : "Watch"}
              </button>
            </footer>
          </div>
        </article>
      `,
    )
    .join("");

  if (visibleAgents.length === 0) {
    grid.innerHTML = `<p class="empty-state">조건에 맞는 캐릭터가 없습니다.</p>`;
  }
}

function renderTimeline() {
  timeline.innerHTML = [...agents]
    .sort((a, b) => b.gap - a.gap)
    .map(
      (agent) => `
        <article class="timeline-item">
          <span class="timeline-date">${agent.lastBanner}</span>
          <div class="timeline-title">
            <strong>${agent.name}</strong>
            <span>${agent.element} · ${agent.role} · ${agent.gap} days elapsed</span>
          </div>
          <span class="risk">${agent.status}</span>
        </article>
      `,
    )
    .join("");
}

roleButtons.forEach((button) => {
  button.addEventListener("click", () => {
    activeRole = button.dataset.role;
    roleButtons.forEach((item) => item.classList.toggle("is-active", item === button));
    renderAgents();
  });
});

searchInput.addEventListener("input", renderAgents);

grid.addEventListener("click", (event) => {
  const button = event.target.closest("[data-watch]");
  if (!button) return;

  const name = button.dataset.watch;
  if (saved.has(name)) {
    saved.delete(name);
  } else {
    saved.add(name);
  }
  saveWatchlist();
  renderAgents();
});

renderAgents();
renderTimeline();
