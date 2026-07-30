chrome.runtime.onInstalled.addListener(() => {
  chrome.contextMenus.create({
    id: "shieldai_analyze_link",
    title: "Analyze Link with ShieldAI",
    contexts: ["link"]
  });
  chrome.contextMenus.create({
    id: "shieldai_analyze_text",
    title: "Analyze Selected Text with ShieldAI",
    contexts: ["selection"]
  });
});

chrome.contextMenus.onClicked.addListener((info, tab) => {
  if (info.menuItemId === "shieldai_analyze_link") {
    const link = info.linkUrl;
    chrome.action.openPopup();
  }
});
