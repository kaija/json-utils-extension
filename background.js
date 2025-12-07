// Background script for JSON Formatter Extension
// Handles extension icon clicks and opens formatter page in new tab

chrome.action.onClicked.addListener((tab) => {
  // Create new tab with formatter page
  chrome.tabs.create({
    url: chrome.runtime.getURL('formatter.html')
  });
});