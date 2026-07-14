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
  todos: "zzz-todos",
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
      watchFilter: "Watch filter",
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
      noWatchTarget: "None yet",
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
      usedBy: "Appears in {count} agent builds",
    },
    agents: {
      kicker: "Agent Index",
      title: "Agents and draft builds",
    },
    filters: {
      search: "Search",
      searchPlaceholder: "Agent, role, element, disc",
      allAgents: "All agents",
      watchedOnly: "Watched",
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
      details: "Details",
      activeBanner: "Current banner",
      upcomingBanner: "Upcoming banner",
      endsTag: "Ends: {date}",
      startsTag: "Starts: {date}",
    },
    timeline: {
      kicker: "Signal Search",
      title: "Rerun age timeline",
      itemMeta: "{banner} / {element} / {role} / {count} days elapsed",
      watched: "Watched",
    },
    planner: {
      kicker: "Planner",
      title: "Personal build Todo",
      help: "Watching an agent creates a starter build checklist. Add your own tasks below.",
      agentLabel: "Agent",
      taskLabel: "Task",
      dueLabel: "Due",
      taskPlaceholder: "Add a personal task",
      addTask: "Add task",
      empty: "Watch an agent or add a personal task to start planning.",
      noAgents: "No agents loaded",
      due: "Due {date}",
      delete: "Delete",
      progress: "{done} / {total}",
      taskFarmDiscs: "Farm {discs}",
      taskMainStats: "Set main stats: {stats}",
      taskSubStats: "Review substat priority: {stats}",
      taskAdded: "Task added for {name}",
      watchCreated: "Added {name} to Watch and created a starter checklist",
      watchRemoved: "Removed {name} from Watch. Existing Todo items were kept.",
    },
    details: {
      kicker: "Build details",
      close: "Close build details",
      driveDiscs: "Drive Discs",
      mainStats: "Main stats",
      subStats: "Substat priority",
      wEngines: "W-Engines",
      skillPriority: "Skill priority",
      teams: "Team options",
      targetStats: "Target stats",
      alternatives: "Alternatives",
      bannerHistory: "Banner history",
      source: "Build source",
      sourceLink: "Open reference guide",
      reviewStatus: "Review status",
      missing: "Not verified yet",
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
        Recent: "Recent",
        Current: "Current",
        Upcoming: "Upcoming",
      },
      stats: {
        CRIT: "CRIT",
        ATK: "ATK",
        HP: "HP",
        Impact: "Impact",
        "Anomaly Proficiency": "Anomaly Proficiency",
        "Anomaly Mastery": "Anomaly Mastery",
        "Energy Regen": "Energy Regen",
        "PEN Ratio": "PEN Ratio",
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
      watchFilter: "주시 필터",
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
      noWatchTarget: "아직 없음",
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
      usedBy: "{count}개 에이전트 빌드에 포함",
    },
    agents: {
      kicker: "에이전트 색인",
      title: "에이전트와 빌드 초안",
    },
    filters: {
      search: "검색",
      searchPlaceholder: "에이전트, 특성, 속성, 디스크",
      allAgents: "전체 에이전트",
      watchedOnly: "주시 중",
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
      details: "상세",
      activeBanner: "진행 중 배너",
      upcomingBanner: "예정 배너",
      endsTag: "종료: {date}",
      startsTag: "시작: {date}",
    },
    timeline: {
      kicker: "시그널 서치",
      title: "복각 경과 타임라인",
      itemMeta: "{banner} / {element} / {role} / {count}일 경과",
      watched: "주시 중",
    },
    planner: {
      kicker: "플래너",
      title: "개인 육성 Todo",
      help: "에이전트를 주시하면 기본 빌드 체크리스트가 생성됩니다. 개인 작업도 아래에서 추가할 수 있습니다.",
      agentLabel: "에이전트",
      taskLabel: "작업",
      dueLabel: "기한",
      taskPlaceholder: "개인 작업 추가",
      addTask: "작업 추가",
      empty: "에이전트를 주시하거나 개인 작업을 추가해 계획을 시작하세요.",
      noAgents: "불러온 에이전트 없음",
      due: "기한 {date}",
      delete: "삭제",
      progress: "{done} / {total}",
      taskFarmDiscs: "{discs} 파밍",
      taskMainStats: "메인 옵션 세팅: {stats}",
      taskSubStats: "부옵션 우선도 확인: {stats}",
      taskAdded: "{name} 작업을 추가했습니다",
      watchCreated: "{name} 주시 등록 및 기본 체크리스트 생성 완료",
      watchRemoved: "{name} 주시를 해제했습니다. 기존 Todo는 유지됩니다.",
    },
    details: {
      kicker: "빌드 상세",
      close: "빌드 상세 닫기",
      driveDiscs: "드라이브 디스크",
      mainStats: "메인 옵션",
      subStats: "부옵션 우선도",
      wEngines: "W-엔진",
      skillPriority: "스킬 우선순위",
      teams: "추천 파티",
      targetStats: "목표 스탯",
      alternatives: "대체 빌드",
      bannerHistory: "배너 이력",
      source: "빌드 출처",
      sourceLink: "참고 가이드 열기",
      reviewStatus: "검수 상태",
      missing: "아직 검수되지 않음",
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
        Recent: "최근",
        Current: "진행 중",
        Upcoming: "예정",
      },
      stats: {
        CRIT: "치명타",
        ATK: "공격력",
        HP: "HP",
        Impact: "충격력",
        "Anomaly Proficiency": "이상 마스터리",
        "Anomaly Mastery": "이상 장악력",
        "Energy Regen": "에너지 자동 회복",
        "PEN Ratio": "관통률",
      },
    },
  },
};

