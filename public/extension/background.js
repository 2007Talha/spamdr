chrome.runtime.onInstalled.addListener(() => {
  chrome.contextMenus.create({
    id: "spamdr_analyze_link",
    title: "Analyze Link with Spam Dr",
    contexts: ["link"]
  });
  chrome.contextMenus.create({
    id: "spamdr_analyze_text",
    title: "Analyze Selected Text with Spam Dr",
    contexts: ["selection"]
  });
});

chrome.contextMenus.onClicked.addListener((info, tab) => {
  if (info.menuItemId === "spamdr_analyze_link") {
    const link = info.linkUrl;
    chrome.action.openPopup();
  }
});
