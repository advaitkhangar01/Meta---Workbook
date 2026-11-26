/**
 * META ADS 7-DAY LEARNER WORKBOOK — PROGRESS TRACKER
 * Handles day completion checkboxes, progress percentage calculations,
 * last-accessed navigation tracking, and dashboard metric calculations.
 */

(function (window) {
  'use strict';

  var TOTAL_DAYS = 7;

  var ProgressManager = {
    /**
     * Mark a day as complete or incomplete
     * @param {string} dayId e.g. 'day-01'
     * @param {boolean} isCompleted
     */
    setDayCompletion: function (dayId, isCompleted) {
      if (!window.StorageEngine) return;
      var state = window.StorageEngine.getState();
      state.progress.completedDays = state.progress.completedDays || [];

      var idx = state.progress.completedDays.indexOf(dayId);
      if (isCompleted && idx === -1) {
        state.progress.completedDays.push(dayId);
      } else if (!isCompleted && idx !== -1) {
        state.progress.completedDays.splice(idx, 1);
      }

      window.StorageEngine.saveState(state);
      this.updateAllProgressUI();
    },

    /**
     * Check if a day is completed
     */
    isDayCompleted: function (dayId) {
      if (!window.StorageEngine) return false;
      var state = window.StorageEngine.getState();
      var completed = state.progress.completedDays || [];
      return completed.indexOf(dayId) !== -1;
    },

    /**
     * Record last accessed lesson
     */
    recordVisit: function (dayId, title, relativeUrl) {
      if (!window.StorageEngine) return;
      var state = window.StorageEngine.getState();
      state.progress.lastAccessedId = dayId;
      state.progress.lastAccessedTitle = title;
      state.progress.lastAccessedUrl = relativeUrl;
      window.StorageEngine.saveState(state);
    },

    /**
     * Calculate summary metrics
     */
    getStats: function () {
      if (!window.StorageEngine) {
        return { completedCount: 0, percentage: 0, assignmentsCount: 0, pendingAssignments: 7 };
      }
      var state = window.StorageEngine.getState();
      var completed = state.progress.completedDays || [];
      var completedCount = completed.length;
      var percentage = Math.round((completedCount / TOTAL_DAYS) * 100);

      var submittedAssignments = 0;
      var assignments = state.assignments || {};
      for (var key in assignments) {
        if (assignments.hasOwnProperty(key) && assignments[key].trim().length > 10) {
          submittedAssignments++;
        }
      }

      var pending = Math.max(0, TOTAL_DAYS - submittedAssignments);

      return {
        completedCount: completedCount,
        totalDays: TOTAL_DAYS,
        percentage: percentage,
        submittedAssignments: submittedAssignments,
        pendingAssignments: pending,
        studentName: state.student.name || 'Student',
        batchName: state.student.batch || 'Self-Paced'
      };
    },

    /**
     * Sync progress UI elements across sidebar, hero, and dashboard
     */
    updateAllProgressUI: function () {
      var stats = this.getStats();

      // Sidebar progress bar
      var sidebarFill = document.getElementById('sidebar-progress-fill');
      if (sidebarFill) {
        sidebarFill.style.width = stats.percentage + '%';
      }
      var sidebarText = document.getElementById('sidebar-progress-text');
      if (sidebarText) {
        sidebarText.textContent = stats.completedCount + ' of ' + stats.totalDays + ' Days (' + stats.percentage + '%)';
      }

      // Sidebar student name
      var sidebarStudent = document.getElementById('sidebar-student-name');
      if (sidebarStudent) {
        sidebarStudent.textContent = stats.studentName;
      }

      // Sidebar completion badges for each day link
      for (var d = 1; d <= TOTAL_DAYS; d++) {
        var dayNum = d < 10 ? '0' + d : '' + d;
        var dayId = 'day-' + dayNum;
        var badge = document.getElementById('badge-' + dayId);
        if (badge) {
          if (this.isDayCompleted(dayId)) {
            badge.style.display = 'inline-block';
            badge.textContent = 'DONE';
          } else {
            badge.style.display = 'none';
          }
        }
      }

      // Dashboard cards if present
      var dashPercent = document.getElementById('dash-completion-percentage');
      if (dashPercent) dashPercent.textContent = stats.percentage + '%';

      var dashCompleted = document.getElementById('dash-completed-days');
      if (dashCompleted) dashCompleted.textContent = stats.completedCount + ' / ' + stats.totalDays;

      var dashPending = document.getElementById('dash-pending-assignments');
      if (dashPending) dashPending.textContent = stats.pendingAssignments;

      var dashSubmitted = document.getElementById('dash-submitted-assignments');
      if (dashSubmitted) dashSubmitted.textContent = stats.submittedAssignments;

      // Sync checkbox on current day page if present
      var dayCheckbox = document.getElementById('day-complete-checkbox');
      if (dayCheckbox) {
        var currentDayId = dayCheckbox.getAttribute('data-day-id');
        dayCheckbox.checked = this.isDayCompleted(currentDayId);
      }
    }
  };

  window.ProgressManager = ProgressManager;
})(window);
