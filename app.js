const DATA_URL = "./data/agents.json";
const AGENT_TRANSLATION_URLS = {
  ko: "./data/agent-translations.ko.json",
};
const MS_PER_DAY = 24 * 60 * 60 * 1000;
const DEFAULT_LOCALE = "en";
const SUPPORTED_LOCALES = ["en", "ko"];
const STORAGE_KEYS = {
  locale: "zzz-locale",
  watchlist: "zzz-watchlist",
};

const translations = {
  en: {
    documentTitle: "ZZZ Agent Dashboard",
    aria: {
      globalHeader: "Global",
      homeLink: "ZZZ Agent Dashboard home",
      primaryNav: "Primary",
      languageSelector: "Language",
      dashboardSummary: "Dashboard summary",
      highlights: "Highlights",
      agentFilters: "Agent filters",
      roleFilter: "Role filter",
      agentCards: "Agent cards",
      buildPlanner: "Build planner",
    },
    brand: {
      title: "ZZZ Agent Dashboard",
      subtitle: "Builds / Banners / Planning",
    },
    nav: {
      agents: "Agents",
      reruns: "Reruns",
      planner: "Planner",
    },
    hero: {
      eyebrow: "New Eridu Operations Desk",
      title: "ZZZ agent rerun and build tracker",
      text: "Limited S-rank agents, recent pickup history, and draft Drive Disc recommendations are separated into JSON data so the table can be reviewed and corrected without touching the UI code.",
      primaryAction: "Open agents",
      secondaryAction: "Check reruns",
    },
    summary: {
      trackedAgents: "Tracked agents",
      nextWatchlist: "Next watchlist",
      buildDrafts: "Build drafts",
      draftCount: "{count} draft",
      dataUpdated: "Data {date}",
    },
    overview: {
      longestGap: "Longest gap",
      loadingBanner: "Loading banner history",
      mostUsedSlot: "Most used slot",
      commonBaseline: "Common offensive baseline across the draft build table.",
      priorityFarm: "Priority farm",
      loadingDisc: "Loading Drive Disc data",
      days: "{count} days",
      lastEnded: "{name} last ended {date}",
      noBannerData: "No banner data loaded",
      mostRepeated: "Most repeated recommendation in the draft data",
    },
    agents: {
      kicker: "Agent Index",
      title: "Agents and draft builds",
    },
    filters: {
      search: "Search",
      searchPlaceholder: "Agent, role, element, disc",
    },
    agent: {
      mainSlots: "Main slots",
      subPriority: "Sub priority",
      rerunTag: "{status} rerun",
      lastTag: "Last: {date}",
      gapDays: "{count} days since banner",
      saved: "Saved",
      watch: "Watch",
      emptyState: "No agents match the current filter.",
      noLimitedBanner: "No limited banner",
      freeStoryReward: "Free Version {version} story reward",
      freeDistribution: "Free distribution (Version {version})",
      freeDistributionAgent: "Free distribution agent",
      permanentStoryUnlock: "Permanent story unlock",
      reviewNeeded: "Review needed",
    },
    timeline: {
      kicker: "Signal Search",
      title: "Rerun age timeline",
      itemMeta: "{banner} / {element} / {role} / {count} days elapsed",
    },
    planner: {
      kicker: "Planner",
      title: "Review checklist",
      checkBannerDates: "Confirm banner date ranges against in-game notices or official posts.",
      checkDriveDiscs: "Verify each Drive Disc 4-piece and 2-piece recommendation.",
      checkMainStats: "Check main-stat options for Disk 4, Disk 5, and Disk 6.",
      markVerified: "Mark reviewed agents as verified in data/agents.json.",
    },
    terms: {
      roles: {
        All: "All",
        Attack: "Attack",
        Stun: "Stun",
        Anomaly: "Anomaly",
        Support: "Support",
        Defense: "Defense",
        Rupture: "Rupture",
      },
      elements: {
        Ice: "Ice",
        Ether: "Ether",
        Electric: "Electric",
        Physical: "Physical",
        Fire: "Fire",
        Frost: "Frost",
        Wind: "Wind",
      },
      reviewStatus: {
        verified: "verified",
        draft: "draft",
      },
      rerunStatus: {
        High: "High",
        Watch: "Watch",
        Medium: "Medium",
      },
    },
  },
  ko: {
    documentTitle: "ZZZ 에이전트 대시보드",
    aria: {
      globalHeader: "전체",
      homeLink: "ZZZ 에이전트 대시보드 홈",
      primaryNav: "주요 메뉴",
      languageSelector: "언어 선택",
      dashboardSummary: "대시보드 요약",
      highlights: "주요 지표",
      agentFilters: "에이전트 필터",
      roleFilter: "특성 필터",
      agentCards: "에이전트 카드",
      buildPlanner: "빌드 플래너",
    },
    brand: {
      title: "ZZZ 에이전트 대시보드",
      subtitle: "빌드 / 배너 / 계획",
    },
    nav: {
      agents: "에이전트",
      reruns: "복각",
      planner: "플래너",
    },
    hero: {
      eyebrow: "뉴에리두 작전 데스크",
      title: "ZZZ 에이전트 복각 및 빌드 트래커",
      text: "한정 S급 에이전트, 최근 픽업 이력, 드라이브 디스크 추천 초안을 JSON 데이터로 분리해 UI 코드를 건드리지 않고도 표를 검토하고 수정할 수 있습니다.",
      primaryAction: "에이전트 보기",
      secondaryAction: "복각 확인",
    },
    summary: {
      trackedAgents: "추적 중인 에이전트",
      nextWatchlist: "다음 주시 대상",
      buildDrafts: "빌드 초안",
      draftCount: "{count}개 초안",
      dataUpdated: "데이터 {date}",
    },
    overview: {
      longestGap: "최장 공백",
      loadingBanner: "배너 이력 불러오는 중",
      mostUsedSlot: "최다 사용 슬롯",
      commonBaseline: "초안 빌드 표에서 자주 쓰이는 공격형 기준입니다.",
      priorityFarm: "우선 파밍",
      loadingDisc: "드라이브 디스크 데이터 불러오는 중",
      days: "{count}일",
      lastEnded: "{name} 마지막 종료일 {date}",
      noBannerData: "불러온 배너 데이터가 없습니다",
      mostRepeated: "초안 데이터에서 가장 많이 반복된 추천",
    },
    agents: {
      kicker: "에이전트 색인",
      title: "에이전트와 빌드 초안",
    },
    filters: {
      search: "검색",
      searchPlaceholder: "에이전트, 특성, 속성, 디스크",
    },
    agent: {
      mainSlots: "메인 슬롯",
      subPriority: "부옵션 우선도",
      rerunTag: "복각 위험도: {status}",
      lastTag: "마지막: {date}",
      gapDays: "배너 종료 후 {count}일",
      saved: "저장됨",
      watch: "주시",
      emptyState: "현재 필터와 일치하는 에이전트가 없습니다.",
      noLimitedBanner: "한정 배너 없음",
      freeStoryReward: "버전 {version} 스토리 무료 배포",
      freeDistribution: "무료 배포 (버전 {version})",
      freeDistributionAgent: "무료 배포 캐릭터",
      permanentStoryUnlock: "상시 스토리 획득",
      reviewNeeded: "검토 필요",
    },
    timeline: {
      kicker: "시그널 서치",
      title: "복각 경과 타임라인",
      itemMeta: "{banner} / {element} / {role} / {count}일 경과",
    },
    planner: {
      kicker: "플래너",
      title: "검수 체크리스트",
      checkBannerDates: "배너 기간을 게임 내 공지나 공식 게시물과 대조합니다.",
      checkDriveDiscs: "각 드라이브 디스크 4세트 및 2세트 추천을 검증합니다.",
      checkMainStats: "디스크 4, 5, 6번 메인 옵션을 확인합니다.",
      markVerified: "검수한 에이전트는 data/agents.json에서 verified로 표시합니다.",
    },
    terms: {
      roles: {
        All: "전체",
        Attack: "강공",
        Stun: "격파",
        Anomaly: "이상",
        Support: "지원",
        Defense: "방어",
        Rupture: "명파",
      },
      elements: {
        Ice: "얼음",
        Ether: "에테르",
        Electric: "전기",
        Physical: "물리",
        Fire: "불",
        Frost: "서리",
        "Honed Edge": "서슬",
        Wind: "바람",
      },
      reviewStatus: {
        verified: "검수 완료",
        draft: "초안",
      },
      rerunStatus: {
        High: "높음",
        Watch: "주시",
        Medium: "보통",
      },
    },
  },
};

