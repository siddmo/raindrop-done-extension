// Popup script for Raindrop Done Tracker
document.addEventListener('DOMContentLoaded', function() {
  loadStats();
  setupEventListeners();
});

function loadStats() {
  // Get completed bookmarks count
  chrome.runtime.sendMessage({ action: 'getCompletedBookmarks' }, (response) => {
    if (response && response.completedIds) {
      const completedCount = response.completedIds.length;
      document.getElementById('completedCount').textContent = completedCount;
      
      // Query active tab to get total bookmarks (if on Raindrop)
      chrome.tabs.query({ active: true, currentWindow: true }, (tabs) => {
        if (tabs[0] && tabs[0].url && tabs[0].url.includes('app.raindrop.io')) {
          chrome.tabs.sendMessage(tabs[0].id, { action: 'getBookmarkCount' }, (response) => {
            if (response) {
              const totalCount = response.total || 0;
              const remainingCount = Math.max(0, totalCount - completedCount);
              
              document.getElementById('totalCount').textContent = totalCount;
              document.getElementById('remainingCount').textContent = remainingCount;
            }
          });
        } else {
          document.getElementById('totalCount').textContent = 'N/A';
          document.getElementById('remainingCount').textContent = 'N/A';
        }
      });
    }
  });
}

function setupEventListeners() {
  document.getElementById('showRemaining').addEventListener('click', () => {
    sendMessageToActiveTab({ action: 'setFilter', filter: 'remaining' });
  });
  
  document.getElementById('showAll').addEventListener('click', () => {
    sendMessageToActiveTab({ action: 'setFilter', filter: 'all' });
  });
  
  document.getElementById('clearCompleted').addEventListener('click', () => {
    if (confirm('Are you sure you want to clear all completed bookmarks? This action cannot be undone.')) {
      chrome.storage.local.clear(() => {
        sendMessageToActiveTab({ action: 'refreshBookmarks' });
        loadStats();
      });
    }
  });
}

function sendMessageToActiveTab(message) {
  chrome.tabs.query({ active: true, currentWindow: true }, (tabs) => {
    if (tabs[0] && tabs[0].url && tabs[0].url.includes('app.raindrop.io')) {
      chrome.tabs.sendMessage(tabs[0].id, message);
      window.close();
    } else {
      alert('Please navigate to app.raindrop.io to use this extension.');
    }
  });
}
