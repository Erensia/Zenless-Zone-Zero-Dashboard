const DATA_URL = "./data/agents.json";
const MS_PER_DAY = 24 * 60 * 60 * 1000;

const saved = new Set(JSON.parse(localStorage.getItem("zzz-watchlist") || "[]"));
let activeRole = "All";
let agents = [];
let dataMeta = {};

const grid = document.querySelector("#agent-grid");
const timeline = document.querySelector("#timeline");
const searchInput = document.querySelector("#search-input");
const roleButtons = document.querySelectorAll("[data-role]");
const count = document.querySelector("#agent-count");
const nextWatch = document.querySelector("#next-watch");
const buildGaps = document.querySelector("#build-gaps");
const longestGap = document.querySelector("#longest-gap");
const longestGapNote = document.querySelector("#longest-gap-note");
const priorityFarm = document.querySelector("#priority-farm");
const priorityFarmNote = document.querySelector("#priority-farm-note");
const dataUpdated = document.querySelector("#data-updated");

function toDate(value) {
  return new Date(`${value}T00:00:00`);
}

function daysBetween(dateA, dateB) {
  return Math.max(0, Math.floor((toDate(dateA) - toDate(dateB)) / MS_PER_DAY));
}

function saveWatchlist() {
  localStorage.setItem("zzz-watchlist", JSON.stringify([...saved]));
}

function getLastBanner(agent) {
  if (!agent.banners?.length) return null;
  return [...agent.banners].sort((a, b) => toDate(b.endDate) - toDate(a.endDate))[0];
}

function getRerunStatus(gap) {
  if (gap >= 220) return "High";
  if (gap >= 140) return "Watch";
  return "Medium";
}

function hydrateAgent(agent) {
  const lastBanner = getLastBanner(agent);
  const today = dataMeta.currentDate || new Date().toISOString().slice(0, 10);
  const gap = lastBanner ? daysBetween(today, lastBanner.endDate) : 0;

  return {
    ...agent,
    discs: agent.build?.discs || [],
    mainStats: agent.build?.mainStats || "Review needed",
    subStats: agent.build?.subStats || "Review needed",
    lastBanner: lastBanner?.endDate || "N/A",
    lastBannerName: lastBanner?.name || "No limited banner",
    gap,
    status: getRerunStatus(gap),
  };
}

function matchesSearch(agent, term) {
  if (!term) return true;
  const source = [
    agent.name,
    agent.rank,
    agent.role,
    agent.element,
    agent.faction,
    agent.discs.join(" "),
    agent.mainStats,
    agent.subStats,
    agent.lastBannerName,
  ]
    .join(" ")
    .toLowerCase();
  return source.includes(term);
}

function getVisibleAgents() {
  const term = searchInput.value.trim().toLowerCase();
  return agents.filter((agent) => {
    const roleMatch = activeRole === "All" || agent.role === activeRole;
    return roleMatch && matchesSearch(agent, term);
  });
}

function renderSummary() {
  count.textContent = agents.length;

  const sortedByGap = [...agents].sort((a, b) => b.gap - a.gap);
  const oldest = sortedByGap[0];
  const reviewOpen = agents.filter((agent) => agent.reviewStatus !== "verified").length;
  const discCounts = new Map();

  agents.forEach((agent) => {
    agent.discs.forEach((disc) => {
      const normalized = disc.replace(/\s+\d-PC/i, "").replace(/\s+\d$/i, "").trim();
      discCounts.set(normalized, (discCounts.get(normalized) || 0) + 1);
    });
  });

  const [topDisc = "Review"] =
    [...discCounts.entries()].sort((a, b) => b[1] - a[1])[0] || [];

  nextWatch.textContent = oldest?.name || "N/A";
  buildGaps.textContent = `${reviewOpen} draft`;
  longestGap.textContent = oldest ? `${oldest.gap} days` : "N/A";
  longestGapNote.textContent = oldest
    ? `${oldest.name} last ended ${oldest.lastBanner}`
    : "No banner data loaded";
  priorityFarm.textContent = topDisc;
  priorityFarmNote.textContent = "Most repeated recommendation in the draft data";
  dataUpdated.textContent = dataMeta.updatedAt ? `Data ${dataMeta.updatedAt}` : "";
}

function renderAgents() {
  const visibleAgents = getVisibleAgents();

  grid.innerHTML = visibleAgents
    .map(
      (agent) => `
        <article class="agent-card">
          <header>
            <div>
              <h3 class="agent-name">${agent.name}</h3>
              <p class="agent-meta">${agent.element} / ${agent.role} / ${agent.faction}</p>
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
              <span class="tag">${agent.reviewStatus}</span>
            </div>
            <footer class="agent-footer">
              <span class="gap-days"><strong>${agent.gap}</strong> days since banner</span>
              <button class="watch-button ${saved.has(agent.id) ? "is-saved" : ""}" type="button" data-watch="${agent.id}">
                ${saved.has(agent.id) ? "Saved" : "Watch"}
              </button>
            </footer>
          </div>
        </article>
      `,
    )
    .join("");

  if (visibleAgents.length === 0) {
    grid.innerHTML = `<p class="empty-state">No agents match the current filter.</p>`;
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
            <span>${agent.lastBannerName} / ${agent.element} / ${agent.role} / ${agent.gap} days elapsed</span>
          </div>
          <span class="risk">${agent.status}</span>
        </article>
      `,
    )
    .join("");
}

function attachEvents() {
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

    const id = button.dataset.watch;
    if (saved.has(id)) {
      saved.delete(id);
    } else {
      saved.add(id);
    }
    saveWatchlist();
    renderAgents();
  });
}

async function loadAgents() {
  const response = await fetch(DATA_URL);
  if (!response.ok) {
    throw new Error(`Could not load ${DATA_URL}: ${response.status}`);
  }

  const data = await response.json();
  dataMeta = data.meta || {};
  agents = (data.agents || []).map(hydrateAgent);
}

async function init() {
  try {
    await loadAgents();
    renderSummary();
    renderAgents();
    renderTimeline();
    attachEvents();
  } catch (error) {
    grid.innerHTML = `<p class="empty-state">${error.message}</p>`;
    console.error(error);
  }
}

init();