const saved = new Set(JSON.parse(localStorage.getItem(STORAGE_KEYS.watchlist) || "[]"));
const savedLocale = localStorage.getItem(STORAGE_KEYS.locale);
let currentLocale = SUPPORTED_LOCALES.includes(savedLocale) ? savedLocale : DEFAULT_LOCALE;
let activeRole = "All";
let agents = [];
let dataMeta = {};
let agentLocalePayloads = {};

const grid = document.querySelector("#agent-grid");
const timeline = document.querySelector("#timeline");
const searchInput = document.querySelector("#search-input");
const roleButtons = document.querySelectorAll("[data-role]");
const languageButtons = document.querySelectorAll("[data-lang]");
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

function getNested(source, path) {
  return path.split(".").reduce((value, key) => value?.[key], source);
}

function interpolate(template, params = {}) {
  return String(template).replace(/\{(\w+)\}/g, (_, key) => params[key] ?? "");
}

function t(key, params = {}) {
  const localized = getNested(translations[currentLocale], key);
  const fallback = getNested(translations[DEFAULT_LOCALE], key);
  return interpolate(localized ?? fallback ?? key, params);
}

function pickLocalized(value, fallback) {
  return typeof value === "string" && value.trim() ? value : fallback;
}

function translateTerm(group, value) {
  return getNested(translations[currentLocale], `terms.${group}.${value}`) || value;
}