const TODO_SCHEMA_VERSION = 1;

function readStoredArray(key) {
  try {
    const value = JSON.parse(localStorage.getItem(key) || "[]");
    return Array.isArray(value) ? value : [];
  } catch {
    return [];
  }
}

function loadTodos() {
  try {
    const payload = JSON.parse(localStorage.getItem(STORAGE_KEYS.todos) || "null");
    if (!payload || payload.schemaVersion !== TODO_SCHEMA_VERSION || !Array.isArray(payload.items)) return [];
    return payload.items;
  } catch {
    return [];
  }
}

const saved = new Set(readStoredArray(STORAGE_KEYS.watchlist));
const savedLocale = localStorage.getItem(STORAGE_KEYS.locale);
let currentLocale = SUPPORTED_LOCALES.includes(savedLocale) ? savedLocale : DEFAULT_LOCALE;
let activeRole = "All";
let activeView = "all";
let agents = [];
let todos = loadTodos();
let dataMeta = {};
let agentLocalePayloads = {};
let selectedAgentId = null;

const grid = document.querySelector("#agent-grid");
const timeline = document.querySelector("#timeline");
const searchInput = document.querySelector("#search-input");
const roleButtons = document.querySelectorAll("[data-role]");
const viewButtons = document.querySelectorAll("[data-view]");
const languageButtons = document.querySelectorAll("[data-lang]");
const count = document.querySelector("#agent-count");
const nextWatch = document.querySelector("#next-watch");
const buildGaps = document.querySelector("#build-gaps");
const longestGap = document.querySelector("#longest-gap");
const longestGapNote = document.querySelector("#longest-gap-note");
const mostUsedSlot = document.querySelector("#most-used-slot");
const mostUsedSlotNote = document.querySelector("#most-used-slot-note");
const priorityFarm = document.querySelector("#priority-farm");
const priorityFarmNote = document.querySelector("#priority-farm-note");
const dataUpdated = document.querySelector("#data-updated");
const todoForm = document.querySelector("#todo-form");
const todoAgent = document.querySelector("#todo-agent");
const todoTitle = document.querySelector("#todo-title");
const todoDue = document.querySelector("#todo-due");
const todoList = document.querySelector("#todo-list");
const plannerProgress = document.querySelector("#planner-progress");
const buildDialog = document.querySelector("#build-dialog");
const buildDialogTitle = document.querySelector("#build-dialog-title");
const buildDialogContent = document.querySelector("#build-dialog-content");
const appStatus = document.querySelector("#app-status");

function toDate(value) {
  return new Date(`${value}T00:00:00Z`);
}

function getToday() {
  const now = new Date();
  const offset = now.getTimezoneOffset() * 60 * 1000;
  return new Date(now.getTime() - offset).toISOString().slice(0, 10);
}

