const currentUrl = document.querySelector("#currentUrl");
const lastUpdated = document.querySelector("#lastUpdated");
const deployStatus = document.querySelector("#deployStatus");

currentUrl.textContent = window.location.href;

const formatter = new Intl.DateTimeFormat("ja-JP", {
  dateStyle: "medium",
  timeStyle: "short",
});

lastUpdated.textContent = `updated: ${formatter.format(new Date())}`;

if (location.hostname.includes("azurestaticapps.net")) {
  deployStatus.textContent = "Azure Published";
} else {
  deployStatus.textContent = "Local Preview";
}