function escapeHtml(value) {
  return String(value ?? "").replace(/[&<>"']/g, (char) => {
    const escapes = {
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      '"': "&quot;",
      "'": "&#39;",
    };
    return escapes[char];
  });
}

function getAgentLocalePayload() {
  return agentLocalePayloads[currentLocale] || {};
}

function getAgentOverride(agent) {
  return getAgentLocalePayload().agents?.[agent.id] || {};
}

function getTranslatedTermFromPayload(group, value) {
  return pickLocalized(getAgentLocalePayload().terms?.[group]?.[value], value);
}

function localizeDisc(agent, disc) {
  const override = getAgentOverride(agent);
  const normalized = normalizeDiscName(disc);
  return pickLocalized(
    override.build?.discs?.[disc],
    pickLocalized(
      getAgentLocalePayload().terms?.discs?.[disc],
      pickLocalized(getAgentLocalePayload().terms?.discs?.[normalized], disc),
    ),
  );
}

function localizeAgent(agent) {
  const override = getAgentOverride(agent);
  const faction = pickLocalized(
    override.faction,
    pickLocalized(getAgentLocalePayload().terms?.factions?.[agent.faction], agent.faction),
  );
  const bannerName =
    agent.lastBannerName === "No limited banner"
      ? t("agent.noLimitedBanner")
      : pickLocalized(
          override.banners?.[agent.lastBannerName],
          pickLocalized(getAgentLocalePayload().terms?.banners?.[agent.lastBannerName], agent.lastBannerName),
        );

  return {
    ...agent,
    displayName: pickLocalized(override.name, agent.name),
    displayRole: pickLocalized(override.role, translateTerm("roles", agent.role)),
    displayElement: pickLocalized(override.element, translateTerm("elements", agent.element)),
    displayFaction: faction,
    displayDiscs: agent.discs.map((disc) => localizeDisc(agent, disc)),
    displayMainStats: pickLocalized(
      override.build?.mainStats,
      agent.mainStats === "Review needed" ? t("agent.reviewNeeded") : agent.mainStats,
    ),
    displaySubStats: pickLocalized(
      override.build?.subStats,
      agent.subStats === "Review needed" ? t("agent.reviewNeeded") : agent.subStats,
    ),
    displayLastBannerName: bannerName,
    displayReviewStatus: pickLocalized(override.reviewStatus, translateTerm("reviewStatus", agent.reviewStatus)),
    displayStatus: translateTerm("rerunStatus", agent.status),
  };
}