function daysBetween(dateA, dateB) {
  return Math.max(0, Math.floor((toDate(dateA) - toDate(dateB)) / MS_PER_DAY));
}

function formatDate(value) {
  if (!value || value === "N/A") return value || "N/A";
  return new Intl.DateTimeFormat(currentLocale, {
    year: "numeric",
    month: "short",
    day: "numeric",
    timeZone: "UTC",
  }).format(toDate(value));
}

function formatNumber(value) {
  return new Intl.NumberFormat(currentLocale).format(value);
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
    const escapes = { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" };
    return escapes[char];
  });
}

function safeHttpUrl(value) {
  try {
    const url = new URL(value);
    return ["http:", "https:"].includes(url.protocol) ? url.href : "";
  } catch {
    return "";
  }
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

function normalizeDiscName(disc) {
  return disc.replace(/\s+\d-PC/i, "").replace(/\s+\d$/i, "").trim();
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

function localizeBannerName(agent, name) {
  if (!name) return t("agent.noLimitedBanner");
  const override = getAgentOverride(agent);
  return pickLocalized(
    override.banners?.[name],
    pickLocalized(getAgentLocalePayload().terms?.banners?.[name], name),
  );
}

function localizeAgent(agent) {
  const override = getAgentOverride(agent);
  return {
    ...agent,
    displayName: pickLocalized(override.name, agent.name),
    displayRole: pickLocalized(override.role, translateTerm("roles", agent.role)),
    displayElement: pickLocalized(override.element, translateTerm("elements", agent.element)),
    displayFaction: pickLocalized(
      override.faction,
      pickLocalized(getAgentLocalePayload().terms?.factions?.[agent.faction], agent.faction),
    ),
    displayDiscs: agent.discs.map((disc) => localizeDisc(agent, disc)),
    displayMainStats: pickLocalized(
      override.build?.mainStats,
      agent.mainStats === "Review needed" ? t("agent.reviewNeeded") : agent.mainStats,
    ),
    displaySubStats: pickLocalized(
      override.build?.subStats,
      agent.subStats === "Review needed" ? t("agent.reviewNeeded") : agent.subStats,
    ),
    displayLastBannerName: localizeBannerName(agent, agent.lastEndedBanner?.name),
    displayActiveBannerName: localizeBannerName(agent, agent.activeBanner?.name),
    displayUpcomingBannerName: localizeBannerName(agent, agent.upcomingBanner?.name),
    displayReviewStatus: pickLocalized(override.reviewStatus, translateTerm("reviewStatus", agent.reviewStatus)),
    displayStatus: translateTerm("rerunStatus", agent.status),
  };
}

function saveWatchlist() {
  localStorage.setItem(STORAGE_KEYS.watchlist, JSON.stringify([...saved]));
}

function saveTodos() {
  localStorage.setItem(
    STORAGE_KEYS.todos,
    JSON.stringify({ schemaVersion: TODO_SCHEMA_VERSION, items: todos }),
  );
}

function createId() {
  return globalThis.crypto?.randomUUID?.() || `todo-${Date.now()}-${Math.random().toString(16).slice(2)}`;
}

function getRerunStatus(gap) {
  const thresholds = dataMeta.rerunThresholds || {};
  if (gap >= (thresholds.high ?? 220)) return "High";
  if (gap >= (thresholds.watch ?? 140)) return "Watch";
  return "Recent";
}

function hydrateAgent(agent) {
  const today = getToday();
  const banners = [...(agent.banners || [])];
  const ended = banners
    .filter((banner) => banner.endDate < today)
    .sort((a, b) => toDate(b.endDate) - toDate(a.endDate));
  const activeBanner = banners
    .filter((banner) => banner.startDate <= today && banner.endDate >= today)
    .sort((a, b) => toDate(a.endDate) - toDate(b.endDate))[0] || null;
  const upcomingBanner = banners
    .filter((banner) => banner.startDate > today)
    .sort((a, b) => toDate(a.startDate) - toDate(b.startDate))[0] || null;
  const lastEndedBanner = ended[0] || null;
  const gap = lastEndedBanner ? daysBetween(today, lastEndedBanner.endDate) : 0;
  const status = activeBanner ? "Current" : upcomingBanner ? "Upcoming" : getRerunStatus(gap);

  return {
    ...agent,
    discs: agent.build?.discs || [],
    mainStats: agent.build?.mainStats || "Review needed",
    subStats: agent.build?.subStats || "Review needed",
    lastEndedBanner,
    activeBanner,
    upcomingBanner,
    gap,
    status,
  };
}

function isRerunEligible(agent) {
  return Boolean(
    agent.lastEndedBanner &&
      !agent.activeBanner &&
      !agent.upcomingBanner &&
      agent.acquisition?.type !== "free",
  );
}

function matchesSearch(agent, term) {
  if (!term) return true;
  const localized = localizeAgent(agent);
  return [
    agent.name,
    agent.rank,
    agent.role,
    agent.element,
    agent.faction,
    agent.discs.join(" "),
    agent.mainStats,
    agent.subStats,
    agent.lastEndedBanner?.name,
    agent.activeBanner?.name,
    agent.upcomingBanner?.name,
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
    .toLowerCase()
    .includes(term);
}

function getVisibleAgents() {
  const term = searchInput.value.trim().toLowerCase();
  return agents.filter((agent) => {
    const roleMatch = activeRole === "All" || agent.role === activeRole;
    const viewMatch = activeView === "all" || saved.has(agent.id);
    return roleMatch && viewMatch && matchesSearch(agent, term);
  });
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

const MAIN_STAT_PATTERNS = [
  ["CRIT", /CRIT/i],
  ["ATK", /ATK/i],
  ["HP", /HP/i],
  ["Impact", /Impact/i],
  ["Anomaly Proficiency", /Anomaly Proficiency/i],
  ["Anomaly Mastery", /Anomaly Mastery/i],
  ["Energy Regen", /Energy Regen/i],
  ["PEN Ratio", /PEN Ratio/i],
];

function renderSummary() {
  count.textContent = formatNumber(saved.size);

  const rerunAgents = agents.filter(isRerunEligible).sort((a, b) => b.gap - a.gap);
  const oldest = rerunAgents[0] ? localizeAgent(rerunAgents[0]) : null;
  const watchedCandidates = rerunAgents.filter((agent) => saved.has(agent.id));
  const watchedFallback = agents.find((agent) => saved.has(agent.id));
  const nextTarget = watchedCandidates[0] || watchedFallback;
  const reviewOpen = agents.filter((agent) => agent.reviewStatus !== "verified").length;
  const discCounts = new Map();
  const statCounts = new Map();

  agents.forEach((agent) => {
    agent.discs.forEach((disc) => {
      const normalized = normalizeDiscName(disc);
      discCounts.set(normalized, (discCounts.get(normalized) || 0) + 1);
    });
    MAIN_STAT_PATTERNS.forEach(([key, pattern]) => {
      if (pattern.test(agent.mainStats)) statCounts.set(key, (statCounts.get(key) || 0) + 1);
    });
  });

  const [topDisc = "Review"] = [...discCounts.entries()].sort((a, b) => b[1] - a[1])[0] || [];
  const topStats = [...statCounts.entries()].sort((a, b) => b[1] - a[1]).slice(0, 2);

  nextWatch.textContent = nextTarget ? localizeAgent(nextTarget).displayName : t("summary.noWatchTarget");
  buildGaps.textContent = t("summary.draftCount", { count: formatNumber(reviewOpen) });
  longestGap.textContent = oldest ? t("overview.days", { count: formatNumber(oldest.gap) }) : "N/A";
  longestGapNote.textContent = oldest
    ? t("overview.lastEnded", {
        name: oldest.displayName,
        date: formatDate(oldest.lastEndedBanner.endDate),
      })
    : t("overview.noBannerData");
  mostUsedSlot.textContent = topStats.length
    ? topStats.map(([key]) => translateTerm("stats", key)).join(" / ")
    : "N/A";
  mostUsedSlotNote.textContent = topStats[0]
    ? t("overview.usedBy", { count: formatNumber(topStats[0][1]) })
    : t("overview.commonBaseline");
  priorityFarm.textContent = getTranslatedTermFromPayload("discs", topDisc);
  priorityFarmNote.textContent = t("overview.mostRepeated");
  dataUpdated.textContent = dataMeta.updatedAt
    ? t("summary.dataUpdated", { date: formatDate(dataMeta.updatedAt) })
    : "";
}

function getBannerTags(agent, localized) {
  if (agent.acquisition?.type === "free") {
    return `<span class="tag">${escapeHtml(
      t("agent.freeDistribution", { version: agent.acquisition?.version || "" }),
    )}</span>`;
  }
  if (agent.activeBanner) {
    return `<span class="tag tag-current">${escapeHtml(t("agent.activeBanner"))}: ${escapeHtml(localized.displayActiveBannerName)}</span>
      <span class="tag">${escapeHtml(t("agent.endsTag", { date: formatDate(agent.activeBanner.endDate) }))}</span>`;
  }
  if (agent.upcomingBanner) {
    return `<span class="tag tag-upcoming">${escapeHtml(t("agent.upcomingBanner"))}: ${escapeHtml(localized.displayUpcomingBannerName)}</span>
      <span class="tag">${escapeHtml(t("agent.startsTag", { date: formatDate(agent.upcomingBanner.startDate) }))}</span>`;
  }
  if (agent.lastEndedBanner) {
    return `<span class="tag">${escapeHtml(t("agent.rerunTag", { status: localized.displayStatus }))}</span>
      <span class="tag">${escapeHtml(t("agent.lastTag", { date: formatDate(agent.lastEndedBanner.endDate) }))}</span>`;
  }
  return `<span class="tag">${escapeHtml(t("agent.noLimitedBanner"))}</span>
    <span class="tag">${escapeHtml(t("agent.freeStoryReward", { version: agent.acquisition?.version || "" }))}</span>`;
}

function getAgentTimingLabel(agent) {
  if (agent.acquisition?.type === "free") return t("agent.freeDistributionAgent");
  if (agent.activeBanner) return t("agent.endsTag", { date: formatDate(agent.activeBanner.endDate) });
  if (agent.upcomingBanner) return t("agent.startsTag", { date: formatDate(agent.upcomingBanner.startDate) });
  if (agent.lastEndedBanner) return t("agent.gapDays", { count: formatNumber(agent.gap) });
  return t("agent.permanentStoryUnlock");
}

function renderAgents() {
  const visibleAgents = getVisibleAgents();
  grid.innerHTML = visibleAgents
    .map((agent) => {
      const localized = localizeAgent(agent);
      const isSaved = saved.has(agent.id);
      return `
        <article class="agent-card ${isSaved ? "is-watched" : ""}">
          <header>
            <div>
              <h3 class="agent-name">${escapeHtml(localized.displayName)}</h3>
              <p class="agent-meta">${escapeHtml(localized.displayElement)} / ${escapeHtml(localized.displayRole)} / ${escapeHtml(localized.displayFaction)}</p>
            </div>
            <span class="rank-badge">${escapeHtml(agent.rank)}</span>
          </header>
          <div class="agent-body">
            <div class="disc-row">${localized.displayDiscs
              .map((disc) => `<span class="disc">${escapeHtml(disc)}</span>`)
              .join("")}</div>
            <div class="build-line">
              <span>${escapeHtml(t("agent.mainSlots"))}</span>
              <strong>${escapeHtml(localized.displayMainStats)}</strong>
            </div>
            <div class="build-line">
              <span>${escapeHtml(t("agent.subPriority"))}</span>
              <strong>${escapeHtml(localized.displaySubStats)}</strong>
            </div>
            <div class="tag-row">
              ${getBannerTags(agent, localized)}
              <span class="tag">${escapeHtml(localized.displayReviewStatus)}</span>
            </div>
            <footer class="agent-footer">
              <span class="gap-days">${escapeHtml(getAgentTimingLabel(agent))}</span>
              <div class="card-actions">
                <button class="details-button" type="button" data-details="${escapeHtml(agent.id)}">${escapeHtml(t("agent.details"))}</button>
                <button class="watch-button ${isSaved ? "is-saved" : ""}" type="button" data-watch="${escapeHtml(agent.id)}" aria-pressed="${isSaved}">
                  ${escapeHtml(isSaved ? t("agent.saved") : t("agent.watch"))}
                </button>
              </div>
            </footer>
          </div>
        </article>`;
    })
    .join("");

  if (!visibleAgents.length) {
    grid.innerHTML = `<p class="empty-state">${escapeHtml(t("agent.emptyState"))}</p>`;
  }
}

function renderTimeline() {
  const items = [...agents].filter(isRerunEligible).sort((a, b) => b.gap - a.gap);
  timeline.innerHTML = items
    .map((agent) => {
      const localized = localizeAgent(agent);
      const isSaved = saved.has(agent.id);
      return `
        <article class="timeline-item ${isSaved ? "is-watched" : ""}">
          <span class="timeline-date">${escapeHtml(formatDate(agent.lastEndedBanner.endDate))}</span>
          <div class="timeline-title">
            <strong>${escapeHtml(localized.displayName)} ${
              isSaved ? `<span class="timeline-watch">★ ${escapeHtml(t("timeline.watched"))}</span>` : ""
            }</strong>
            <span>${escapeHtml(
              t("timeline.itemMeta", {
                banner: localized.displayLastBannerName,
                element: localized.displayElement,
                role: localized.displayRole,
                count: formatNumber(agent.gap),
              }),
            )}</span>
          </div>
          <span class="risk risk-${agent.status.toLowerCase()}">${escapeHtml(localized.displayStatus)}</span>
        </article>`;
    })
    .join("");
  if (!items.length) timeline.innerHTML = `<p class="empty-state">${escapeHtml(t("overview.noBannerData"))}</p>`;
}

function getTodoTitle(todo, agent) {
  if (todo.type === "custom") return todo.title;
  if (!agent) return todo.title || todo.type;
  const localized = localizeAgent(agent);
  if (todo.type === "farmDiscs") {
    return t("planner.taskFarmDiscs", { discs: localized.displayDiscs.join(" + ") });
  }
  if (todo.type === "mainStats") {
    return t("planner.taskMainStats", { stats: localized.displayMainStats });
  }
  if (todo.type === "subStats") {
    return t("planner.taskSubStats", { stats: localized.displaySubStats });
  }
  return todo.title || todo.type;
}

function renderTodoAgentOptions() {
  const previous = todoAgent.value;
  const sorted = [...agents].sort((a, b) => Number(saved.has(b.id)) - Number(saved.has(a.id)));
  todoAgent.innerHTML = sorted.length
    ? sorted
        .map((agent) => {
          const localized = localizeAgent(agent);
          return `<option value="${escapeHtml(agent.id)}">${escapeHtml(localized.displayName)}</option>`;
        })
        .join("")
    : `<option value="">${escapeHtml(t("planner.noAgents"))}</option>`;
  if (sorted.some((agent) => agent.id === previous)) todoAgent.value = previous;
}

function renderPlanner() {
  const done = todos.filter((todo) => todo.completed).length;
  plannerProgress.textContent = t("planner.progress", {
    done: formatNumber(done),
    total: formatNumber(todos.length),
  });
  renderTodoAgentOptions();

  const sorted = [...todos].sort((a, b) => {
    if (a.completed !== b.completed) return Number(a.completed) - Number(b.completed);
    if (a.dueDate && b.dueDate) return a.dueDate.localeCompare(b.dueDate);
    return a.dueDate ? -1 : b.dueDate ? 1 : b.createdAt.localeCompare(a.createdAt);
  });

  todoList.innerHTML = sorted.length
    ? sorted
        .map((todo) => {
          const agent = agents.find((item) => item.id === todo.agentId);
          const agentName = agent ? localizeAgent(agent).displayName : todo.agentId;
          const title = getTodoTitle(todo, agent);
          return `
            <article class="todo-item ${todo.completed ? "is-complete" : ""}">
              <label class="todo-check">
                <input type="checkbox" data-todo-check="${escapeHtml(todo.id)}" ${todo.completed ? "checked" : ""} aria-label="${escapeHtml(title)}" />
                <span>
                  <strong>${escapeHtml(title)}</strong>
                  <small>${escapeHtml(agentName)}${
                    todo.dueDate ? ` · ${escapeHtml(t("planner.due", { date: formatDate(todo.dueDate) }))}` : ""
                  }</small>
                </span>
              </label>
              <button class="todo-delete" type="button" data-todo-delete="${escapeHtml(todo.id)}">${escapeHtml(t("planner.delete"))}</button>
            </article>`;
        })
        .join("")
    : `<p class="empty-state compact">${escapeHtml(t("planner.empty"))}</p>`;
}

function createDefaultTodos(agent) {
  const hasStarter = todos.some((todo) => todo.agentId === agent.id && todo.type !== "custom");
  if (hasStarter) return false;
  const createdAt = new Date().toISOString();
  todos.push(
    ...["farmDiscs", "mainStats", "subStats"].map((type) => ({
      id: createId(),
      agentId: agent.id,
      type,
      title: "",
      currentAmount: 0,
      targetAmount: 1,
      dueDate: "",
      completed: false,
      createdAt,
    })),
  );
  return true;
}

function setStatus(message) {
  appStatus.textContent = "";
  requestAnimationFrame(() => {
    appStatus.textContent = message;
  });
}

function toggleWatch(agent) {
  if (saved.has(agent.id)) {
    saved.delete(agent.id);
    setStatus(t("planner.watchRemoved", { name: localizeAgent(agent).displayName }));
  } else {
    saved.add(agent.id);
    createDefaultTodos(agent);
    saveTodos();
    setStatus(t("planner.watchCreated", { name: localizeAgent(agent).displayName }));
  }
  saveWatchlist();
  renderAll();
}

function detailValue(value) {
  if (Array.isArray(value)) return value.filter(Boolean).join(" · ");
  if (value && typeof value === "object") {
    return Object.entries(value)
      .map(([key, item]) => `${key}: ${item}`)
      .join(" · ");
  }
  return value || t("details.missing");
}

function renderDetailBlock(label, value) {
  return `<section class="detail-block"><h3>${escapeHtml(label)}</h3><p>${escapeHtml(detailValue(value))}</p></section>`;
}

function renderBuildDialog(agentId) {
  const agent = agents.find((item) => item.id === agentId);
  if (!agent) return;
  selectedAgentId = agentId;
  const localized = localizeAgent(agent);
  const build = agent.build || {};
  const sourceUrl = safeHttpUrl(agent.sourceUrl);
  const bannerHistory = [...(agent.banners || [])]
    .sort((a, b) => toDate(b.startDate) - toDate(a.startDate))
    .map(
      (banner) => `<li><strong>${escapeHtml(localizeBannerName(agent, banner.name))}</strong><span>${escapeHtml(
        `${banner.version} · ${banner.phase} · ${formatDate(banner.startDate)} – ${formatDate(banner.endDate)}`,
      )}</span></li>`,
    )
    .join("");

  buildDialogTitle.textContent = localized.displayName;
  buildDialogContent.innerHTML = `
    <div class="detail-grid">
      ${renderDetailBlock(t("details.driveDiscs"), localized.displayDiscs)}
      ${renderDetailBlock(t("details.mainStats"), localized.displayMainStats)}
      ${renderDetailBlock(t("details.subStats"), localized.displaySubStats)}
      ${renderDetailBlock(t("details.wEngines"), build.wEngines)}
      ${renderDetailBlock(t("details.skillPriority"), build.skillPriority)}
      ${renderDetailBlock(t("details.teams"), build.teamOptions)}
      ${renderDetailBlock(t("details.targetStats"), build.targetStats)}
      ${renderDetailBlock(t("details.alternatives"), build.alternatives)}
      ${renderDetailBlock(t("details.reviewStatus"), localized.displayReviewStatus)}
    </div>
    <section class="banner-history">
      <h3>${escapeHtml(t("details.bannerHistory"))}</h3>
      ${bannerHistory ? `<ul>${bannerHistory}</ul>` : `<p>${escapeHtml(t("agent.noLimitedBanner"))}</p>`}
    </section>
    <section class="detail-source">
      <h3>${escapeHtml(t("details.source"))}</h3>
      ${
        sourceUrl
          ? `<a href="${escapeHtml(sourceUrl)}" target="_blank" rel="noopener noreferrer">${escapeHtml(t("details.sourceLink"))}</a>`
          : `<p>${escapeHtml(t("details.missing"))}</p>`
      }
    </section>`;
}

function openBuildDialog(agentId) {
  renderBuildDialog(agentId);
  if (typeof buildDialog.showModal === "function") buildDialog.showModal();
  else buildDialog.setAttribute("open", "");
}

function renderAll() {
  renderSummary();
  renderAgents();
  renderTimeline();
  renderPlanner();
  if (selectedAgentId && buildDialog.open) renderBuildDialog(selectedAgentId);
}

async function loadAgentLocale(locale) {
  if (!AGENT_TRANSLATION_URLS[locale] || agentLocalePayloads[locale]) return;
  try {
    const response = await fetch(AGENT_TRANSLATION_URLS[locale]);
    if (!response.ok) throw new Error(`Could not load ${AGENT_TRANSLATION_URLS[locale]}: ${response.status}`);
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
  renderAll();
}

function attachEvents() {
  roleButtons.forEach((button) => {
    button.addEventListener("click", () => {
      activeRole = button.dataset.role;
      roleButtons.forEach((item) => item.classList.toggle("is-active", item === button));
      renderAgents();
    });
  });
  viewButtons.forEach((button) => {
    button.addEventListener("click", () => {
      activeView = button.dataset.view;
      viewButtons.forEach((item) => item.classList.toggle("is-active", item === button));
      renderAgents();
    });
  });
  languageButtons.forEach((button) => {
    button.addEventListener("click", () => setLocale(button.dataset.lang));
  });
  searchInput.addEventListener("input", renderAgents);
  grid.addEventListener("click", (event) => {
    const watchButton = event.target.closest("[data-watch]");
    if (watchButton) {
      const agent = agents.find((item) => item.id === watchButton.dataset.watch);
      if (agent) toggleWatch(agent);
      return;
    }
    const detailsButton = event.target.closest("[data-details]");
    if (detailsButton) openBuildDialog(detailsButton.dataset.details);
  });
  todoForm.addEventListener("submit", (event) => {
    event.preventDefault();
    const agent = agents.find((item) => item.id === todoAgent.value);
    const title = todoTitle.value.trim();
    if (!agent || !title) return;
    todos.push({
      id: createId(),
      agentId: agent.id,
      type: "custom",
      title,
      currentAmount: 0,
      targetAmount: 1,
      dueDate: todoDue.value,
      completed: false,
      createdAt: new Date().toISOString(),
    });
    saveTodos();
    todoTitle.value = "";
    todoDue.value = "";
    renderPlanner();
    setStatus(t("planner.taskAdded", { name: localizeAgent(agent).displayName }));
  });
  todoList.addEventListener("change", (event) => {
    const checkbox = event.target.closest("[data-todo-check]");
    if (!checkbox) return;
    const todo = todos.find((item) => item.id === checkbox.dataset.todoCheck);
    if (!todo) return;
    todo.completed = checkbox.checked;
    saveTodos();
    renderPlanner();
  });
  todoList.addEventListener("click", (event) => {
    const button = event.target.closest("[data-todo-delete]");
    if (!button) return;
    todos = todos.filter((item) => item.id !== button.dataset.todoDelete);
    saveTodos();
    renderPlanner();
  });
  buildDialog.querySelector("[data-close-dialog]").addEventListener("click", () => buildDialog.close());
  buildDialog.addEventListener("close", () => {
    selectedAgentId = null;
  });
}

async function loadAgents() {
  const response = await fetch(DATA_URL);
  if (!response.ok) throw new Error(`Could not load ${DATA_URL}: ${response.status}`);
  const data = await response.json();
  dataMeta = data.meta || {};
  agents = (data.agents || []).map(hydrateAgent);
  const validIds = new Set(agents.map((agent) => agent.id));
  let watchlistChanged = false;
  saved.forEach((id) => {
    if (!validIds.has(id)) {
      saved.delete(id);
      watchlistChanged = true;
    }
  });
  if (watchlistChanged) saveWatchlist();
}

async function init() {
  try {
    await loadAgents();
    await loadAgentLocale(currentLocale);
    applyStaticTranslations();
    renderAll();
    attachEvents();
  } catch (error) {
    grid.innerHTML = `<p class="empty-state">${escapeHtml(error.message)}</p>`;
    console.error(error);
  }
}

init();
