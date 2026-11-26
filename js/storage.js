/**
 * META ADS 7-DAY LEARNER WORKBOOK — STORAGE ENGINE
 * Handles versioned LocalStorage persistence, debounced auto-save,
 * JSON export/import with validation, and readable text/markdown export.
 */

(function (window) {
  'use strict';

  var STORAGE_KEY = 'meta_ads_workbook_v1';
  var CURRENT_VERSION = 1;
  var debounceTimers = {};

  // Default clean state
  var defaultState = {
    version: CURRENT_VERSION,
    lastUpdated: new Date().toISOString(),
    student: {
      name: '',
      batch: '',
      goal: ''
    },
    progress: {
      completedDays: [],
      lastAccessedDay: 'day-01.html',
      lastAccessedTitle: 'Day 1: Digital Marketing Fundamentals'
    },
    notes: {},
    assignments: {},
    assessments: {}
  };

  var StorageEngine = {
    /**
     * Retrieve the entire stored state or fallback to default
     */
    getState: function () {
      try {
        var raw = localStorage.getItem(STORAGE_KEY);
        if (!raw) return JSON.parse(JSON.stringify(defaultState));
        var parsed = JSON.parse(raw);
        if (!parsed || typeof parsed !== 'object') {
          return JSON.parse(JSON.stringify(defaultState));
        }
        // Handle migration if version differs
        if (!parsed.version || parsed.version < CURRENT_VERSION) {
          parsed = this.migrate(parsed);
        }
        // Ensure required sub-objects exist
        parsed.student = parsed.student || {};
        parsed.progress = parsed.progress || { completedDays: [] };
        parsed.notes = parsed.notes || {};
        parsed.assignments = parsed.assignments || {};
        parsed.assessments = parsed.assessments || {};
        return parsed;
      } catch (err) {
        console.warn('[StorageEngine] Error loading state:', err);
        return JSON.parse(JSON.stringify(defaultState));
      }
    },

    /**
     * Commit full state to localStorage
     */
    saveState: function (state) {
      try {
        state.lastUpdated = new Date().toISOString();
        localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
        this.notifySaveStatus('saved');
        return true;
      } catch (err) {
        console.error('[StorageEngine] Save failed:', err);
        this.notifySaveStatus('error');
        return false;
      }
    },

    /**
     * Migrate previous storage schemas if needed
     */
    migrate: function (oldData) {
      var migrated = JSON.parse(JSON.stringify(defaultState));
      migrated.student = oldData.student || migrated.student;
      migrated.progress = oldData.progress || migrated.progress;
      migrated.notes = oldData.notes || migrated.notes;
      migrated.assignments = oldData.assignments || migrated.assignments;
      migrated.assessments = oldData.assessments || migrated.assessments;
      migrated.version = CURRENT_VERSION;
      return migrated;
    },

    /**
     * Save an individual field into notes, assignments, assessments, or student profile
     * @param {string} key Identifier
     * @param {string} value Text content
     * @param {string} category 'notes' | 'assignments' | 'assessments' | 'student'
     */
    setField: function (key, value, category) {
      category = category || 'notes';
      var state = this.getState();
      if (!state[category]) state[category] = {};
      state[category][key] = value;
      this.saveState(state);
    },

    /**
     * Retrieve an individual field
     */
    getField: function (key, category) {
      category = category || 'notes';
      var state = this.getState();
      if (state[category] && typeof state[category][key] !== 'undefined') {
        return state[category][key];
      }
      return '';
    },

    /**
     * Auto-save debounced handler for textareas and input elements
     */
    debounceSaveField: function (key, value, category, delayMs) {
      var self = this;
      delayMs = delayMs || 400;
      this.notifySaveStatus('saving');
      if (debounceTimers[key]) {
        clearTimeout(debounceTimers[key]);
      }
      debounceTimers[key] = setTimeout(function () {
        self.setField(key, value, category);
      }, delayMs);
    },

    /**
     * Update UI indicators when saving occurs
     */
    notifySaveStatus: function (status) {
      var pill = document.getElementById('save-status-indicator');
      if (!pill) return;

      if (status === 'saving') {
        pill.className = 'save-status-pill saving';
        pill.innerHTML = '<span class="save-dot"></span><span>Saving...</span>';
      } else if (status === 'saved') {
        pill.className = 'save-status-pill saved';
        pill.innerHTML = '<span class="save-dot"></span><span>Saved locally</span>';
        setTimeout(function () {
          if (pill.classList.contains('saved')) {
            pill.className = 'save-status-pill';
            pill.innerHTML = '<span class="save-dot"></span><span>Offline Ready</span>';
          }
        }, 3000);
      } else if (status === 'error') {
        pill.className = 'save-status-pill';
        pill.style.borderColor = 'var(--color-danger)';
        pill.innerHTML = '<span class="save-dot" style="background:var(--color-danger)"></span><span>Save failed</span>';
      }
    },

    /**
     * Export all student progress, notes, and profile as JSON file
     */
    exportJSON: function () {
      var state = this.getState();
      var jsonStr = JSON.stringify(state, null, 2);
      var blob = new Blob([jsonStr], { type: 'application/json' });
      var url = URL.createObjectURL(blob);
      var a = document.createElement('a');
      var dateStr = new Date().toISOString().split('T')[0];
      a.href = url;
      a.download = 'meta-ads-workbook-backup-' + dateStr + '.json';
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(url);
    },

    /**
     * Import JSON file and restore state after validation
     */
    importJSON: function (file, callback) {
      var self = this;
      var reader = new FileReader();
      reader.onload = function (e) {
        try {
          var parsed = JSON.parse(e.target.result);
          if (!parsed || typeof parsed !== 'object') {
            throw new Error('Invalid JSON format');
          }
          if (typeof parsed.version === 'undefined') {
            throw new Error('Missing workbook schema version');
          }
          // Validate structure
          var cleanState = self.migrate(parsed);
          self.saveState(cleanState);
          if (typeof callback === 'function') callback(null, cleanState);
        } catch (err) {
          if (typeof callback === 'function') callback(err);
        }
      };
      reader.readAsText(file);
    },

    /**
     * Generate and download readable Markdown/Text of all student notes and assignments
     */
    exportReadableText: function () {
      var state = this.getState();
      var studentName = state.student.name || 'Anonymous Student';
      var lines = [];

      lines.push('================================================================');
      lines.push('META ADS 7-DAY LEARNER WORKBOOK — STUDENT NOTES & ASSIGNMENTS');
      lines.push('Student: ' + studentName);
      lines.push('Batch/Cohort: ' + (state.student.batch || 'Self-paced'));
      lines.push('Export Date: ' + new Date().toLocaleString());
      lines.push('Completed Days: ' + (state.progress.completedDays.join(', ') || 'None'));
      lines.push('================================================================\n');

      lines.push('## 1. LESSON NOTES BY TOPIC\n');
      var noteKeys = Object.keys(state.notes || {}).sort();
      if (noteKeys.length === 0) {
        lines.push('(No topic notes entered yet)\n');
      } else {
        noteKeys.forEach(function (k) {
          lines.push('### Topic: ' + k);
          lines.push(state.notes[k]);
          lines.push('');
        });
      }

      lines.push('\n## 2. PRACTICAL ASSIGNMENTS\n');
      var assignmentKeys = Object.keys(state.assignments || {}).sort();
      if (assignmentKeys.length === 0) {
        lines.push('(No assignment submissions entered yet)\n');
      } else {
        assignmentKeys.forEach(function (k) {
          lines.push('### Assignment: ' + k);
          lines.push(state.assignments[k]);
          lines.push('');
        });
      }

      lines.push('\n## 3. FINAL ASSESSMENT\n');
      var assessmentKeys = Object.keys(state.assessments || {}).sort();
      if (assessmentKeys.length === 0) {
        lines.push('(Final assessment not completed yet)\n');
      } else {
        assessmentKeys.forEach(function (k) {
          lines.push('### ' + k);
          lines.push(state.assessments[k]);
          lines.push('');
        });
      }

      var textContent = lines.join('\n');
      var blob = new Blob([textContent], { type: 'text/markdown;charset=utf-8' });
      var url = URL.createObjectURL(blob);
      var a = document.createElement('a');
      a.href = url;
      a.download = 'meta-ads-student-notes-' + (studentName.replace(/\s+/g, '-').toLowerCase()) + '.md';
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(url);
    },

    /**
     * Clear all student data with confirmation
     */
    resetAllData: function () {
      localStorage.removeItem(STORAGE_KEY);
      window.location.reload();
    }
  };

  window.StorageEngine = StorageEngine;
})(window);