function saveWatchlist() {
  localStorage.setItem(STORAGE_KEYS.watchlist, JSON.stringify([...saved]));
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

function isRerunEligible(agent) {
  return agent.banners?.length > 0 && agent.acquisition?.type !== "free";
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
  const localized = localizeAgent(agent);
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
    localized.displayName,
    localized.displayRole,
    localized.displayElement,
    localized.displayFaction,
    localized.displayDiscs.join(" "),
    localized.displayMainStats,
    localized.displaySubStats,
    localized.displayLastBannerName,
    localized.displayReviewStatus,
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

function normalizeDiscName(disc) {
  return disc.replace(/\s+\d-PC/i, "").replace(/\s+\d$/i, "").trim();
}

function applyStaticTranslations() {
  document.documentElement.lang = currentLocale;
  document.title = t("documentTitle");

  document.querySelectorAll("[data-i18n]").forEach((element) => {
    element.textContent = t(element.dataset.i18n);
  });

  document.querySelectorAll("[data-i18n-placeholder]").forEach((element) => {
    element.setAttribute("placeholder", t(element.dataset.i18nPlaceholder));
  });

  document.querySelectorAll("[data-i18n-aria-label]").forEach((element) => {
    element.setAttribute("aria-label", t(element.dataset.i18nAriaLabel));
  });

  roleButtons.forEach((button) => {
    button.textContent = translateTerm("roles", button.dataset.role);
  });

  languageButtons.forEach((button) => {
    const isActive = button.dataset.lang === currentLocale;
    button.classList.toggle("is-active", isActive);
    button.setAttribute("aria-pressed", String(isActive));
  });
}

function renderSummary() {
  count.textContent = agents.length;

  const sortedByGap = agents.filter(isRerunEligible).sort((a, b) => b.gap - a.gap);
  const oldest = sortedByGap[0] ? localizeAgent(sortedByGap[0]) : null;
  const reviewOpen = agents.filter((agent) => agent.reviewStatus !== "verified").length;
  const discCounts = new Map();

  agents.forEach((agent) => {
    agent.discs.forEach((disc) => {
      const normalized = normalizeDiscName(disc);
      discCounts.set(normalized, (discCounts.get(normalized) || 0) + 1);
    });
  });

  const [topDisc = "Review"] = [...discCounts.entries()].sort((a, b) => b[1] - a[1])[0] || [];

  nextWatch.textContent = oldest?.displayName || "N/A";
  buildGaps.textContent = t("summary.draftCount", { count: reviewOpen });
  longestGap.textContent = oldest ? t("overview.days", { count: oldest.gap }) : "N/A";
  longestGapNote.textContent = oldest
    ? t("overview.lastEnded", { name: oldest.displayName, date: oldest.lastBanner })
    : t("overview.noBannerData");
  priorityFarm.textContent = getTranslatedTermFromPayload("discs", topDisc);
  priorityFarmNote.textContent = t("overview.mostRepeated");
  dataUpdated.textContent = dataMeta.updatedAt ? t("summary.dataUpdated", { date: dataMeta.updatedAt }) : "";
}

function renderAgents() {
  const visibleAgents = getVisibleAgents();

  grid.innerHTML = visibleAgents
    .map((agent) => {
      const localized = localizeAgent(agent);
      const isSaved = saved.has(agent.id);
      const hasLimitedBanner = agent.banners?.length > 0;
      const isFreeDistribution = agent.acquisition?.type === "free";

      return `
        <article class="agent-card">
          <header>
            <div>
              <h3 class="agent-name">${escapeHtml(localized.displayName)}</h3>
              <p class="agent-meta">${escapeHtml(localized.displayElement)} / ${escapeHtml(localized.displayRole)} / ${escapeHtml(localized.displayFaction)}</p>
            </div>
            <span class="rank-badge">${escapeHtml(agent.rank)}</span>
          </header>
          <div class="agent-body">
            <div class="disc-row">
              ${localized.displayDiscs.map((disc) => `<span class="disc">${escapeHtml(disc)}</span>`).join("")}
            </div>
            <div class="build-line">
              <span>${escapeHtml(t("agent.mainSlots"))}</span>
              <strong>${escapeHtml(localized.displayMainStats)}</strong>
            </div>
            <div class="build-line">
              <span>${escapeHtml(t("agent.subPriority"))}</span>
              <strong>${escapeHtml(localized.displaySubStats)}</strong>
            </div>
            <div class="tag-row">
              ${
                isFreeDistribution
                  ? `<span class="tag">${escapeHtml(
                      t("agent.freeDistribution", { version: agent.acquisition?.version || "" }),
                    )}</span>`
                  : hasLimitedBanner
                  ? `<span class="tag">${escapeHtml(t("agent.rerunTag", { status: localized.displayStatus }))}</span>
                     <span class="tag">${escapeHtml(t("agent.lastTag", { date: agent.lastBanner }))}</span>`
                  : `<span class="tag">${escapeHtml(t("agent.noLimitedBanner"))}</span>
                     <span class="tag">${escapeHtml(t("agent.freeStoryReward", { version: agent.acquisition?.version || "" }))}</span>`
              }
              <span class="tag">${escapeHtml(localized.displayReviewStatus)}</span>
            </div>
            <footer class="agent-footer">
              <span class="gap-days">${escapeHtml(
                isFreeDistribution
                  ? t("agent.freeDistributionAgent")
                  : hasLimitedBanner
                    ? t("agent.gapDays", { count: agent.gap })
                    : t("agent.permanentStoryUnlock"),
              )}</span>
              <button class="watch-button ${isSaved ? "is-saved" : ""}" type="button" data-watch="${escapeHtml(agent.id)}">
                ${escapeHtml(isSaved ? t("agent.saved") : t("agent.watch"))}
              </button>
            </footer>
          </div>
        </article>
      `;
    })
    .join("");

  if (visibleAgents.length === 0) {
    grid.innerHTML = `<p class="empty-state">${escapeHtml(t("agent.emptyState"))}</p>`;
  }
}

function renderTimeline() {
  timeline.innerHTML = [...agents]
    .filter(isRerunEligible)
    .sort((a, b) => b.gap - a.gap)
    .map((agent) => {
      const localized = localizeAgent(agent);

      return `
        <article class="timeline-item">
          <span class="timeline-date">${escapeHtml(agent.lastBanner)}</span>
          <div class="timeline-title">
            <strong>${escapeHtml(localized.displayName)}</strong>
            <span>${escapeHtml(
              t("timeline.itemMeta", {
                banner: localized.displayLastBannerName,
                element: localized.displayElement,
                role: localized.displayRole,
                count: agent.gap,
              }),
            )}</span>
          </div>
          <span class="risk">${escapeHtml(localized.displayStatus)}</span>
        </article>
      `;
    })
    .join("");
}

async function loadAgentLocale(locale) {
  if (!AGENT_TRANSLATION_URLS[locale] || agentLocalePayloads[locale]) return;

  try {
    const response = await fetch(AGENT_TRANSLATION_URLS[locale]);
    if (!response.ok) {
      throw new Error(`Could not load ${AGENT_TRANSLATION_URLS[locale]}: ${response.status}`);
    }
    agentLocalePayloads[locale] = await response.json();
  } catch (error) {
    agentLocalePayloads[locale] = {};
    console.warn(error);
  }
}

async function setLocale(locale) {
  if (!SUPPORTED_LOCALES.includes(locale) || locale === currentLocale) return;

  currentLocale = locale;
  localStorage.setItem(STORAGE_KEYS.locale, locale);
  await loadAgentLocale(locale);
  applyStaticTranslations();
  renderSummary();
  renderAgents();
  renderTimeline();
}

function attachEvents() {
  roleButtons.forEach((button) => {
    button.addEventListener("click", () => {
      activeRole = button.dataset.role;
      roleButtons.forEach((item) => item.classList.toggle("is-active", item === button));
      renderAgents();
    });
  });

  languageButtons.forEach((button) => {
    button.addEventListener("click", () => {
      setLocale(button.dataset.lang);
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
    await loadAgentLocale(currentLocale);
    applyStaticTranslations();
    renderSummary();
    renderAgents();
    renderTimeline();
    attachEvents();
  } catch (error) {
    grid.innerHTML = `<p class="empty-state">${escapeHtml(error.message)}</p>`;
    console.error(error);
  }
}

init();
