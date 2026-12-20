const share = document.getElementById("share");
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
