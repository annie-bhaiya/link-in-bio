const share = document.getElementById("share");
const theme = document.getElementById("theme");
const themeColor = document.querySelector('meta[name="theme-color"]');
const updateThemeButton = () => {
  const light = document.documentElement.dataset.theme === "light";
  theme.setAttribute("aria-label", `Switch to ${light ? "dark" : "light"} theme`);
  theme.title = `Switch to ${light ? "dark" : "light"} theme`;
  themeColor.content = light ? "#f4f1e7" : "#151512";
};

updateThemeButton();
theme.addEventListener("click", () => {
  const light = document.documentElement.dataset.theme !== "light";
  if (light) document.documentElement.dataset.theme = "light";
  else delete document.documentElement.dataset.theme;
  try { localStorage.setItem("theme", light ? "light" : "dark"); } catch {}
  updateThemeButton();
});

const label = share.querySelector("span");
let resetLabel;

share.hidden = false;
share.addEventListener("click", async () => {
  const url = location.href;
  if (navigator.share && location.protocol !== "file:") {
    try {
      await navigator.share({ title: document.title, url });
      return;
    } catch (error) {
      if (error.name === "AbortError") return;
    }
  }

  try {
    await navigator.clipboard.writeText(url);
    label.textContent = "Copied!";
    clearTimeout(resetLabel);
    resetLabel = setTimeout(() => { label.textContent = "Share"; }, 2200);
  } catch {
    window.prompt("Copy this link", url);
  }
});
