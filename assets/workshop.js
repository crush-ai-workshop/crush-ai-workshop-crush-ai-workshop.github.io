
const organizerGrid = document.querySelector("#organizers .organizer-grid");
let previewedProfile;
organizerGrid.addEventListener("pointerleave", () => {
  if (previewedProfile) previewedProfile.open = false;
  previewedProfile = null;
});
for (const profile of organizerGrid.querySelectorAll("details")) {
  const caption = profile.querySelector("summary");
  caption.addEventListener("pointerenter", event => {
    if (event.pointerType === "mouse" && !profile.open) {
      previewedProfile = profile;
      profile.open = true;
    }
  });
  caption.addEventListener("click", event => {
    if (profile === previewedProfile && profile.open) event.preventDefault();
    previewedProfile = null;
  });
  profile.addEventListener("keydown", event => {
    if (event.key === "Escape") {
      previewedProfile = null;
      profile.open = false;
      caption.focus();
    }
  });
}
if (location.hash) document.getElementById(location.hash.slice(1))?.scrollIntoView();

for (const clock of document.querySelectorAll(".clock[data-target]")) {
  const target = Date.parse(clock.dataset.target);
  if (!Number.isFinite(target)) continue;
  const digits = clock.querySelectorAll(".clock-units b");
  function tick() {
    const seconds = Math.max(0, Math.ceil((target - Date.now()) / 1000));
    const values = [Math.floor(seconds / 86400), Math.floor(seconds / 3600) % 24,
      Math.floor(seconds / 60) % 60, seconds % 60];
    digits.forEach((digit, i) => { digit.textContent = String(values[i]).padStart(2, "0"); });
    if (seconds > 0) setTimeout(tick, 1000);
  }
  tick();
}

const topicsGrid = document.getElementById("topics-v2-list");
const topicsToggle = document.getElementById("toggle-topics");
const topicRows = Array.from(topicsGrid.querySelectorAll("details"));

function syncTopicsToggle() {
  const expanded = topicRows.every(row => row.open);
  topicsToggle.textContent = expanded ? "Collapse all" : "Expand all";
  topicsToggle.setAttribute("aria-expanded", String(expanded));
}
topicsToggle.addEventListener("click", () => {
  const expand = !topicRows.every(row => row.open);
  for (const row of topicRows) row.open = expand;
  syncTopicsToggle();
});
topicsGrid.addEventListener("toggle", syncTopicsToggle, true);
syncTopicsToggle();
topicsToggle.hidden = false;

function revealLinkedTopic() {
  const row = topicRows.find(row => "#" + row.id === location.hash);
  if (row) {
    row.open = true;
    row.scrollIntoView({ block: "nearest" });
  }
}
revealLinkedTopic();
window.addEventListener("hashchange", revealLinkedTopic);
