/**
 * META ADS 7-DAY LEARNER WORKBOOK — MAIN APP CONTROLLER
 * Initializes responsive navigation, auto-binds storage fields,
 * handles import/export modals, and synchronizes active page states.
 */

(function (window, document) {
  'use strict';

  function initApp() {
    // 1. Mobile navigation toggling
    initMobileNav();

    // 2. Auto-bind all editable fields (notes, assignments, profile fields)
    bindStorageInputs();

    // 3. Bind day completion checkboxes
    bindCompletionCheckboxes();

    // 4. Highlight active navigation link
    highlightActiveNav();

    // 5. Update global progress indicators
    if (window.ProgressManager) {
      window.ProgressManager.updateAllProgressUI();
    }

    // 6. Bind export/import buttons and modals
    initBackupTools();

    // 7. Auto-expand textareas based on content
    initAutoResizeTextareas();
  }

  /**
   * Mobile Sidebar Toggle
   */
  function initMobileNav() {
    var menuBtn = document.getElementById('mobile-menu-btn');
    var sidebar = document.querySelector('.sidebar');
    var backdrop = document.getElementById('sidebar-backdrop');

    if (!menuBtn || !sidebar) return;

    function openNav() {
      sidebar.classList.add('mobile-open');
      if (backdrop) backdrop.classList.add('active');
    }

    function closeNav() {
      sidebar.classList.remove('mobile-open');
      if (backdrop) backdrop.classList.remove('active');
    }

    menuBtn.addEventListener('click', function (e) {
      e.stopPropagation();
      if (sidebar.classList.contains('mobile-open')) {
        closeNav();
      } else {
        openNav();
      }
    });

    if (backdrop) {
      backdrop.addEventListener('click', closeNav);
    }
  }

  /**
   * Automatically bind all inputs, textareas, and select elements with data-storage-key
   */
  function bindStorageInputs() {
    if (!window.StorageEngine) return;

    var elements = document.querySelectorAll('[data-storage-key]');
    elements.forEach(function (el) {
      var key = el.getAttribute('data-storage-key');
      var category = el.getAttribute('data-storage-cat') || 'notes';

      // Restore value
      var savedVal = window.StorageEngine.getField(key, category);
      if (savedVal !== undefined && savedVal !== null) {
        if (el.type === 'checkbox') {
          el.checked = !!savedVal;
        } else {
          el.value = savedVal;
        }
      }

      // Listen for typing / changes
      var eventType = el.tagName === 'SELECT' || el.type === 'checkbox' ? 'change' : 'input';
      el.addEventListener(eventType, function () {
        var val = el.type === 'checkbox' ? el.checked : el.value;
        window.StorageEngine.debounceSaveField(key, val, category, 400);

        // Update dashboard stats if assignment field was edited
        if (category === 'assignments' && window.ProgressManager) {
          window.ProgressManager.updateAllProgressUI();
        }
      });
    });
  }

  /**
   * Bind day completion checkbox
   */
  function bindCompletionCheckboxes() {
    var checkbox = document.getElementById('day-complete-checkbox');
    if (!checkbox || !window.ProgressManager) return;

    var dayId = checkbox.getAttribute('data-day-id');
    if (!dayId) return;

    checkbox.checked = window.ProgressManager.isDayCompleted(dayId);

    checkbox.addEventListener('change', function () {
      window.ProgressManager.setDayCompletion(dayId, checkbox.checked);
    });
  }

  /**
   * Highlight current active page link in sidebar
   */
  function highlightActiveNav() {
    var path = window.location.pathname;
    var filename = path.substring(path.lastIndexOf('/') + 1) || 'index.html';

    var navLinks = document.querySelectorAll('.sidebar-nav .nav-item a');
    navLinks.forEach(function (link) {
      var href = link.getAttribute('href');
      var linkFile = href.substring(href.lastIndexOf('/') + 1);

      if (linkFile === filename || (filename === '' && linkFile === 'index.html')) {
        link.parentElement.classList.add('active');
      } else {
        link.parentElement.classList.remove('active');
      }
    });

    // Record visit if on a lesson day
    if (filename.indexOf('day-') !== -1 && window.ProgressManager) {
      var titleEl = document.querySelector('.hero-title') || document.querySelector('h1');
      var title = titleEl ? titleEl.textContent : filename;
      var dayMatch = filename.match(/day-\d+/);
      var dayId = dayMatch ? dayMatch[0] : filename;
      window.ProgressManager.recordVisit(dayId, title, filename);
    }
  }

  /**
   * Initialize Backup & Export tools
   */
  function initBackupTools() {
    // Export JSON
    var exportJsonBtns = document.querySelectorAll('.btn-export-json');
    exportJsonBtns.forEach(function (btn) {
      btn.addEventListener('click', function (e) {
        e.preventDefault();
        if (window.StorageEngine) window.StorageEngine.exportJSON();
      });
    });

    // Export Notes Text
    var exportTxtBtns = document.querySelectorAll('.btn-export-txt');
    exportTxtBtns.forEach(function (btn) {
      btn.addEventListener('click', function (e) {
        e.preventDefault();
        if (window.StorageEngine) window.StorageEngine.exportReadableText();
      });
    });

    // Import JSON trigger
    var importInput = document.getElementById('import-json-input');
    if (importInput) {
      importInput.addEventListener('change', function (e) {
        var file = e.target.files[0];
        if (!file) return;
        if (confirm('Importing this file will merge/replace your local workbook progress and notes. Continue?')) {
          window.StorageEngine.importJSON(file, function (err) {
            if (err) {
              alert('Error importing file: ' + err.message);
            } else {
              alert('Data restored successfully! The page will now reload.');
              window.location.reload();
            }
          });
        }
        importInput.value = '';
      });
    }

    // Reset data
    var resetBtns = document.querySelectorAll('.btn-reset-data');
    resetBtns.forEach(function (btn) {
      btn.addEventListener('click', function (e) {
        e.preventDefault();
        if (confirm('WARNING: This will permanently delete all your saved notes, assignments, and completed lessons on this browser. Have you exported a backup?\n\nClick OK to erase.')) {
          window.StorageEngine.resetAllData();
        }
      });
    });
  }

  /**
   * Auto-resize textareas as student types
   */
  function initAutoResizeTextareas() {
    var textareas = document.querySelectorAll('textarea');
    textareas.forEach(function (ta) {
      function adjust() {
        ta.style.height = 'auto';
        ta.style.height = Math.max(ta.scrollHeight, 80) + 'px';
      }
      ta.addEventListener('input', adjust);
      // Run once on load if it has content
      if (ta.value) {
        setTimeout(adjust, 50);
      }
    });
  }

  // DOM ready trigger
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initApp);
  } else {
    initApp();
  }
})(window, document);
