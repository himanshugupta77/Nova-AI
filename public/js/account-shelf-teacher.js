(function (root) {
  const LS_KEY = 'nova_ai_user_state_v1';

  function esc(str) {
    return String(str ?? '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function loadLocal() {
    try {
      const raw = localStorage.getItem(LS_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        return {
          recentIds: Array.isArray(parsed.recentIds) ? parsed.recentIds : [],
          progress: parsed.progress && typeof parsed.progress === 'object' ? parsed.progress : {},
          experiments: Array.isArray(parsed.experiments) ? parsed.experiments : [],
          quizzes: Array.isArray(parsed.quizzes) ? parsed.quizzes : [],
          joinedAssignments: Array.isArray(parsed.joinedAssignments) ? parsed.joinedAssignments : [],
          completedObjectives: parsed.completedObjectives && typeof parsed.completedObjectives === 'object' ? parsed.completedObjectives : {},
          streakDays: Number(parsed.streakDays) || 0,
          lastActiveDate: parsed.lastActiveDate || new Date().toISOString().slice(0, 10)
        };
      }
    } catch {}
    return {
      recentIds: [],
      progress: {},
      experiments: [],
      quizzes: [],
      joinedAssignments: [],
      completedObjectives: {},
      streakDays: 0,
      lastActiveDate: new Date().toISOString().slice(0, 10)
    };
  }

  const state = loadLocal();
  let currentUser = null;
  let gamificationDashboard = null;
  let gamificationNotifications = [];
  let teacherAssignments = [];
  let selectedAssignmentId = null;

  function saveLocal() {
    try {
      localStorage.setItem(LS_KEY, JSON.stringify(state));
    } catch {}
  }

  function computeCompletionPct(p) {
    if (!p) return 0;
    let pct = 0;
    if (p.viewedIntro) pct += 25;
    if (p.ranSimulation) pct += 35;
    if (p.challengeCompleted) pct += 20;
    if (p.quizPassed) pct += 20;
    return pct;
  }

  async function api(path, opts = {}) {
    const res = await fetch(path, {
      credentials: 'same-origin',
      headers: { 'Content-Type': 'application/json', ...(opts.headers || {}) },
      ...opts
    });
    const data = await res.json().catch(() => ({}));
    if (!res.ok) {
      throw new Error(data.error || `HTTP ${res.status}`);
    }
    return data;
  }

  function updateAuthButton() {
    const btn = document.getElementById('authOpenBtn');
    const teacherBtn = document.getElementById('teacherOpenBtn');
    if (btn) {
      if (currentUser) {
        const first = (currentUser.name || 'Account').split(/\s+/)[0];
        btn.textContent = `${first} (${currentUser.role === 'TEACHER' ? 'Teacher' : 'Student'})`;
      } else {
        btn.textContent = 'Sign In';
      }
    }
    if (teacherBtn) {
      teacherBtn.textContent = currentUser?.role === 'TEACHER' ? 'Teacher Studio' : 'Assignments';
    }
  }

  function setBackdropOpen(id, open) {
    const el = document.getElementById(id);
    if (!el) return;
    el.classList.toggle('open', open);
    el.setAttribute('aria-hidden', open ? 'false' : 'true');
    const anyOpen = ['shelfModalBackdrop', 'authModalBackdrop', 'teacherModalBackdrop', 'gamificationModalBackdrop']
      .some(mid => document.getElementById(mid)?.classList.contains('open'));
    root.__novaOverlayOpen = anyOpen || document.getElementById('simWorkspace')?.classList.contains('open');
    document.body.classList.toggle('overlay-open', Boolean(root.__novaOverlayOpen));
  }

  async function hydrateFromServer() {
    try {
      const me = await api('/api/auth/me');
      currentUser = me.user || null;
      updateAuthButton();
      if (!currentUser) return;

      const dash = await api('/api/dashboard');
      if (Array.isArray(dash.shelfBookIds)) {
        const mergedShelf = [...new Set([...(root.NovaLibrary?.getShelfIds() || []), ...dash.shelfBookIds])];
        root.NovaLibrary?.setShelfIds(mergedShelf);
        // Push any local-only shelf items
        if (mergedShelf.length > dash.shelfBookIds.length) {
          await api('/api/shelf/sync', { method: 'POST', body: JSON.stringify({ bookIds: mergedShelf }) }).catch(() => {});
        }
      }
      if (Array.isArray(dash.progress)) {
        dash.progress.forEach(p => {
          state.progress[p.bookId] = {
            viewedIntro: Boolean(state.progress[p.bookId]?.viewedIntro || p.viewedIntro),
            ranSimulation: Boolean(state.progress[p.bookId]?.ranSimulation || p.ranSimulation),
            challengeCompleted: Boolean(state.progress[p.bookId]?.challengeCompleted || p.challengeCompleted),
            quizPassed: Boolean(state.progress[p.bookId]?.quizPassed || p.quizPassed)
          };
        });
      }
      if (Array.isArray(dash.experiments)) {
        const seen = new Set(dash.experiments.map(e => e.id));
        const localOnly = state.experiments.filter(e => !seen.has(e.id));
        state.experiments = [...dash.experiments, ...localOnly].slice(0, 60);
      }
      if (Array.isArray(dash.quizzes)) {
        state.quizzes = dash.quizzes;
      }
      if (Array.isArray(dash.joinedAssignments)) {
        state.joinedAssignments = dash.joinedAssignments;
      }
      if (dash.gamification && currentUser.role === 'STUDENT') {
        gamificationDashboard = dash.gamification;
        state.completedObjectives = dash.gamification.completedObjectives || {};
        state.streakDays = dash.gamification.profile.currentStreak;
      }
      saveLocal();
    } catch {
      currentUser = null;
      updateAuthButton();
    }
  }

  // Expose hooks required by index.html & workspace.js
  root.NovaLibraryHooks = {
    onOpenBook(book) {
      if (!book) return;
      state.recentIds = [book.id, ...state.recentIds.filter(x => x !== book.id)].slice(0, 20);
      const prev = state.progress[book.id] || {};
      state.progress[book.id] = { ...prev, viewedIntro: true };
      saveLocal();
      if (currentUser) {
        api('/api/progress', {
          method: 'POST',
          body: JSON.stringify({ bookId: book.id, viewedIntro: true })
        }).catch(() => {});
      }
    },

    onShelfToggle(bookId, isSaved) {
      if (!currentUser) return;
      if (isSaved) {
        api('/api/shelf', { method: 'POST', body: JSON.stringify({ bookId }) }).catch(() => {});
      } else {
        api(`/api/shelf/${encodeURIComponent(bookId)}`, { method: 'DELETE' }).catch(() => {});
      }
    },

    onRecordProgress(bookId, patch) {
      if (!bookId || !patch) return;
      const prev = state.progress[bookId] || {};
      state.progress[bookId] = { ...prev, ...patch };
      saveLocal();
      if (currentUser) {
        api('/api/progress', {
          method: 'POST',
          body: JSON.stringify({ bookId, ...patch })
        }).catch(() => {});
      }
    },

    async onSaveExperiment(entry) {
      state.experiments.unshift(entry);
      if (state.experiments.length > 60) state.experiments.length = 60;
      if (entry.challengePassed) {
        const prev = state.progress[entry.bookId] || {};
        state.progress[entry.bookId] = { ...prev, ranSimulation: true, challengeCompleted: true };
      }
      saveLocal();
      if (currentUser) {
        try {
          const saved = await api('/api/experiments', { method: 'POST', body: JSON.stringify(entry) });
          entry.id = saved.id || entry.id;
          if (currentUser.role === 'STUDENT') {
            await refreshGamification();
            announceRewards(saved);
          }
          saveLocal();
          return saved;
        } catch (error) {
          root.NovaLibrary?.showToast(error.message || 'Could not save this experiment snapshot');
          return null;
        }
      }
      root.NovaLibrary?.showToast('Saved locally. Sign in to sync this experiment and earn XP.');
      return { localOnly: true };
    },

    async onSaveQuiz(attempt) {
      if (currentUser) {
        const result = await api('/api/quizzes/attempt', { method: 'POST', body: JSON.stringify(attempt) });
        const saved = { ...attempt, score: result.score, totalQuestions: result.totalQuestions, timestamp: new Date().toISOString() };
        state.quizzes.unshift(saved);
        if (state.quizzes.length > 60) state.quizzes.length = 60;
        if (currentUser.role === 'STUDENT') {
          const prev = state.progress[attempt.bookId] || {};
          state.progress[attempt.bookId] = { ...prev, quizPassed: Boolean(prev.quizPassed || result.passed) };
          await refreshGamification();
          announceRewards(result);
        }
        saveLocal();
        return result;
      }
      state.quizzes.unshift(attempt);
      if (state.quizzes.length > 60) state.quizzes.length = 60;
      saveLocal();
      return { score: attempt.score, totalQuestions: attempt.totalQuestions, passed: attempt.score / Math.max(1, attempt.totalQuestions) >= 0.6, rewards: [] };
    },

    async completeObjective(bookId, objectiveIndex) {
      if (!state.completedObjectives[bookId]) state.completedObjectives[bookId] = [];
      if (state.completedObjectives[bookId].includes(objectiveIndex)) return { completed: false, alreadyCompleted: true, rewards: [] };
      if (currentUser?.role === 'STUDENT') {
        const result = await api('/api/objectives/complete', { method: 'POST', body: JSON.stringify({ bookId, objectiveIndex }) });
        state.completedObjectives[bookId] = result.objectiveIndices || [...state.completedObjectives[bookId], objectiveIndex];
        await refreshGamification();
        announceRewards(result);
        saveLocal();
        return result;
      }
      state.completedObjectives[bookId].push(objectiveIndex);
      saveLocal();
      return { completed: true, localOnly: true, rewards: [] };
    },

    getExperiments(bookId) {
      return state.experiments.filter(e => e.bookId === bookId);
    },

    getCompletedObjectives(bookId) {
      return state.completedObjectives[bookId] || [];
    },

    hasStudentAccount() {
      return currentUser?.role === 'STUDENT';
    },

    openShelfModal() {
      renderShelfModal();
      setBackdropOpen('shelfModalBackdrop', true);
    },

    openGamificationDashboard() {
      openGamificationDashboard();
    }
  };

  async function refreshGamification() {
    const data = await api('/api/gamification/dashboard');
    gamificationDashboard = data.dashboard;
    gamificationNotifications = data.dashboard.notificationCount
      ? (await api('/api/gamification/notifications?limit=8')).notifications
      : [];
    state.completedObjectives = data.dashboard.completedObjectives || {};
    state.streakDays = data.dashboard.profile.currentStreak;
    saveLocal();
    return data.dashboard;
  }

  function announceRewards(result) {
    if (gamificationDashboard?.profile?.notificationsEnabled === false) return;
    const rewards = result?.rewards || [];
    const unlocked = result?.unlocked || [];
    rewards.forEach(reward => root.NovaLibrary?.showToast(`+${reward.xp} XP · ${reward.reason}`));
    unlocked.forEach(item => root.NovaLibrary?.showToast(`Achievement unlocked: ${item.title}`));
  }

  async function openGamificationDashboard(tab = 'overview') {
    const backdrop = document.getElementById('gamificationModalBackdrop');
    if (!backdrop) return;
    if (currentUser?.role === 'STUDENT') {
      try { await refreshGamification(); } catch (error) { root.NovaLibrary?.showToast(error.message); }
    }
    renderGamificationModal(tab);
    setBackdropOpen('gamificationModalBackdrop', true);
  }

  function renderGamificationModal(tab = 'overview', leaderboardData = null, notifications = gamificationNotifications) {
    const backdrop = document.getElementById('gamificationModalBackdrop');
    if (!backdrop) return;
    const isStudent = currentUser?.role === 'STUDENT';
    const dashboard = gamificationDashboard;
    const profile = dashboard?.profile;
    const cat = root.NOVA_CATALOG;
    const subjects = cat?.SUBJECTS || [];
    const cohorts = dashboard?.cohorts || [];

    let body = '';
    if (!isStudent) {
      body = `<div class="edu-card gamification-signin">
        <div class="gamification-orb">✦</div>
        <h2>Track your NOVA learning journey</h2>
        <p>Sign in with a student account to collect XP from completed learning objectives, quizzes and experiment snapshots. Only students who opt in appear on public rankings.</p>
        <button id="gamificationSignInBtn" class="ws-btn-sm primary" type="button">Sign In or Create Account</button>
      </div>`;
    } else if (tab === 'leaderboard') {
      const period = leaderboardData?.period || 'weekly';
      const entries = leaderboardData?.entries || [];
      const rows = entries.map((entry, index) => `
        <div class="leaderboard-row ${entry.userId === currentUser.id ? 'is-you' : ''}">
          <span class="leaderboard-place">${entry.position || index + 1}</span>
          <span class="leaderboard-avatar">${esc(entry.avatar)}</span>
          <span class="leaderboard-person"><strong>${esc(entry.displayName)}</strong><small>Level ${entry.level} · ${esc(entry.rankTitle)}</small></span>
          <span class="leaderboard-xp">${Number(entry.xp).toLocaleString()} XP</span>
        </div>`).join('');
      const current = leaderboardData?.currentEntry;
      body = `
        <form id="leaderboardFilterForm" class="leaderboard-filters">
          <label>Ranking<select name="period" id="leaderboardPeriod">
            <option value="weekly" ${period === 'weekly' ? 'selected' : ''}>This week</option>
            <option value="all-time" ${period === 'all-time' ? 'selected' : ''}>All time</option>
            <option value="subject" ${period === 'subject' ? 'selected' : ''}>By subject</option>
            <option value="class" ${period === 'class' ? 'selected' : ''} ${cohorts.length ? '' : 'disabled'}>My class or assignment</option>
          </select></label>
          <label>Subject<select name="subject" id="leaderboardSubject">${subjects.map(item => `<option value="${esc(item.name)}" ${leaderboardData?.subject === item.name ? 'selected' : ''}>${esc(item.name)}</option>`).join('')}</select></label>
          <label>Class<select name="assignmentId" id="leaderboardClass">${cohorts.length ? cohorts.map(item => `<option value="${esc(item.id)}" ${leaderboardData?.assignmentId === item.id ? 'selected' : ''}>${esc(item.title)}</option>`).join('') : '<option value="">Join an assignment to use class rankings</option>'}</select></label>
          <label class="leaderboard-search">Search display names<input name="search" value="${esc(leaderboardData?.search || '')}" maxlength="48" placeholder="Find a student" /></label>
          <button class="ws-btn-sm primary" type="submit">Show rankings</button>
        </form>
        <div class="leaderboard-caption">${period === 'weekly' ? `Week of ${esc(leaderboardData?.weekStart || '')} · ${esc(leaderboardData?.timezone || '')}` : period === 'subject' ? `Subject: ${esc(leaderboardData?.subject || '')}` : period === 'class' ? `Class: ${esc(leaderboardData?.cohortName || '')}` : 'Lifetime XP'} · rankings include students who opted in</div>
        ${current ? `<div class="leaderboard-self"><strong>Your rank: #${current.position}</strong><span>${Number(current.xp).toLocaleString()} XP${leaderboardData.xpToNextPosition ? ` · ${leaderboardData.xpToNextPosition} XP to the next position` : ''}</span></div>` : '<div class="leaderboard-self">Your profile is hidden until you opt in under Settings.</div>'}
        <div class="leaderboard-list">${rows || '<div class="gamification-empty">No opted-in students have earned XP for this ranking yet.</div>'}</div>
        <div class="leaderboard-footer"><span>${leaderboardData ? `${leaderboardData.total} students · page ${leaderboardData.page} of ${Math.max(1, Math.ceil(leaderboardData.total / leaderboardData.limit))}` : 'Choose a ranking to load current results.'}</span>${leaderboardData?.total > leaderboardData?.limit ? `<div class="leaderboard-pages"><button id="leaderboardPrevBtn" class="ws-btn-sm" type="button" ${leaderboardData.page <= 1 ? 'disabled' : ''}>Previous</button><button id="leaderboardNextBtn" class="ws-btn-sm" type="button" ${leaderboardData.page >= Math.ceil(leaderboardData.total / leaderboardData.limit) ? 'disabled' : ''}>Next</button></div>` : ''}</div>
      `;
    } else if (tab === 'settings') {
      const zones = [...new Set([profile?.timezone, Intl.DateTimeFormat().resolvedOptions().timeZone, 'UTC', 'America/New_York', 'Europe/London', 'Asia/Kolkata', 'Asia/Singapore', 'Australia/Sydney'].filter(Boolean))];
      body = `
        <form id="gamificationSettingsForm" class="gamification-settings">
          <div class="edu-card"><h3>Public student profile</h3><p>Your email is never shown in rankings. Select a display name and opt in only if you want your XP rank to be visible to other signed-in students.</p>
            <label>Display name<input name="publicName" maxlength="32" minlength="2" value="${esc(profile?.publicName || currentUser.name)}" /></label>
            <label>Avatar<select name="avatar">${['🚀', '🧪', '🧠', '🔭', '⚡', '🌱', '📐', '🧬', '🌟', '🛰️'].map(icon => `<option value="${icon}" ${profile?.avatar === icon ? 'selected' : ''}>${icon}</option>`).join('')}</select></label>
            <label class="gamification-check"><input type="checkbox" name="leaderboardOptIn" ${profile?.leaderboardOptIn ? 'checked' : ''} /> Show my display name and XP in rankings</label>
          </div>
          <div class="edu-card"><h3>Learning day and reminders</h3><p>Your streak and daily goal use this timezone. Rewards and milestone notices are stored in your account.</p>
            <label>Timezone<select name="timezone">${zones.map(zone => `<option value="${esc(zone)}" ${profile?.timezone === zone ? 'selected' : ''}>${esc(zone)}</option>`).join('')}</select></label>
            <label class="gamification-check"><input type="checkbox" name="notificationsEnabled" ${profile?.notificationsEnabled ? 'checked' : ''} /> Show reward and achievement notifications</label>
          </div>
          <button class="ws-btn-sm primary" type="submit">Save Preferences</button>
          <span id="gamificationSettingsStatus" role="status"></span>
        </form>`;
    } else {
      const levelPct = Math.round((profile?.levelProgress || 0) * 100);
      const achievementCards = (dashboard?.achievements || []).map(item => `
        <div class="achievement-card ${item.unlocked ? 'is-unlocked' : ''}" title="${esc(item.description)}">
          <span class="achievement-icon">${esc(item.icon)}</span><strong>${esc(item.title)}</strong>
          <small>${item.unlocked ? `Unlocked · +${item.xpReward} XP` : `${Number(item.progress).toLocaleString()} / ${Number(item.target).toLocaleString()} · +${item.xpReward} XP`}</small>
          <span class="achievement-bar"><i style="width:${item.target ? Math.min(100, item.progress / item.target * 100) : 0}%"></i></span>
        </div>`).join('');
      const rewards = (dashboard?.recentRewards || []).map(item => `
        <div class="reward-row"><span>+${item.xp} XP</span><strong>${esc(item.reason)}</strong><small>${new Date(item.createdAt).toLocaleDateString()}</small></div>`).join('');
      const dayDots = (dashboard?.weekCalendar || []).map(day => `<span class="streak-day ${day.active ? 'active' : ''} ${day.isToday ? 'today' : ''}" title="${esc(day.date)}">${new Date(`${day.date}T12:00:00`).toLocaleDateString(undefined, { weekday: 'short' }).slice(0, 1)}</span>`).join('');
      const notificationList = notifications.length ? notifications.map(item => `<div class="reward-row"><span class="notification-kind">${esc(item.type)}</span><strong>${esc(item.title)}</strong><small>${esc(item.body)}</small></div>`).join('') : '';
      body = `
        <section class="gamification-hero">
          <div class="gamification-level"><span class="gamification-orb">${esc(profile?.avatar || '🚀')}</span><div><small>LEVEL ${profile?.level || 1} · ${esc(profile?.rankTitle || 'Beginner')}</small><h2>${Number(profile?.xpTotal || 0).toLocaleString()} <span>XP</span></h2><div class="level-track"><i style="width:${levelPct}%"></i></div><small>${profile?.nextLevelTitle ? `${Math.max(0, profile.nextLevelXp - profile.xpTotal)} XP to ${esc(profile.nextLevelTitle)}` : 'Top rank reached'}</small></div></div>
          <div class="gamification-streak"><strong>🔥 ${profile?.currentStreak || 0} day${profile?.currentStreak === 1 ? '' : 's'}</strong><span>current streak · best ${profile?.longestStreak || 0}</span><div class="streak-week">${dayDots}</div></div>
          <div class="gamification-goal"><small>TODAY'S GOAL</small><strong>${dashboard?.dailyGoal?.progress || 0} / ${dashboard?.dailyGoal?.target || 3}</strong><span>${dashboard?.dailyGoal?.completed ? 'Complete · +15 XP earned' : 'Complete 3 learning activities'}</span><div class="level-track"><i style="width:${Math.min(100, (dashboard?.dailyGoal?.progress || 0) / (dashboard?.dailyGoal?.target || 3) * 100)}%"></i></div></div>
        </section>
        <section class="gamification-stats">
          <div><small>Objectives</small><strong>${dashboard?.stats?.objectives || 0}</strong></div><div><small>Books completed</small><strong>${dashboard?.stats?.booksCompleted || 0}</strong></div><div><small>Quizzes</small><strong>${dashboard?.stats?.quizBooks || 0}</strong></div><div><small>This week</small><strong>${Number(profile?.currentWeekXp || 0).toLocaleString()} XP</strong></div>
        </section>
        <div class="gamification-columns"><section><div class="gamification-section-head"><div><h3>Achievements</h3><p>Earned through verified learning activities.</p></div><span>${(dashboard?.achievements || []).filter(x => x.unlocked).length} / ${(dashboard?.achievements || []).length}</span></div><div class="achievement-grid">${achievementCards}</div></section>
          <section><div class="gamification-section-head"><div><h3>Recent rewards</h3><p>Your XP history</p></div></div><div class="reward-list">${rewards || '<div class="gamification-empty">Complete an objective, quiz or experiment to start your XP history.</div>'}</div>
          ${dashboard?.notificationCount ? `<div class="gamification-section-head notification-head"><div><h3>Updates</h3><p>${dashboard.notificationCount} unread</p></div><button id="markNotificationsReadBtn" class="ws-btn-sm" type="button">Mark read</button></div><div class="reward-list">${notificationList || '<div class="gamification-empty">Reward updates will appear here.</div>'}</div>` : ''}</section></div>
        <p class="gamification-footnote">XP is awarded once per verified activity. Opening a book or refreshing the page does not change your streak.</p>
      `;
    }

    backdrop.innerHTML = `
      <div class="nova-modal gamification-modal" role="dialog" aria-modal="true" aria-label="Student Progress and Leaderboards">
        <div class="nova-modal-head"><div><div class="nova-modal-title">NOVA Student Progress</div><div class="gamification-subtitle">XP, streaks, achievements and opt-in rankings</div></div><button id="closeGamificationModalBtn" class="ws-btn-sm" type="button">Close</button></div>
        ${isStudent ? `<nav class="gamification-tabs"><button data-gam-tab="overview" class="${tab === 'overview' ? 'active' : ''}">Overview</button><button data-gam-tab="leaderboard" class="${tab === 'leaderboard' ? 'active' : ''}">Leaderboards</button><button data-gam-tab="settings" class="${tab === 'settings' ? 'active' : ''}">Privacy &amp; Settings</button></nav>` : ''}
        <div class="nova-modal-body gamification-body">${body}</div>
      </div>`;

    backdrop.querySelector('#closeGamificationModalBtn')?.addEventListener('click', () => setBackdropOpen('gamificationModalBackdrop', false));
    backdrop.querySelectorAll('[data-gam-tab]').forEach(button => button.addEventListener('click', async () => {
      const nextTab = button.dataset.gamTab;
      if (nextTab === 'leaderboard') {
        renderGamificationModal('leaderboard');
        return loadLeaderboard();
      }
      renderGamificationModal(nextTab);
    }));
    backdrop.querySelector('#gamificationSignInBtn')?.addEventListener('click', () => {
      setBackdropOpen('gamificationModalBackdrop', false);
      renderAuthModal('login'); setBackdropOpen('authModalBackdrop', true);
    });
    backdrop.querySelector('#leaderboardFilterForm')?.addEventListener('submit', async event => {
      event.preventDefault(); await loadLeaderboard(1);
    });
    backdrop.querySelector('#leaderboardPrevBtn')?.addEventListener('click', () => loadLeaderboard(Math.max(1, Number(leaderboardData?.page || 1) - 1)));
    backdrop.querySelector('#leaderboardNextBtn')?.addEventListener('click', () => loadLeaderboard(Number(leaderboardData?.page || 1) + 1));
    backdrop.querySelector('#gamificationSettingsForm')?.addEventListener('submit', async event => {
      event.preventDefault();
      const form = event.currentTarget;
      const status = backdrop.querySelector('#gamificationSettingsStatus');
      try {
        await api('/api/gamification/preferences', { method: 'POST', body: JSON.stringify({
          publicName: form.elements.publicName.value, avatar: form.elements.avatar.value,
          timezone: form.elements.timezone.value, leaderboardOptIn: form.elements.leaderboardOptIn.checked,
          notificationsEnabled: form.elements.notificationsEnabled.checked
        }) });
        await refreshGamification();
        renderGamificationModal('settings');
        backdrop.querySelector('#gamificationSettingsStatus').textContent = 'Preferences saved.';
      } catch (error) { if (status) status.textContent = error.message; }
    });
    backdrop.querySelector('#markNotificationsReadBtn')?.addEventListener('click', async () => {
      await api('/api/gamification/notifications/read', { method: 'POST', body: JSON.stringify({}) });
      await refreshGamification(); renderGamificationModal('overview');
    });
  }

  async function loadLeaderboard(page = 1) {
    const backdrop = document.getElementById('gamificationModalBackdrop');
    const form = backdrop?.querySelector('#leaderboardFilterForm');
    if (!form) return;
    const formData = new FormData(form);
    const params = new URLSearchParams();
    for (const [key, value] of formData.entries()) if (value) params.set(key, value);
    params.set('period', form.elements.period.value);
    params.set('page', String(page));
    try {
      const result = await api(`/api/leaderboard?${params.toString()}`);
      const resultWithFilters = { ...result, assignmentId: form.elements.assignmentId.value, search: form.elements.search.value };
      renderGamificationModal('leaderboard', resultWithFilters);
    } catch (error) {
      root.NovaLibrary?.showToast(error.message || 'Unable to load rankings');
    }
  }

  function renderShelfModal() {
    const backdrop = document.getElementById('shelfModalBackdrop');
    if (!backdrop) return;
    const cat = root.NOVA_CATALOG;
    const shelfIds = root.NovaLibrary ? root.NovaLibrary.getShelfIds() : [];
    const progEntries = Object.entries(state.progress);
    const completedSims = progEntries.filter(([, p]) => p.ranSimulation).length;
    const quizzesPassed = state.quizzes.filter(q => q.totalQuestions > 0 && (q.score / q.totalQuestions) >= 0.6).length;
    const avgProg = progEntries.length
      ? Math.round(progEntries.reduce((s, [, p]) => s + computeCompletionPct(p), 0) / progEntries.length)
      : 0;

    const savedBooksHtml = shelfIds.length
      ? shelfIds.map(id => {
          const b = cat?.getById(id);
          if (!b) return '';
          const pct = computeCompletionPct(state.progress[id]);
          return `
            <div style="display:flex;align-items:center;justify-content:space-between;gap:12px;padding:10px 12px;border:1px solid var(--line);border-radius:12px;background:var(--nova-subcard);color:var(--ink);">
              <div style="min-width:0;">
                <div style="font-size:14px;text-transform:uppercase;letter-spacing:.06em;color:var(--mute);">${esc(b.subjectName)} · ${esc(b.difficulty)} · ${pct}% complete</div>
                <div style="font-weight:600;font-size:14px;">${esc(b.title)}</div>
              </div>
              <div style="display:flex;gap:8px;flex-shrink:0;">
                <button class="ws-btn-sm primary" type="button" data-launch-sim="${esc(b.id)}">Explore Simulation</button>
                <button class="ws-btn-sm" type="button" data-remove-shelf="${esc(b.id)}">Remove</button>
              </div>
            </div>
          `;
        }).join('')
      : `<p style="color:var(--mute);font-size:14px;">No simulation books saved yet. Open any book and choose "Save to My Learning Shelf".</p>`;

    const recentHtml = state.recentIds.slice(0, 8).map(id => {
      const b = cat?.getById(id);
      if (!b) return '';
      const pct = computeCompletionPct(state.progress[id]);
      return `
        <button type="button" class="ws-btn-sm" data-launch-sim="${esc(b.id)}" style="height:auto;padding:8px 12px;text-align:left;">
          <strong>${esc(b.title)}</strong> <span style="opacity:.7;">(${esc(b.subjectName)} · ${pct}%)</span>
        </button>
      `;
    }).join('');

    const expHtml = state.experiments.slice(0, 10).map(e => `
      <div style="padding:10px 12px;border:1px solid var(--line);border-radius:10px;background:var(--nova-subcard);color:var(--ink);">
        <div style="display:flex;justify-content:space-between;font-size:14px;color:var(--mute);margin-bottom:4px;">
          <span><strong>${esc(e.title)}</strong> (${esc(e.subjectName)})</span>
          <span>${new Date(e.timestamp).toLocaleString()}</span>
        </div>
        <div style="font-size:14px;">${(e.metrics || []).map(m => `${esc(m.label)}: <strong>${esc(m.value)}</strong>`).join(' · ')} ${e.challengePassed ? '· <strong style="color:var(--nova-pass);">Challenge ✓</strong>' : ''}</div>
      </div>
    `).join('');

    const quizHtml = state.quizzes.slice(0, 8).map(q => {
      const pct = Math.round((q.score / Math.max(1, q.totalQuestions)) * 100);
      return `<div style="display:flex;justify-content:space-between;padding:8px 12px;border:1px solid var(--line);border-radius:10px;background:var(--nova-subcard);color:var(--ink);font-size:14px;">
        <span><strong>${esc(q.title)}</strong> (${esc(q.subjectName)})</span>
        <span>${q.score}/${q.totalQuestions} (${pct}%)</span>
      </div>`;
    }).join('');

    backdrop.innerHTML = `
      <div class="nova-modal" role="dialog" aria-modal="true" aria-label="My Learning Shelf Overview">
        <div class="nova-modal-head">
          <div>
            <div class="nova-modal-title">My Learning Shelf &amp; Study Progress</div>
            <div style="font-size:14px;color:var(--mute);">${currentUser ? `Synced as ${esc(currentUser.name)} (${esc(currentUser.email)})` : 'Guest mode (stored locally in browser — Sign In to sync across sessions)'}</div>
          </div>
          <button id="closeShelfModalBtn" class="ws-btn-sm" type="button">Close</button>
        </div>
        <div class="nova-modal-body">
          <div class="shelf-stats-row">
            <div class="edu-card"><h3>Saved Books</h3><div style="font-size:22px;font-weight:700;">${shelfIds.length}</div></div>
            <div class="edu-card"><h3>Sims Explored</h3><div style="font-size:22px;font-weight:700;">${completedSims} / 128</div></div>
            <div class="edu-card"><h3>Quizzes Passed</h3><div style="font-size:22px;font-weight:700;">${quizzesPassed}</div></div>
            <div class="edu-card"><h3>Study Streak</h3><div style="font-size:22px;font-weight:700;">${currentUser?.role === 'STUDENT' ? `${gamificationDashboard?.profile.currentStreak || 0} days` : 'Sign in'} · ${avgProg}% avg</div></div>
          </div>

          <div class="shelf-gamification-card">
            <div><small>STUDENT PROGRESS</small><strong>${currentUser?.role === 'STUDENT' ? `${Number(gamificationDashboard?.profile.xpTotal || 0).toLocaleString()} XP · Level ${gamificationDashboard?.profile.level || 1} ${esc(gamificationDashboard?.profile.rankTitle || 'Beginner')}` : 'Sign in with a student account to start earning XP'}</strong><span>${currentUser?.role === 'STUDENT' ? `${(gamificationDashboard?.achievements || []).filter(item => item.unlocked).length} achievements earned · ${gamificationDashboard?.dailyGoal.progress || 0}/${gamificationDashboard?.dailyGoal.target || 3} activities today` : 'Opening books does not count as a learning streak.'}</span></div>
            <button id="openGamificationFromShelf" class="ws-btn-sm primary" type="button">XP, Achievements &amp; Rankings</button>
          </div>

          <div class="shelf-two-col" style="margin-top:14px;">
            <div>
              <h4 style="font-size:14px;text-transform:uppercase;letter-spacing:.08em;color:var(--mute);margin:0 0 8px;">Saved Simulation Books (${shelfIds.length})</h4>
              <div class="form-stack" style="margin-bottom:16px;">${savedBooksHtml}</div>
              ${recentHtml ? `<h4 style="font-size:14px;text-transform:uppercase;letter-spacing:.08em;color:var(--mute);margin:14px 0 8px;">Recently Opened</h4><div style="display:flex;flex-wrap:wrap;gap:8px;margin-bottom:16px;">${recentHtml}</div>` : ''}
            </div>
            <div>
              <h4 style="font-size:14px;text-transform:uppercase;letter-spacing:.08em;color:var(--mute);margin:0 0 8px;">Saved Experiment Snapshots (${state.experiments.length})</h4>
              <div class="form-stack" style="margin-bottom:16px;">${expHtml || '<p style="font-size:14px;color:var(--mute);">No experiment snapshots saved yet.</p>'}</div>
              <h4 style="font-size:14px;text-transform:uppercase;letter-spacing:.08em;color:var(--mute);margin:14px 0 8px;">Quiz Attempts (${state.quizzes.length})</h4>
              <div class="form-stack">${quizHtml || '<p style="font-size:14px;color:var(--mute);">No quiz attempts yet.</p>'}</div>
            </div>
          </div>
        </div>
      </div>
    `;

    backdrop.querySelector('#closeShelfModalBtn').addEventListener('click', () => setBackdropOpen('shelfModalBackdrop', false));
    backdrop.querySelector('#openGamificationFromShelf')?.addEventListener('click', () => {
      setBackdropOpen('shelfModalBackdrop', false);
      openGamificationDashboard();
    });
    backdrop.querySelectorAll('[data-launch-sim]').forEach(btn => {
      btn.addEventListener('click', () => {
        const id = btn.dataset.launchSim;
        setBackdropOpen('shelfModalBackdrop', false);
        root.NovaLibrary?.openSimById(id);
      });
    });
    backdrop.querySelectorAll('[data-remove-shelf]').forEach(btn => {
      btn.addEventListener('click', () => {
        const id = btn.dataset.removeShelf;
        const next = (root.NovaLibrary?.getShelfIds() || []).filter(x => x !== id);
        root.NovaLibrary?.setShelfIds(next);
        root.NovaLibraryHooks.onShelfToggle(id, false);
        renderShelfModal();
      });
    });
  }

  function renderAuthModal(mode = 'login', errorMsg = '') {
    const backdrop = document.getElementById('authModalBackdrop');
    if (!backdrop) return;

    if (currentUser) {
      backdrop.innerHTML = `
        <div class="nova-modal narrow" role="dialog" aria-modal="true" aria-label="Account Profile">
          <div class="nova-modal-head">
            <div class="nova-modal-title">Account Profile</div>
            <button id="closeAuthModalBtn" class="ws-btn-sm" type="button">Close</button>
          </div>
          <div class="nova-modal-body form-stack">
            <div class="edu-card">
              <h3>Signed In</h3>
              <p style="font-weight:600;font-size:16px;">${esc(currentUser.name)}</p>
              <p style="font-size:14px;color:var(--mute);">${esc(currentUser.email)} · Role: <strong>${esc(currentUser.role)}</strong></p>
            </div>
            <button id="logoutActionBtn" class="ws-btn-sm primary" type="button" style="height:40px;">Sign Out</button>
          </div>
        </div>
      `;
      backdrop.querySelector('#closeAuthModalBtn').addEventListener('click', () => setBackdropOpen('authModalBackdrop', false));
      backdrop.querySelector('#logoutActionBtn').addEventListener('click', async () => {
        await api('/api/auth/logout', { method: 'POST' }).catch(() => {});
        currentUser = null;
        updateAuthButton();
        setBackdropOpen('authModalBackdrop', false);
        root.NovaLibrary?.showToast('Signed out');
      });
      return;
    }

    backdrop.innerHTML = `
      <div class="nova-modal narrow" role="dialog" aria-modal="true" aria-label="NOVA AI Sign In">
        <div class="nova-modal-head">
          <div class="nova-modal-title">${mode === 'register' ? 'Create NOVA AI Account' : 'Sign In to NOVA AI'}</div>
          <button id="closeAuthModalBtn" class="ws-btn-sm" type="button">Close</button>
        </div>
        <div class="nova-modal-body">
          <div style="display:flex;gap:8px;margin-bottom:14px;">
            <button id="switchLoginTab" class="ws-btn-sm ${mode === 'login' ? 'primary' : ''}" type="button" style="flex:1;">Sign In</button>
            <button id="switchRegisterTab" class="ws-btn-sm ${mode === 'register' ? 'primary' : ''}" type="button" style="flex:1;">Create Account</button>
          </div>
          ${errorMsg ? `<div style="padding:8px 12px;border-radius:8px;background:rgba(255,78,66,.16);border:1px solid rgba(255,78,66,.35);color:#FFB4AA;font-size:14px;margin-bottom:10px;">${esc(errorMsg)}</div>` : ''}
          <form id="authSubmitForm" class="form-stack">
            ${mode === 'register' ? `
              <label class="form-field">Full Name
                <input id="authNameInp" type="text" required minlength="2" placeholder="Aarav Sharma" />
              </label>
              <label class="form-field">Account Role
                <select id="authRoleSel">
                  <option value="STUDENT">Student</option>
                  <option value="TEACHER">Teacher / Instructor</option>
                </select>
              </label>
            ` : ''}
            <label class="form-field">Email Address
              <input id="authEmailInp" type="email" required placeholder="student@nova.edu" />
            </label>
            <label class="form-field">Password
              <input id="authPassInp" type="password" required minlength="6" placeholder="Minimum 6 characters" />
            </label>
            <button class="ws-btn-sm primary" type="submit" style="height:40px;margin-top:4px;">${mode === 'register' ? 'Register & Sync Progress' : 'Sign In'}</button>
          </form>
        </div>
      </div>
    `;

    backdrop.querySelector('#closeAuthModalBtn').addEventListener('click', () => setBackdropOpen('authModalBackdrop', false));
    backdrop.querySelector('#switchLoginTab').addEventListener('click', () => renderAuthModal('login'));
    backdrop.querySelector('#switchRegisterTab').addEventListener('click', () => renderAuthModal('register'));
    backdrop.querySelector('#authSubmitForm').addEventListener('submit', async (e) => {
      e.preventDefault();
      const email = document.getElementById('authEmailInp').value.trim();
      const password = document.getElementById('authPassInp').value;
      const payload = mode === 'register'
        ? {
            name: document.getElementById('authNameInp').value.trim(),
            role: document.getElementById('authRoleSel').value,
            email,
            password
          }
        : { email, password };
      try {
        const res = await api(mode === 'register' ? '/api/auth/register' : '/api/auth/login', {
          method: 'POST',
          body: JSON.stringify(payload)
        });
        currentUser = res.user;
        updateAuthButton();
        await hydrateFromServer();
        setBackdropOpen('authModalBackdrop', false);
        root.NovaLibrary?.showToast(`Welcome, ${currentUser.name}`);
      } catch (err) {
        renderAuthModal(mode, err.message);
      }
    });
  }

  async function renderTeacherModal(statusMsg = '') {
    const backdrop = document.getElementById('teacherModalBackdrop');
    if (!backdrop) return;
    const cat = root.NOVA_CATALOG;

    if (!currentUser || currentUser.role !== 'TEACHER') {
      // Student or Guest view: Join & Submit Assignments by Join Code
      let mySubs = state.joinedAssignments;
      if (currentUser) {
        try {
          const data = await api('/api/student/assignments');
          mySubs = data.assignments || [];
          state.joinedAssignments = mySubs;
          saveLocal();
        } catch {}
      }

      backdrop.innerHTML = `
        <div class="nova-modal" role="dialog" aria-modal="true" aria-label="Class Assignments">
          <div class="nova-modal-head">
            <div>
              <div class="nova-modal-title">Assignments &amp; Teacher Lab</div>
              <div style="font-size:14px;color:var(--mute);">${currentUser ? 'Student Assignment Portal' : 'Sign in to join class assignments or create assignments as a Teacher'}</div>
            </div>
            <div style="display:flex;gap:8px;">
              ${!currentUser ? `<button id="openAuthFromTeacherBtn" class="ws-btn-sm primary" type="button">Sign In / Register Teacher</button>` : ''}
              <button id="closeTeacherModalBtn" class="ws-btn-sm" type="button">Close</button>
            </div>
          </div>
          <div class="nova-modal-body form-stack">
            ${statusMsg ? `<div style="padding:8px 12px;border-radius:8px;background:rgba(57,255,136,.12);border:1px solid rgba(57,255,136,.3);color:var(--nova-pass);font-size:14px;">${esc(statusMsg)}</div>` : ''}
            <div class="edu-card">
              <h3>Join Assignment by Code</h3>
              ${currentUser ? `
                <form id="joinAssignForm" style="display:flex;gap:8px;margin-top:8px;">
                  <input id="joinCodeInput" type="text" required placeholder="Enter 6-char Join Code (e.g. PHY4K2)" style="flex:1;padding:8px 12px;border-radius:8px;border:1px solid var(--line);background:var(--nova-input-bg);color:var(--ink);text-transform:uppercase;" />
                  <button class="ws-btn-sm primary" type="submit">Join &amp; Load</button>
                </form>
              ` : `<p style="font-size:14px;color:var(--mute);">Please sign in with a Student or Teacher account to join assignments and submit simulation lab reports.</p>`}
            </div>
            <h4 style="font-size:14px;text-transform:uppercase;letter-spacing:.08em;color:var(--mute);margin-top:6px;">Joined Class Assignments (${mySubs.length})</h4>
            ${mySubs.length ? mySubs.map(a => {
              const b = cat?.getById(a.bookId);
              return `
                <div style="padding:12px;border:1px solid var(--line);border-radius:12px;background:var(--nova-subcard);color:var(--ink);">
                  <div style="display:flex;justify-content:space-between;align-items:center;gap:10px;flex-wrap:wrap;">
                    <div>
                      <div style="font-size:14px;color:var(--mute);">Code: <strong>${esc(a.joinCode)}</strong> · ${esc(b?.title || a.bookId)} · Status: <strong>${esc(a.status || 'JOINED')}</strong></div>
                      <div style="font-weight:600;font-size:14px;">${esc(a.title)}</div>
                      <p style="font-size:14px;color:var(--mute);margin-top:4px;">${esc(a.instructions)}</p>
                      ${a.teacherFeedback ? `<p style="font-size:14px;color:var(--nova-pass);margin-top:4px;"><strong>Teacher Feedback (${a.grade ?? '—'}):</strong> ${esc(a.teacherFeedback)}</p>` : ''}
                    </div>
                    <div style="display:flex;gap:8px;">
                      <button class="ws-btn-sm" type="button" data-open-assign-sim="${esc(a.bookId)}">Open Simulation</button>
                      <button class="ws-btn-sm primary" type="button" data-submit-assign="${esc(a.id)}">${a.status === 'SUBMITTED' || a.status === 'GRADED' ? 'Update Submission' : 'Submit Report'}</button>
                    </div>
                  </div>
                </div>
              `;
            }).join('') : `<p style="font-size:14px;color:var(--mute);">No class assignments joined yet.</p>`}
          </div>
        </div>
      `;

      backdrop.querySelector('#closeTeacherModalBtn').addEventListener('click', () => setBackdropOpen('teacherModalBackdrop', false));
      backdrop.querySelector('#openAuthFromTeacherBtn')?.addEventListener('click', () => {
        setBackdropOpen('teacherModalBackdrop', false);
        renderAuthModal('register');
        setBackdropOpen('authModalBackdrop', true);
      });
      backdrop.querySelector('#joinAssignForm')?.addEventListener('submit', async (e) => {
        e.preventDefault();
        const code = document.getElementById('joinCodeInput').value.trim().toUpperCase();
        try {
          await api('/api/student/assignments/join', { method: 'POST', body: JSON.stringify({ joinCode: code }) });
          renderTeacherModal(`Joined assignment ${code}`);
        } catch (err) {
          renderTeacherModal(err.message);
        }
      });
      backdrop.querySelectorAll('[data-open-assign-sim]').forEach(btn => {
        btn.addEventListener('click', () => {
          setBackdropOpen('teacherModalBackdrop', false);
          root.NovaLibrary?.openSimById(btn.dataset.openAssignSim);
        });
      });
      backdrop.querySelectorAll('[data-submit-assign]').forEach(btn => {
        btn.addEventListener('click', async () => {
          const aid = btn.dataset.submitAssign;
          const a = mySubs.find(x => x.id === aid);
          const bookExps = state.experiments.filter(ex => ex.bookId === a?.bookId);
          const bestQuiz = state.quizzes.filter(q => q.bookId === a?.bookId).sort((x, y) => y.score - x.score)[0];
          try {
            await api(`/api/student/assignments/${encodeURIComponent(aid)}/submit`, {
              method: 'POST',
              body: JSON.stringify({
                notes: bookExps.length ? `Experiment verified (${bookExps[0].metrics?.map(m => `${m.label}: ${m.value}`).join(', ')})` : 'Completed guided simulation & exploration.',
                quizScore: bestQuiz ? `${bestQuiz.score}/${bestQuiz.totalQuestions}` : null,
                experimentId: bookExps[0]?.id || null
              })
            });
            renderTeacherModal('Assignment report submitted to instructor.');
          } catch (err) {
            renderTeacherModal(err.message);
          }
        });
      });
      return;
    }

    // Teacher view
    try {
      const data = await api('/api/teacher/assignments');
      teacherAssignments = data.assignments || [];
    } catch {}

    const bookOptions = (cat?.ALL_BOOKS || []).map(b => `<option value="${esc(b.id)}">${esc(b.subjectName)} — ${esc(b.title)}</option>`).join('');
    const activeAssign = teacherAssignments.find(a => a.id === selectedAssignmentId) || teacherAssignments[0] || null;
    if (activeAssign) selectedAssignmentId = activeAssign.id;

    backdrop.innerHTML = `
      <div class="nova-modal" role="dialog" aria-modal="true" aria-label="Teacher Studio">
        <div class="nova-modal-head">
          <div>
            <div class="nova-modal-title">Teacher Studio — Simulation Assignments &amp; Review</div>
            <div style="font-size:14px;color:var(--mute);">Signed in as Instructor ${esc(currentUser.name)}</div>
          </div>
          <button id="closeTeacherModalBtn" class="ws-btn-sm" type="button">Close</button>
        </div>
        <div class="nova-modal-body">
          ${statusMsg ? `<div style="padding:8px 12px;border-radius:8px;background:rgba(57,255,136,.12);border:1px solid rgba(57,255,136,.3);color:var(--nova-pass);font-size:14px;margin-bottom:14px;">${esc(statusMsg)}</div>` : ''}
          <div class="teacher-two-col">
            <div class="form-stack">
              <form id="teacherCreateAssignForm" class="edu-card form-stack">
                <h3>Assign a Simulation Module to Students</h3>
                <label class="form-field">Simulation Book
                  <select id="assignBookSel">${bookOptions}</select>
                </label>
                <label class="form-field">Assignment Title
                  <input id="assignTitleInp" type="text" required placeholder="e.g. Lab 3: Projectile Drag & Target Optimization" />
                </label>
                <label class="form-field">Instructions &amp; Grading Rubric
                  <textarea id="assignInstrInp" rows="2" required placeholder="Run simulation with air drag enabled, hit 60m target, and complete all 5 quiz items."></textarea>
                </label>
                <button class="ws-btn-sm primary" type="submit" style="align-self:flex-start;">Create Assignment &amp; Generate Join Code</button>
              </form>

              <h4 style="font-size:14px;text-transform:uppercase;letter-spacing:.08em;color:var(--mute);">Your Published Assignments (${teacherAssignments.length})</h4>
              <div style="display:flex;flex-wrap:wrap;gap:8px;">
                ${teacherAssignments.map(a => `
                  <button type="button" class="ws-btn-sm ${activeAssign?.id === a.id ? 'primary' : ''}" data-select-assign="${esc(a.id)}">
                    [${esc(a.joinCode)}] ${esc(a.title)} (${(a.submissions || []).length} students)
                  </button>
                `).join('') || '<p style="font-size:14px;color:var(--mute);">No assignments published yet.</p>'}
              </div>
            </div>

            <div class="form-stack">
              ${activeAssign ? `
                <div class="edu-card form-stack">
                  <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;">
                    <div>
                      <h3>${esc(activeAssign.title)}</h3>
                      <div style="font-size:14px;color:var(--mute);">Join Code: <strong style="color:var(--ink);font-size:14px;">${esc(activeAssign.joinCode)}</strong> · Simulation: ${esc(cat?.getById(activeAssign.bookId)?.title || activeAssign.bookId)}</div>
                    </div>
                  </div>
                  <p style="font-size:14px;">${esc(activeAssign.instructions)}</p>
                  <h4 style="font-size:14px;text-transform:uppercase;color:var(--mute);">Student Submissions (${(activeAssign.submissions || []).length})</h4>
                  ${(activeAssign.submissions || []).length ? activeAssign.submissions.map(s => `
                    <div style="padding:10px;border:1px solid var(--line);border-radius:10px;background:var(--nova-subcard);color:var(--ink);display:flex;flex-direction:column;gap:8px;">
                      <div style="display:flex;justify-content:space-between;font-size:14px;">
                        <span><strong>${esc(s.studentName)}</strong> (${esc(s.studentEmail)})</span>
                        <span>Status: <strong>${esc(s.status)}</strong> ${s.quizScore ? `· Quiz: <strong>${esc(s.quizScore)}</strong>` : ''}</span>
                      </div>
                      <div style="font-size:14px;color:var(--mute);">${esc(s.notes || 'Joined — awaiting lab report submission')}</div>
                      <form class="teacher-grade-form" data-sub-id="${esc(s.id)}" style="display:flex;gap:8px;flex-wrap:wrap;">
                        <input type="text" name="grade" value="${esc(s.grade || '')}" placeholder="Grade (e.g. A / 95%)" style="width:120px;padding:6px 8px;border:1px solid var(--line);border-radius:8px;background:var(--nova-input-bg);color:var(--ink);font-size:14px;" />
                        <input type="text" name="feedback" value="${esc(s.teacherFeedback || '')}" placeholder="Instructor feedback..." style="flex:1;padding:6px 8px;border:1px solid var(--line);border-radius:8px;background:var(--nova-input-bg);color:var(--ink);font-size:14px;" />
                        <button class="ws-btn-sm primary" type="submit">Save Grade</button>
                      </form>
                    </div>
                  `).join('') : '<p style="font-size:14px;color:var(--mute);">Share join code <strong>' + esc(activeAssign.joinCode) + '</strong> with students so they can join and submit.</p>'}
                </div>
              ` : '<div class="edu-card"><p style="font-size:14px;color:var(--mute);">Create an assignment on the left to start reviewing student lab reports.</p></div>'}
            </div>
          </div>
        </div>
      </div>
    `;

    backdrop.querySelector('#closeTeacherModalBtn').addEventListener('click', () => setBackdropOpen('teacherModalBackdrop', false));
    backdrop.querySelector('#teacherCreateAssignForm').addEventListener('submit', async (e) => {
      e.preventDefault();
      try {
        const created = await api('/api/teacher/assignments', {
          method: 'POST',
          body: JSON.stringify({
            bookId: document.getElementById('assignBookSel').value,
            title: document.getElementById('assignTitleInp').value.trim(),
            instructions: document.getElementById('assignInstrInp').value.trim()
          })
        });
        selectedAssignmentId = created.assignment.id;
        renderTeacherModal(`Published assignment with Join Code: ${created.assignment.joinCode}`);
      } catch (err) {
        renderTeacherModal(err.message);
      }
    });
    backdrop.querySelectorAll('[data-select-assign]').forEach(btn => {
      btn.addEventListener('click', () => {
        selectedAssignmentId = btn.dataset.selectAssign;
        renderTeacherModal();
      });
    });
    backdrop.querySelectorAll('.teacher-grade-form').forEach(form => {
      form.addEventListener('submit', async (e) => {
        e.preventDefault();
        const subId = form.dataset.subId;
        const grade = form.elements.grade.value.trim();
        const feedback = form.elements.feedback.value.trim();
        try {
          await api(`/api/teacher/submissions/${encodeURIComponent(subId)}/feedback`, {
            method: 'POST',
            body: JSON.stringify({ grade, feedback })
          });
          renderTeacherModal('Saved student grade & feedback.');
        } catch (err) {
          renderTeacherModal(err.message);
        }
      });
    });
  }

  function wireControls() {
    document.getElementById('authOpenBtn')?.addEventListener('click', () => {
      renderAuthModal('login');
      setBackdropOpen('authModalBackdrop', true);
    });
    document.getElementById('teacherOpenBtn')?.addEventListener('click', () => {
      renderTeacherModal();
      setBackdropOpen('teacherModalBackdrop', true);
    });
    document.getElementById('gamificationOpenBtn')?.addEventListener('click', () => openGamificationDashboard());
    ['shelfModalBackdrop', 'authModalBackdrop', 'teacherModalBackdrop', 'gamificationModalBackdrop'].forEach(id => {
      const el = document.getElementById(id);
      if (!el) return;
      el.addEventListener('click', (e) => {
        if (e.target === el) setBackdropOpen(id, false);
      });
    });
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        ['shelfModalBackdrop', 'authModalBackdrop', 'teacherModalBackdrop', 'gamificationModalBackdrop'].forEach(id => setBackdropOpen(id, false));
      }
    });
    updateAuthButton();
    hydrateFromServer();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', wireControls);
  } else {
    wireControls();
  }
})(window);
