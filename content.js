// Content script to add done functionality to Raindrop.io
(function() {
  'use strict';

  let completedBookmarks = new Set();
  let showRemainingOnly = false;

  // Initialize the extension
  function init() {
    loadCompletedBookmarks();
    addDoneButtons();
    addFilterControls();
    observeChanges();
  }

  // Load completed bookmarks from storage
  function loadCompletedBookmarks() {
    chrome.runtime.sendMessage({ action: 'getCompletedBookmarks' }, (response) => {
      if (response && response.completedIds) {
        completedBookmarks = new Set(response.completedIds);
        updateBookmarkDisplay();
      }
    });
  }

  // Add done buttons to all bookmark items
  function addDoneButtons() {
    const bookmarkItems = document.querySelectorAll('[data-id]:not([data-done-added])');
    
    bookmarkItems.forEach(item => {
      const bookmarkId = item.dataset.id;
      if (!bookmarkId) return;
      
      // Mark as processed
      item.setAttribute('data-done-added', 'true');
      
      // Find the actions container
      const actionsContainer = item.querySelector('.actions-wrq5, .actions-iba3');
      if (!actionsContainer) return;
      
      // Create done button
      const doneButton = createDoneButton(bookmarkId);
      
      // Insert at the beginning of actions
      actionsContainer.insertBefore(doneButton, actionsContainer.firstChild);
      
      // Update initial state
      updateBookmarkState(item, bookmarkId);
    });
  }

  // Create a done button
  function createDoneButton(bookmarkId) {
    const isCompleted = completedBookmarks.has(bookmarkId);
    
    const button = document.createElement('div');
    button.className = 'button-dQdc raindrop-done-btn';
    button.setAttribute('data-variant', 'outline');
    button.setAttribute('data-accent', 'default');
    button.setAttribute('data-size', 'default');
    button.setAttribute('data-bookmark-id', bookmarkId);
    button.setAttribute('title', isCompleted ? 'Mark as not done' : 'Mark as done');
    button.setAttribute('role', 'button');
    button.setAttribute('tabindex', '0');
    
    const icon = document.createElement('span');
    icon.className = 'icon-VKRw';
    icon.setAttribute('data-size', '');
    icon.setAttribute('data-enlarge', '');
    
    const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
    svg.setAttribute('viewBox', '0 0 20 20');
    svg.setAttribute('width', '20');
    svg.setAttribute('height', '20');
    
    if (isCompleted) {
      // Filled checkmark for completed
      svg.innerHTML = '<path fill="currentColor" d="M10 2C5.6 2 2 5.6 2 10s3.6 8 8 8 8-3.6 8-8-3.6-8-8-8zm-1.4 12.4L4.2 10l1.4-1.4 2.9 2.9L14.4 5l1.4 1.4-6.2 8z"/>';
      button.style.color = '#12AB66';
    } else {
      // Empty circle for not completed
      svg.innerHTML = '<path fill="currentColor" d="M10 2C5.6 2 2 5.6 2 10s3.6 8 8 8 8-3.6 8-8-3.6-8-8-8zm0 14.4c-3.5 0-6.4-2.9-6.4-6.4S6.5 3.6 10 3.6s6.4 2.9 6.4 6.4-2.9 6.4-6.4 6.4z"/>';
    }
    
    icon.appendChild(svg);
    button.appendChild(icon);
    
    // Add click handler
    button.addEventListener('click', (e) => {
      e.preventDefault();
      e.stopPropagation();
      toggleBookmarkDone(bookmarkId);
    });
    
    return button;
  }

  // Toggle bookmark done status
  function toggleBookmarkDone(bookmarkId) {
    chrome.runtime.sendMessage({
      action: 'toggleBookmarkDone',
      bookmarkId: bookmarkId
    }, (response) => {
      if (response) {
        if (response.completed) {
          completedBookmarks.add(bookmarkId);
        } else {
          completedBookmarks.delete(bookmarkId);
        }
        
        // Update the specific bookmark
        const bookmarkElement = document.querySelector(`[data-id="${bookmarkId}"]`);
        if (bookmarkElement) {
          updateBookmarkState(bookmarkElement, bookmarkId);
        }
        
        // Update filter display
        updateFilterDisplay();
      }
    });
  }

  // Update bookmark visual state
  function updateBookmarkState(bookmarkElement, bookmarkId) {
    const isCompleted = completedBookmarks.has(bookmarkId);
    const doneButton = bookmarkElement.querySelector(`[data-bookmark-id="${bookmarkId}"]`);
    
    if (doneButton) {
      const svg = doneButton.querySelector('svg');
      if (isCompleted) {
        svg.innerHTML = '<path fill="currentColor" d="M10 2C5.6 2 2 5.6 2 10s3.6 8 8 8 8-3.6 8-8-3.6-8-8-8zm-1.4 12.4L4.2 10l1.4-1.4 2.9 2.9L14.4 5l1.4 1.4-6.2 8z"/>';
        doneButton.style.color = '#12AB66';
        doneButton.setAttribute('title', 'Mark as not done');
      } else {
        svg.innerHTML = '<path fill="currentColor" d="M10 2C5.6 2 2 5.6 2 10s3.6 8 8 8 8-3.6 8-8-3.6-8-8-8zm0 14.4c-3.5 0-6.4-2.9-6.4-6.4S6.5 3.6 10 3.6s6.4 2.9 6.4 6.4-2.9 6.4-6.4 6.4z"/>';
        doneButton.style.color = '';
        doneButton.setAttribute('title', 'Mark as done');
      }
    }
    
    // Add visual indicator to bookmark
    if (isCompleted) {
      bookmarkElement.classList.add('raindrop-completed');
    } else {
      bookmarkElement.classList.remove('raindrop-completed');
    }
  }

  // Update display of all bookmarks
  function updateBookmarkDisplay() {
    const bookmarkItems = document.querySelectorAll('[data-id]');
    bookmarkItems.forEach(item => {
      const bookmarkId = item.dataset.id;
      if (bookmarkId) {
        updateBookmarkState(item, bookmarkId);
      }
    });
    updateFilterDisplay();
  }

  // Add filter controls
  function addFilterControls() {
    const header = document.querySelector('.header-BQ_V, .header-Tqac[data-solid="true"]');
    if (!header || document.querySelector('.raindrop-filter-controls')) return;
    
    const filterContainer = document.createElement('div');
    filterContainer.className = 'raindrop-filter-controls';
    
    // All button
    const allButton = document.createElement('div');
    allButton.className = 'button-dQdc raindrop-filter-btn';
    allButton.setAttribute('data-variant', showRemainingOnly ? 'outline' : 'primary');
    allButton.setAttribute('data-accent', 'default');
    allButton.setAttribute('data-size', 'default');
    allButton.textContent = 'All';
    allButton.addEventListener('click', () => setFilter('all'));
    
    // Remaining button
    const remainingButton = document.createElement('div');
    remainingButton.className = 'button-dQdc raindrop-filter-btn';
    remainingButton.setAttribute('data-variant', showRemainingOnly ? 'primary' : 'outline');
    remainingButton.setAttribute('data-accent', 'default');
    remainingButton.setAttribute('data-size', 'default');
    remainingButton.textContent = 'Remaining';
    remainingButton.addEventListener('click', () => setFilter('remaining'));
    
    filterContainer.appendChild(allButton);
    filterContainer.appendChild(remainingButton);
    
    // Insert before the space element or at the end
    const spaceElement = header.querySelector('.space-QRBv');
    if (spaceElement) {
      header.insertBefore(filterContainer, spaceElement);
    } else {
      header.appendChild(filterContainer);
    }
  }

  // Set filter mode
  function setFilter(mode) {
    showRemainingOnly = mode === 'remaining';
    
    // Update button states
    const filterButtons = document.querySelectorAll('.raindrop-filter-btn');
    filterButtons.forEach((btn, index) => {
      if (index === 0) { // All button
        btn.setAttribute('data-variant', showRemainingOnly ? 'outline' : 'primary');
      } else { // Remaining button
        btn.setAttribute('data-variant', showRemainingOnly ? 'primary' : 'outline');
      }
    });
    
    updateFilterDisplay();
  }

  // Update filter display
  function updateFilterDisplay() {
    const bookmarkItems = document.querySelectorAll('[data-id]');
    bookmarkItems.forEach(item => {
      const bookmarkId = item.dataset.id;
      if (!bookmarkId) return;
      
      const isCompleted = completedBookmarks.has(bookmarkId);
      const shouldShow = !showRemainingOnly || !isCompleted;
      
      const parentItem = item.closest('.item-K3tx');
      if (parentItem) {
        parentItem.style.display = shouldShow ? '' : 'none';
      }
    });
  }

  // Observe DOM changes to add buttons to new bookmarks
  function observeChanges() {
    const observer = new MutationObserver((mutations) => {
      let shouldAddButtons = false;
      
      mutations.forEach((mutation) => {
        mutation.addedNodes.forEach((node) => {
          if (node.nodeType === Node.ELEMENT_NODE) {
            if (node.dataset && node.dataset.id || node.querySelector && node.querySelector('[data-id]')) {
              shouldAddButtons = true;
            }
          }
        });
      });
      
      if (shouldAddButtons) {
        setTimeout(() => {
          addDoneButtons();
          updateBookmarkDisplay();
        }, 100);
      }
    });
    
    observer.observe(document.body, {
      childList: true,
      subtree: true
    });
  }

  // Handle messages from popup
  chrome.runtime.onMessage.addListener((request, sender, sendResponse) => {
    if (request.action === 'setFilter') {
      setFilter(request.filter);
      sendResponse({ success: true });
    } else if (request.action === 'refreshBookmarks') {
      loadCompletedBookmarks();
      sendResponse({ success: true });
    } else if (request.action === 'getBookmarkCount') {
      const bookmarkItems = document.querySelectorAll('[data-id]');
      sendResponse({ total: bookmarkItems.length });
    }
  });

  // Start when DOM is ready
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
