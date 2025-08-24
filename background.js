// Background script for handling storage and cross-tab communication
chrome.runtime.onInstalled.addListener(() => {
  console.log('Raindrop Done Tracker installed');
});

// Handle messages from content script
chrome.runtime.onMessage.addListener((request, sender, sendResponse) => {
  if (request.action === 'toggleBookmarkDone') {
    chrome.storage.local.get([request.bookmarkId], (result) => {
      const isCompleted = !result[request.bookmarkId];
      chrome.storage.local.set({
        [request.bookmarkId]: isCompleted
      }, () => {
        sendResponse({ completed: isCompleted });
      });
    });
    return true; // Keep message channel open for async response
  }
  
  if (request.action === 'getBookmarkStatus') {
    chrome.storage.local.get([request.bookmarkId], (result) => {
      sendResponse({ completed: !!result[request.bookmarkId] });
    });
    return true;
  }
  
  if (request.action === 'getCompletedBookmarks') {
    chrome.storage.local.get(null, (result) => {
      const completedIds = Object.keys(result).filter(key => result[key]);
      sendResponse({ completedIds });
    });
    return true;
  }
});
