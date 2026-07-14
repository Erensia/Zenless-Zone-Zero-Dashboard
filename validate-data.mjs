import fs from "node:fs";

const data = JSON.parse(fs.readFileSync(new URL("./data/agents.json", import.meta.url), "utf8"));
const ko = JSON.parse(
  fs.readFileSync(new URL("./data/agent-translations.ko.json", import.meta.url), "utf8"),
);

const errors = [];
const warnings = [];
const ids = new Set();
const datePattern = /^\d{4}-\d{2}-\d{2}$/;

function requireValue(condition, message) {
  if (!condition) errors.push(message);
}

requireValue(data.meta?.schemaVersion === 2, "meta.schemaVersion must be 2");
requireValue(Number.isFinite(data.meta?.rerunThresholds?.watch), "meta.rerunThresholds.watch is required");
requireValue(Number.isFinite(data.meta?.rerunThresholds?.high), "meta.rerunThresholds.high is required");
requireValue(
  data.meta?.rerunThresholds?.high > data.meta?.rerunThresholds?.watch,
  "rerun high threshold must be greater than watch threshold",
);
requireValue(Array.isArray(data.agents) && data.agents.length > 0, "agents must be a non-empty array");

for (const agent of data.agents || []) {
  const prefix = `agents.${agent.id || "<missing-id>"}`;
  requireValue(agent.id && !ids.has(agent.id), `${prefix}: id is missing or duplicated`);
  if (agent.id) ids.add(agent.id);
  requireValue(agent.name, `${prefix}: name is required`);
  requireValue(agent.rank, `${prefix}: rank is required`);
  requireValue(agent.role, `${prefix}: role is required`);
  requireValue(agent.element, `${prefix}: element is required`);
  requireValue(agent.reviewStatus, `${prefix}: reviewStatus is required`);
  requireValue(Array.isArray(agent.build?.discs) && agent.build.discs.length > 0, `${prefix}: build.discs is required`);
  requireValue(agent.build?.mainStats, `${prefix}: build.mainStats is required`);
  requireValue(agent.build?.subStats, `${prefix}: build.subStats is required`);

  for (const [index, banner] of (agent.banners || []).entries()) {
    const bannerPrefix = `${prefix}.banners[${index}]`;
    requireValue(banner.name, `${bannerPrefix}: name is required`);
    requireValue(datePattern.test(banner.startDate || ""), `${bannerPrefix}: invalid startDate`);
    requireValue(datePattern.test(banner.endDate || ""), `${bannerPrefix}: invalid endDate`);
    if (datePattern.test(banner.startDate || "") && datePattern.test(banner.endDate || "")) {
      requireValue(banner.startDate <= banner.endDate, `${bannerPrefix}: startDate is after endDate`);
    }
  }

  if (!ko.agents?.[agent.id]) warnings.push(`${prefix}: Korean agent translation is missing`);
}

for (const translatedId of Object.keys(ko.agents || {})) {
  if (!ids.has(translatedId)) warnings.push(`Korean translation has unknown agent id: ${translatedId}`);
}

if (warnings.length) {
  console.warn(`Warnings (${warnings.length})`);
  warnings.forEach((warning) => console.warn(`- ${warning}`));
}

if (errors.length) {
  console.error(`Errors (${errors.length})`);
  errors.forEach((error) => console.error(`- ${error}`));
  process.exitCode = 1;
} else {
  const bannerCount = data.agents.reduce((total, agent) => total + (agent.banners?.length || 0), 0);
  console.log(`Data OK: ${data.agents.length} agents, ${bannerCount} banners, ${ids.size} unique ids`);
}
