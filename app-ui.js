/*
 * The app's interface: rendering, state, sync. It lived inline in index.html
 * until 2026-09-24 and moved here so the page can carry a Content-Security-
 * Policy of script-src 'self' — an inline block would need its hash in the
 * policy, and a hash that drifts after an edit blocks the whole app.
 */
(function () {
  var C = window.OsteoCore;

  /*
   * Clickjacking guard. A host that can send headers says the same with
   * X-Frame-Options and frame-ancestors (vercel.json); GitHub Pages cannot,
   * so inside a frame the app draws nothing to be tricked into tapping, only
   * a link that opens it in its own window.
   */
  if (window.top !== window.self) {
    document.body.innerHTML = '<main class="framed-notice"><p lang="th">' + esc(C.CONTENT['framedNotice'].th) + '</p>' +
      '<p lang="en">' + esc(C.CONTENT['framedNotice'].en) + '</p>' +
      '<p><a href="' + esc(location.href) + '" target="_blank" rel="noopener">' + esc(C.CONTENT['framedOpen'].th) + ' / ' +
      esc(C.CONTENT['framedOpen'].en) + '</a></p></main>';
    return;
  }
  var STORAGE_KEY = 'OSTEO_STATE';
  var WEBHOOK_URL = 'https://script.google.com/macros/s/AKfycbx_OKyqH-djTXzBJST5nP92vXLJu1L2WC7aAPLtxihT4ogDUtgWZkLAOOQmHVuvCJ3R/exec';
  var SHARED_TOKEN = 'mQ6tfi1HQa0fBNbhzt2AoVk_YKMfmX5v';

  var TABS = ['home', 'drug', 'bone', 'move', 'safety', 'track', 'knowledge', 'alert'];
  var TAB_ICON = { home: '🏠', drug: '💊', bone: '🥛', move: '🚶', safety: '🛡️', track: '📈', knowledge: '📖', alert: '🚨' };
  var TAB_LABEL_KEY = {
    home: 'navHome', drug: 'navDrug', bone: 'navBone', move: 'navMove',
    safety: 'navSafety', track: 'navTrack', knowledge: 'navKnowledge', alert: 'navAlert'
  };
  var MONTH_SHORT = {
    th: ['ม.ค.', 'ก.พ.', 'มี.ค.', 'เม.ย.', 'พ.ค.', 'มิ.ย.', 'ก.ค.', 'ส.ค.', 'ก.ย.', 'ต.ค.', 'พ.ย.', 'ธ.ค.'],
    en: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']
  };

  var onboardingIndex = 0;
  var showingTierResult = false;
  var deferredInstallPrompt = null;
  var installGuideOpen = false;
  var checkin = { open: false, steps: [], index: 0, fallLogged: false, missedDoses: false };
  var nutrition = { open: false, step: 0, draft: null, result: null };
  var pendingMedClassId = null;
  var pendingScheduleId = null;
  var reminderOpen = false;
  var resetConfirmOpen = false;
  var consentPromptOpen = true;
  var fraxFormOpen = false;
  var registrationSex = null;
  // What the patient has put in the registration form so far, so that
  // switching language (which redraws it) does not clear it.
  var registrationDraft = { hn: '', year: null };
  // Details checked and waiting for the patient to confirm the HN once more.
  var registrationPending = null;
  // The "change HN" dialog: closed, typing ('form'), or checking ('confirm').
  var hnChange = { step: null, hn: '', error: '' };
  // "HN changed" / "details corrected": shown in the footer for a minute. It
  // used to vanish with the first upload, often before it could be read.
  var hnChangedNotice = null;
  // The "correct year of birth or sex" dialog.
  var detailsChange = { step: null, year: null, sex: null, error: '' };
  var bmdJustSaved = false;
  var chairStandTimer = { running: false, remaining: 30, awaitingReps: false, intervalId: null };
  var tugTimer = { running: false, elapsed: 0, intervalId: null, notSaved: false };

  function defaultState() {
    return {
      schemaVersion: C.SCHEMA_VERSION,
      lang: 'th',
      activeTab: 'home',
      registered: false,
      patient: null,
      profile: {},
      boneStatus: null,
      fallRisk: null,
      frax: {},
      medicationHistory: [],
      balance: { currentLevel: null, levelSetDate: null },
      medication: { classId: null, startDate: null, lastTakenDate: null, adherenceLog: [] },
      nutrition: { lastAssessedDate: null, answers: null, result: null },
      safety: { checkedIds: [], lastAuditDate: null },
      tracking: {
        falls: [], heightBaseline: null, heightLogs: [],
        dxaLastDate: null, dxaIntervalMonths: 24,
        chairStandTests: [], tugTests: [], bmdLogs: []
      },
      monthlyCheckin: { lastDate: null },
      syncQueue: [],
      syncRejected: [],
      // The phone's registration key (see makeDeviceKey), and the consent
      // evidence sent with the registration: which notice, when, in which
      // language. needsConsent: registered before either existed.
      deviceKey: null,
      consent: null,
      needsConsent: false,
      sync: {},
      reminderShownDate: null,
      notificationSentDate: null,
      a2hsDismissed: false
    };
  }

  var state = loadState();
  upgradeLocalData();

  /**
   * The phone's key: 32 random bytes, made once at registration and sent
   * with every upload. The Apps Script stores only its hash, bound to the
   * HN, and writes nothing for an HN whose key does not match — the shared
   * token alone no longer lets anyone write to another patient's rows.
   */
  function makeDeviceKey() {
    var bytes = new Uint8Array(32);
    window.crypto.getRandomValues(bytes);
    return C.encodeDeviceKey(bytes);
  }

  function consentEvidence() {
    return { version: C.PDPA_NOTICE_VERSION, at: new Date().toISOString(), lang: state.lang };
  }

  /** The registration goes first: nothing else is accepted until it is. Built when sent. */
  function queueRegistration() {
    var queued = state.syncQueue.some(function (item) { return item.kind === 'registration'; });
    if (!queued) state.syncQueue.unshift({ kind: 'registration' });
  }

  /**
   * A phone registered before 2026-09-24.2 has no key and no consent
   * evidence. It gets a key now, is asked to confirm consent once (see
   * renderConsentRefresh), and then registers again with both. Its records
   * wait in the queue meanwhile; nothing is lost.
   */
  function upgradeLocalData() {
    // The shared token has no business in the stored profile.
    if (state.patient && state.patient.token) {
      delete state.patient.token;
      delete state.patient.schemaVersion;
    }
    if (!state.registered || (state.deviceKey && state.consent)) return;
    if (!state.deviceKey) state.deviceKey = makeDeviceKey();
    state.syncQueue = state.syncQueue.filter(function (item) { return item.kind !== 'registration'; });
    state.needsConsent = !state.consent;
    if (!state.needsConsent) queueRegistration();
    saveState();
  }

  function loadState() {
    try {
      var raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return defaultState();
      var parsed = JSON.parse(raw);
      if (!parsed || parsed.schemaVersion !== C.SCHEMA_VERSION) return defaultState();
      var restored = Object.assign(defaultState(), parsed);
      // A patient already on the old generic bisphosphonate entry keeps their
      // dose history by moving to the drug it actually stood for.
      C.migrateMedicationId(restored.medication);
      (restored.medicationHistory || []).forEach(C.migrateMedicationId);
      // Earlier versions kept a walking test stopped straight after it started.
      if (restored.tracking && restored.tracking.tugTests) {
        restored.tracking.tugTests = restored.tracking.tugTests.filter(function (x) { return C.isUsableTUG(x.seconds); });
      }
      return restored;
    } catch (e) {
      return defaultState();
    }
  }

  function saveState() {
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify(state)); } catch (e) {}
  }

  function tr(key) {
    var entry = C.CONTENT[key];
    if (!entry) return key;
    return entry[state.lang] || entry.th;
  }

  function loc(pair) {
    if (!pair) return '';
    return pair[state.lang] || pair.th || '';
  }

  function esc(s) {
    return String(s === undefined || s === null ? '' : s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }

  function todayStr() { return C.formatYMD(new Date()); }
  function $(sel) { return document.querySelector(sel); }
  function $all(sel) { return Array.prototype.slice.call(document.querySelectorAll(sel)); }

  function formatDate(dateStr) {
    if (!dateStr) return '-';
    var d = C.parseYMD(dateStr);
    return d.getDate() + ' ' + MONTH_SHORT[state.lang][d.getMonth()] + ' ' + displayYear(d.getFullYear());
  }

  /** Thai readers count years in the Buddhist era, as registration asks for them. */
  function displayYear(year) { return state.lang === 'th' ? year + 543 : year; }

  function formatMonthLabel(monthKey) {
    var parts = monthKey.split('-');
    return MONTH_SHORT[state.lang][parseInt(parts[1], 10) - 1];
  }

  function computeAvoidTags() {
    return state.profile.fractureSite === 'spine' ? ['vertebralFracture'] : [];
  }

  function computeFallsLast4Weeks() {
    var cutoff = new Date(); cutoff.setDate(cutoff.getDate() - 28);
    return state.tracking.falls.filter(function (f) { return C.parseYMD(f.date) >= cutoff; }).length;
  }

  function latestEntry(list) { return list.length ? list[list.length - 1] : null; }

  function lastSelfTestDate() {
    var chair = latestEntry(state.tracking.chairStandTests);
    var tug = latestEntry(state.tracking.tugTests);
    if (!chair && !tug) return null;
    if (!chair) return tug.date;
    if (!tug) return chair.date;
    return chair.date > tug.date ? chair.date : tug.date;
  }

  function recomputeBalanceLevel() {
    var chair = latestEntry(state.tracking.chairStandTests);
    var tug = latestEntry(state.tracking.tugTests);
    var previous = state.balance.currentLevel;
    var next = C.resolveBalanceLevel(state.profile, {
      fallRisk: state.fallRisk,
      currentLevel: previous,
      levelSetDate: state.balance.levelSetDate,
      fallsLast4Weeks: computeFallsLast4Weeks(),
      age: state.profile.age,
      sex: state.profile.sex,
      chairStandReps: chair ? chair.reps : undefined,
      tugSeconds: tug ? tug.seconds : undefined,
      lastSelfTestDate: lastSelfTestDate(),
      today: todayStr()
    });
    if (next !== previous) {
      state.balance.currentLevel = next;
      state.balance.levelSetDate = todayStr();
    }
  }

  /** Why the Apps Script would refuse this record, or null. The same rules run there. */
  function recordProblem(record) {
    var check = C.validateRecord(Object.assign({}, record, {
      token: SHARED_TOKEN,
      schemaVersion: C.PROTOCOL_VERSION,
      deviceKey: state.deviceKey || C.encodeDeviceKey(new Uint8Array(32))
    }), todayStr());
    return check.valid ? null : check.errors[0];
  }

  function enqueueSyncRecord(type, data) {
    var record = Object.assign({
      patientId: state.patient ? state.patient.patientId : 'unknown',
      date: todayStr(),
      type: type
    }, data);
    var problem = recordProblem(record);
    if (problem) {
      // The input checks stop this for anything a patient types; a value that
      // still breaks the rules is kept on the phone, shown, and not sent.
      setAsideRejected({ kind: 'record', payload: record }, 'not sent: ' + problem);
      saveState();
      refreshFooter();
      return;
    }
    C.queueRecord(state.syncQueue, record);
    saveState();
    flushSyncQueue();
  }

  /**
   * An input the rules refuse: the browser's own bubble says so beside the
   * field, in the app's language, and nothing is saved.
   */
  function flagOutOfRange(fieldId) {
    var field = document.getElementById(fieldId);
    if (!field) return;
    field.setCustomValidity(tr('valueOutOfRange'));
    field.reportValidity();
    field.addEventListener('input', function () { field.setCustomValidity(''); }, { once: true });
  }

  var syncInFlight = false;

  function noteSync(fields) {
    state.sync = Object.assign(state.sync || {}, fields);
    saveState();
  }

  /**
   * Apps Script answers HTTP 200 even when it rejects the request (a token
   * mismatch comes back as {ok:false}), so the record is only removed from
   * the queue once the backend confirms it stored it. Anything else leaves
   * it queued and records why, for the sync panel on the Home tab.
   */
  /**
   * Replies the backend gives for a record it will never accept, however often
   * it is sent: something wrong in the record itself (apps-script/Code.gs
   * validate()). Everything else — offline, a busy lock, a token mismatch, an
   * old script — may clear up, so it stays first in the queue and is retried.
   * "unknown record type" and "app update required" are among those: the app
   * updates itself but the script is redeployed by hand, so either side can
   * be a version ahead for a while. So are "device not registered for this
   * patient", "hn registered on another device", "details do not match this
   * hn" and "device revoked for this patient", which staff resolve.
   */
  var PERMANENT_REJECTION = /^(invalid [A-Za-z]+|missing [A-Za-z]+|unexpected field [A-Za-z]+|request too large|too many changes for this date)$/;

  /**
   * A record the backend refuses for good is set aside, not deleted, and the
   * queue moves on. It used to stay first in line and be sent again forever,
   * and because the queue goes in order nothing recorded after it ever
   * reached the hospital either. There is no cap: the footer promises these
   * are kept on the phone, and a few hundred small records fit easily.
   */
  function setAsideRejected(item, reason) {
    if (!state.syncRejected) state.syncRejected = [];
    state.syncRejected.push({ item: item, reason: reason, at: new Date().toISOString() });
  }

  /**
   * The footer's "N records waiting" line, redrawn on its own when an upload
   * finishes. The sync runs after the screen was drawn, so the line used to
   * keep saying a record was waiting after it had arrived. Only the footer is
   * replaced: a full render would wipe whatever the patient is typing.
   */
  function refreshFooter() {
    var footer = document.querySelector('#screen footer.app-footer');
    if (footer) footer.outerHTML = renderFooter();
  }

  /** What is sent for a queued item, built at send time so the key and consent are current. */
  function requestBody(item) {
    if (item.kind === 'release') {
      return { token: SHARED_TOKEN, schemaVersion: C.PROTOCOL_VERSION, patientId: item.hn, deviceKey: state.deviceKey, request: 'release' };
    }
    if (item.kind === 'registration') {
      var p = state.patient || {};
      return C.buildRegistrationPayload({ hn: p.hn, yearOfBirth: p.yearOfBirth, sex: p.sex, consent: state.consent },
        SHARED_TOKEN, state.deviceKey);
    }
    return Object.assign({}, item.payload, { token: SHARED_TOKEN, schemaVersion: C.PROTOCOL_VERSION, deviceKey: state.deviceKey });
  }

  function flushSyncQueue(onDone) {
    if (syncInFlight || !state.syncQueue.length) { if (onDone) onDone(); return; }
    if (!WEBHOOK_URL) { noteSync({ lastError: 'no webhook configured' }); if (onDone) onDone(); return; }
    if (!navigator.onLine) { noteSync({ lastError: 'offline' }); if (onDone) onDone(); return; }

    if (!state.deviceKey || state.needsConsent || !state.consent) {
      noteSync({ lastError: 'consent needed' });
      if (onDone) onDone();
      return;
    }

    syncInFlight = true;
    var item = state.syncQueue[0];
    var body = requestBody(item);

    noteSync({ lastAttemptAt: new Date().toISOString() });

    fetch(WEBHOOK_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'text/plain;charset=utf-8' },
      body: JSON.stringify(body)
    })
      .then(function (res) {
        return res.text().then(function (text) { return { status: res.status, text: text }; });
      })
      .then(function (res) {
        var parsed = null;
        try { parsed = JSON.parse(res.text); } catch (e) {}

        if (res.status >= 400) throw new Error('HTTP ' + res.status);
        if (!parsed) throw new Error('unexpected reply from the server');
        if (parsed.ok !== true && PERMANENT_REJECTION.test(String(parsed.error))) {
          setAsideRejected(state.syncQueue.shift(), String(parsed.error));
          syncInFlight = false;
          noteSync({ lastError: null });
          refreshFooter();
          flushSyncQueue(onDone);
          return;
        }
        if (parsed.ok !== true) {
          // The script no longer knows this phone (a fresh sheet, or staff
          // revoked it): register again, first, and the queue follows.
          if (parsed.error === 'device not registered for this patient') queueRegistration();
          // Staff (or this phone earlier) said the HN is not this patient's:
          // the records wait here until the patient changes it.
          if (parsed.error === 'hn marked wrong' && !state.hnMarkedWrong) { state.hnMarkedWrong = true; saveState(); }
          throw new Error(parsed.error || 'rejected by the server');
        }
        // Only an explicit acknowledgement takes a record off the queue.
        if (!parsed.result || typeof parsed.result.action !== 'string') throw new Error('unexpected reply from the server');

        state.syncQueue.shift();
        syncInFlight = false;
        noteSync({ lastOkAt: new Date().toISOString(), lastError: null });
        refreshFooter();
        flushSyncQueue(onDone);
      })
      .catch(function (err) {
        syncInFlight = false;
        noteSync({ lastError: String(err && err.message ? err.message : err) });
        refreshFooter();
        if (onDone) onDone();
      });
  }

  window.addEventListener('online', function () { flushSyncQueue(); });

  /* ---------- charts ---------- */

  function chartGeometry(pointCount) {
    return { width: 320, height: 170, padLeft: 42, padRight: 18, padTop: 16, padBottom: 26, count: pointCount };
  }

  function niceBounds(values, refValue) {
    var all = values.slice();
    if (typeof refValue === 'number') all.push(refValue);
    var min = Math.min.apply(null, all);
    var max = Math.max.apply(null, all);
    if (min === max) { min -= 1; max += 1; }
    var pad = (max - min) * 0.15;
    return { min: min - pad, max: max + pad };
  }

  function shortDate(dateStr) {
    var d = C.parseYMD(dateStr);
    return MONTH_SHORT[state.lang][d.getMonth()] + ' ' + String(displayYear(d.getFullYear())).slice(-2);
  }

  function deltaChip(change, unit, higherIsBetter) {
    if (!change) return '';
    var arrow = change.direction === 'up' ? '▲' : change.direction === 'down' ? '▼' : '→';
    var good = higherIsBetter === undefined
      ? null
      : (change.direction === 'flat' ? null : (change.direction === 'up') === !!higherIsBetter);
    var color = good === null ? '' : (good ? ' style="color:#096b09;"' : ' style="color:var(--critical);"');
    var word = tr(change.direction === 'up' ? 'chartTrendUp' : change.direction === 'down' ? 'chartTrendDown' : 'chartTrendFlat');
    return '<span class="delta-chip"' + color + '>' + arrow + ' ' + esc(change.deltaText) + ' ' + esc(unit || '') +
      ' <span style="font-weight:500;">' + esc(word) + ' ' + esc(tr('chartChangeSince')) + '</span></span>';
  }

  /**
   * Series can be one line or several (spine vs hip). Every series shares one
   * y-axis, and each point keeps a dated marker, an area wash for magnitude
   * and a date on the axis, so a trend can be read without hovering.
   */
  function lineChart(opts) {
    var series = opts.series || [{ points: opts.points, color: 'var(--series-1)', name: opts.valueHeader }];
    var withData = series.filter(function (s) { return s.points && s.points.length; });
    if (!withData.length || !withData.some(function (s) { return s.points.length >= 2; })) {
      return '<p class="muted">' + esc(tr('trackNoData')) + '</p>';
    }

    var labels = [];
    withData.forEach(function (s) {
      s.points.forEach(function (p) { if (labels.indexOf(p.label) === -1) labels.push(p.label); });
    });
    labels.sort();

    var g = chartGeometry(labels.length);
    var allValues = [];
    withData.forEach(function (s) { s.points.forEach(function (p) { allValues.push(p.value); }); });
    var bounds = niceBounds(allValues, opts.refValue);
    var plotW = g.width - g.padLeft - g.padRight;
    var plotH = g.height - g.padTop - g.padBottom;
    var x = function (label) {
      var i = labels.indexOf(label);
      return g.padLeft + (labels.length === 1 ? plotW / 2 : (plotW * i) / (labels.length - 1));
    };
    var y = function (v) { return g.padTop + plotH - ((v - bounds.min) / (bounds.max - bounds.min)) * plotH; };

    var svg = '<svg class="chart" viewBox="0 0 ' + g.width + ' ' + g.height + '" role="img" aria-label="' + esc(opts.title) + '">';
    [0, 0.5, 1].forEach(function (frac) {
      var yy = g.padTop + plotH * frac;
      var value = bounds.max - (bounds.max - bounds.min) * frac;
      svg += '<line class="grid" x1="' + g.padLeft + '" y1="' + yy + '" x2="' + (g.width - g.padRight) + '" y2="' + yy + '"/>';
      svg += '<text class="axis-text" x="' + (g.padLeft - 6) + '" y="' + (yy + 4) + '" text-anchor="end">' +
        esc(opts.formatAxis ? opts.formatAxis(value) : Math.round(value)) + '</text>';
    });

    if (typeof opts.refValue === 'number' && opts.refValue >= bounds.min && opts.refValue <= bounds.max) {
      var ry = y(opts.refValue);
      svg += '<line class="ref-line" x1="' + g.padLeft + '" y1="' + ry + '" x2="' + (g.width - g.padRight) + '" y2="' + ry + '" stroke="' + (opts.refColor || 'var(--warning)') + '"/>';
      svg += '<text class="ref-text" x="' + (g.padLeft + 4) + '" y="' + (ry - 5) + '" fill="' + (opts.refColor || 'var(--warning-ink)') + '">' + esc(opts.refLabel || '') + '</text>';
    }

    withData.forEach(function (s) {
      var pts = s.points;
      if (pts.length > 1) {
        var area = 'M' + x(pts[0].label) + ' ' + (g.padTop + plotH) +
          pts.map(function (p) { return ' L' + x(p.label) + ' ' + y(p.value); }).join('') +
          ' L' + x(pts[pts.length - 1].label) + ' ' + (g.padTop + plotH) + ' Z';
        svg += '<path d="' + area + '" fill="' + s.color + '" opacity="0.1"/>';
      }
      var path = pts.map(function (p, i) { return (i === 0 ? 'M' : 'L') + x(p.label) + ' ' + y(p.value); }).join(' ');
      svg += '<path d="' + path + '" fill="none" stroke="' + s.color + '" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"/>';
      pts.forEach(function (p) {
        svg += '<circle cx="' + x(p.label) + '" cy="' + y(p.value) + '" r="4.5" fill="' + s.color + '" stroke="var(--surface)" stroke-width="2">' +
          '<title>' + esc(formatDate(p.label) + ': ' + p.value + ' ' + (opts.unit || '')) + '</title></circle>';
      });
      var last = pts[pts.length - 1];
      svg += '<text class="value-label" x="' + (x(last.label) - 4) + '" y="' + (y(last.value) - 12) + '" text-anchor="end">' + esc(String(last.value)) + '</text>';
    });

    labels.forEach(function (label, i) {
      var anchor = i === 0 ? 'start' : (i === labels.length - 1 ? 'end' : 'middle');
      if (labels.length > 4 && i % 2 === 1 && i !== labels.length - 1) return;
      svg += '<text class="axis-text" x="' + x(label) + '" y="' + (g.height - 8) + '" text-anchor="' + anchor + '">' + esc(shortDate(label)) + '</text>';
    });
    svg += '</svg>';

    var legend = withData.length > 1
      ? '<div class="legend">' + withData.map(function (s) {
          return '<span><i style="background:' + s.color + '"></i>' + esc(s.name) + '</span>';
        }).join('') + '</div>'
      : '';

    return legend + svg + multiTableView(withData, opts.unit, formatDate);
  }

  function barChart(opts) {
    var points = opts.points;
    var g = chartGeometry(points.length);
    var plotW = g.width - g.padLeft - g.padRight;
    var plotH = g.height - g.padTop - g.padBottom;
    // Counts: an even top keeps the middle gridline on a whole number (a top
    // of 1 labelled its middle "1" as well).
    var max = Math.max(2, Math.ceil(Math.max.apply(null, points.map(function (p) { return p.value; })) / 2) * 2);
    var slot = plotW / points.length;
    var barW = Math.min(24, slot - 8);

    var svg = '<svg class="chart" viewBox="0 0 ' + g.width + ' ' + g.height + '" role="img" aria-label="' + esc(opts.title) + '">';
    [0, 0.5, 1].forEach(function (frac) {
      var yy = g.padTop + plotH * frac;
      svg += '<line class="grid" x1="' + g.padLeft + '" y1="' + yy + '" x2="' + (g.width - g.padRight) + '" y2="' + yy + '"/>';
      svg += '<text class="axis-text" x="' + (g.padLeft - 6) + '" y="' + (yy + 4) + '" text-anchor="end">' + Math.round(max - max * frac) + '</text>';
    });

    points.forEach(function (p, i) {
      var cx = g.padLeft + slot * i + slot / 2;
      var h = (p.value / max) * plotH;
      var yTop = g.padTop + plotH - h;
      if (p.value > 0) {
        svg += '<rect x="' + (cx - barW / 2) + '" y="' + yTop + '" width="' + barW + '" height="' + h + '" rx="4" fill="' + (opts.color || 'var(--series-1)') + '">' +
          '<title>' + esc(formatMonthLabel(p.label) + ': ' + p.value) + '</title></rect>';
        svg += '<text class="value-label" x="' + cx + '" y="' + (yTop - 5) + '" text-anchor="middle">' + esc(p.value) + '</text>';
      }
      svg += '<text class="axis-text" x="' + cx + '" y="' + (g.height - 8) + '" text-anchor="middle">' + esc(formatMonthLabel(p.label)) + '</text>';
    });
    svg += '</svg>';

    return svg + tableView(points, opts.unit, opts.valueHeader, formatMonthLabel);
  }

  function multiTableView(series, unit, labelFormatter) {
    var labels = [];
    series.forEach(function (s) {
      s.points.forEach(function (p) { if (labels.indexOf(p.label) === -1) labels.push(p.label); });
    });
    labels.sort();
    var valueAt = function (s, label) {
      var hit = s.points.filter(function (p) { return p.label === label; })[0];
      return hit ? String(hit.value) : '—';
    };
    return '<details class="table-view"><summary>' + esc(tr('chartViewAsTable')) + '</summary>' +
      '<table class="data"><thead><tr><th>' + esc(tr('chartDateHeader')) + '</th>' +
      series.map(function (s) { return '<th>' + esc(s.name || '') + (unit ? ' (' + esc(unit) + ')' : '') + '</th>'; }).join('') +
      '</tr></thead><tbody>' +
      labels.map(function (label) {
        return '<tr><td>' + esc(labelFormatter(label)) + '</td>' +
          series.map(function (s) { return '<td>' + esc(valueAt(s, label)) + '</td>'; }).join('') + '</tr>';
      }).join('') +
      '</tbody></table></details>';
  }

  function tableView(points, unit, valueHeader, labelFormatter) {
    return '<details class="table-view"><summary>' + esc(tr('chartViewAsTable')) + '</summary>' +
      '<table class="data"><thead><tr><th>' + esc(tr('chartDateHeader')) + '</th><th>' + esc(valueHeader || '') + (unit ? ' (' + esc(unit) + ')' : '') + '</th></tr></thead><tbody>' +
      points.map(function (p) { return '<tr><td>' + esc(labelFormatter(p.label)) + '</td><td>' + esc(String(p.value)) + '</td></tr>'; }).join('') +
      '</tbody></table></details>';
  }

  /* ---------- render root ---------- */

  function render() {
    $('#appNameHeader').textContent = tr('appName');
    var hnEl = $('#headerHn');
    if (state.patient && state.patient.hn) {
      hnEl.hidden = false;
      hnEl.textContent = tr('headerHnLabel') + ' ' + state.patient.hn;
    } else {
      hnEl.hidden = true;
    }
    $('#langToggleBtn').textContent = state.lang === 'th' ? 'EN' : 'ไทย';
    document.documentElement.style.setProperty('--print-notice', JSON.stringify(tr('printBlocked')));
    document.documentElement.lang = state.lang;

    var screen = $('#screen');
    var overlay = $('#overlayRoot');
    overlay.innerHTML = '';

    if (!state.registered) {
      $('#tabBar').hidden = true;
      screen.innerHTML = '<div class="card"><h2>' + esc(tr('appName')) + '</h2><p class="muted">' + esc(tr('registerIntro')) + '</p></div>';
      overlay.innerHTML = '<div class="overlay"><div class="modal tall">' + renderRegistration() + '</div></div>';
    } else if (!state.boneStatus) {
      $('#tabBar').hidden = true;
      screen.innerHTML = renderOnboarding();
    } else {
      $('#tabBar').hidden = false;
      renderTabBar();
      screen.innerHTML = (inLineApp() ? lineNotice() : '') + hnProblemBanner() + renderActiveScreen() + renderFooter();
      if (checkin.open) overlay.innerHTML = '<div class="overlay"><div class="modal">' + renderCheckin() + '</div></div>';
      else if (nutrition.open) overlay.innerHTML = '<div class="overlay"><div class="modal">' + renderNutritionWizard() + '</div></div>';
      else if (fraxFormOpen) overlay.innerHTML = '<div class="overlay"><div class="modal">' + renderFraxForm() + '</div></div>';
      else if (hnChange.step) overlay.innerHTML = '<div class="overlay"><div class="modal">' + renderHnChange() + '</div></div>';
      else if (detailsChange.step) overlay.innerHTML = '<div class="overlay"><div class="modal">' + renderDetailsChange() + '</div></div>';
      else if (installGuideOpen) overlay.innerHTML = '<div class="overlay"><div class="modal">' + renderInstallGuide() + '</div></div>';
      else if (resetConfirmOpen) overlay.innerHTML = '<div class="overlay"><div class="modal">' + renderResetConfirm() + '</div></div>';
      else if (reminderOpen) overlay.innerHTML = '<div class="overlay"><div class="modal">' + renderDoseReminder() + '</div></div>';
    }
    if (state.registered && state.needsConsent && consentPromptOpen) {
      overlay.innerHTML = '<div class="overlay"><div class="modal">' + renderConsentRefresh() + '</div></div>';
    }
    renderA2hs();
    wireWidgets();
  }

  function renderFooter() {
    var pending = state.syncQueue.length;
    var html = '<footer class="app-footer">';
    if (state.needsConsent) {
      html += '<div class="footer-sync">' + esc(tr('syncFooterNeedsConsent')) +
        ' <button type="button" class="reset-link" data-action="open-consent">' + esc(tr('syncFooterConsentButton')) + '</button></div>';
    } else if (pending) {
      var reason = state.sync && state.sync.lastError;
      // The two reasons only staff can clear get words a patient can act on.
      if (reason === 'hn registered on another device') reason = tr('syncFooterOtherDevice');
      else if (reason === 'device revoked for this patient') reason = tr('syncFooterRevoked');
      else if (reason === 'details do not match this hn') reason = tr('syncFooterDetailsMismatch');
      else if (reason === 'hn marked wrong') reason = tr('syncFooterWrongHn');
      var hnProblem = reason === tr('syncFooterDetailsMismatch') || reason === tr('syncFooterWrongHn');
      html += '<div class="footer-sync">' + esc(tr('syncFooterPending').replace('{n}', pending)) +
        (reason ? '<br><span class="sync-reason">' + esc(reason) + '</span>' : '') +
        (hnProblem ? ' <button type="button" class="btn small" data-action="open-hn-change">' + esc(tr('hnChangeButton')) + '</button>' : '') +
        ' <button type="button" class="reset-link" data-action="sync-now">' + esc(tr('syncFooterRetry')) + '</button></div>';
    }
    var rejected = state.syncRejected || [];
    if (rejected.length) {
      html += '<div class="footer-sync">' + esc(tr('syncFooterRejected').replace('{n}', rejected.length)) +
        '<br><span class="sync-reason">' + esc(rejected[rejected.length - 1].reason) + '</span></div>';
    }
    if (hnChangedNotice && Date.now() < hnChangedNotice.until) {
      html += '<p class="status-line good" style="justify-content:center;">✓ ' + esc(tr(hnChangedNotice.kind === 'details' ? 'detailsChangeDone' : 'hnChangeDone')) + '</p>';
    }
    html += '<div>' + esc(tr('footerDoctorLabel')) + '</div>' +
      '<div class="doctor">' + esc(loc(C.DOCTOR.name)) + '</div>' +
      (state.registered && installPlatform() !== 'installed'
        ? '<button type="button" class="reset-link install-link" data-action="open-install">' + esc(tr('installLink')) + '</button><br>' : '') +
      (state.registered ? '<button type="button" class="reset-link" data-action="open-hn-change">' + esc(tr('hnChangeLink')) + '</button><br>' +
        '<button type="button" class="reset-link" data-action="open-details-change">' + esc(tr('detailsChangeLink')) + '</button><br>' : '') +
      '<button type="button" class="reset-link" data-action="open-reset">' + esc(tr('resetButton')) + '</button>' +
      '</footer>';
    return html;
  }

  function renderResetConfirm() {
    // Records set aside as refused never reached the hospital either.
    var pending = state.syncQueue.length + (state.syncRejected || []).length;
    return '<div class="card-head"><span class="ico">⚠️</span><h2 style="margin:0;">' + esc(tr('resetTitle')) + '</h2></div>' +
      '<p>' + esc(tr('resetBody')) + '</p>' +
      (pending ? '<div class="card warn"><p style="margin:0;">' + esc(tr('resetWarnUnsent')) + ' (' + pending + ' ' + esc(tr('syncItems')) + ')</p></div>' : '') +
      // The phone's key goes with the reset; registering again needs the same details.
      (state.registered ? '<p class="muted">' + esc(tr('resetWarnDevice')) + '</p>' : '') +
      '<p><strong>' + esc(tr('resetConfirmQuestion')) + '</strong></p>' +
      '<div class="stack">' +
        '<button type="button" class="btn danger" data-action="confirm-reset">' + esc(tr('resetConfirmYes')) + '</button>' +
        '<button type="button" class="btn secondary" data-action="close-reset">' + esc(tr('cancel')) + '</button>' +
      '</div>';
  }

  function renderTabBar() {
    $('#tabBar').innerHTML = TABS.map(function (id) {
      return '<button type="button" class="' + (state.activeTab === id ? 'active' : '') + '" data-action="go-tab" data-tab="' + id + '">' +
        '<span class="tab-icon" aria-hidden="true">' + TAB_ICON[id] + '</span>' +
        '<span class="tab-label">' + esc(tr(TAB_LABEL_KEY[id])) + '</span></button>';
    }).join('');
  }

  function renderActiveScreen() {
    switch (state.activeTab) {
      case 'home': return renderHome();
      case 'drug': return renderDrug();
      case 'bone': return renderBone();
      case 'move': return renderMove();
      case 'safety': return renderSafety();
      case 'track': return renderTrack();
      case 'knowledge': return renderKnowledge();
      case 'alert': return renderAlert();
      default: return renderHome();
    }
  }

  /**
   * Asked once of a phone registered before consent evidence existed. The
   * notice is the one shown at registration, word for word.
   */
  function renderConsentRefresh() {
    return '<div class="card-head"><span class="ico">🔒</span><h2 style="margin:0;">' + esc(tr('reconsentTitle')) + '</h2></div>' +
      '<p>' + esc(tr('reconsentBody')) + '</p>' +
      '<div class="card">' +
        '<h3>' + esc(tr('pdpaTitle')) + '</h3>' +
        '<p class="muted">' + esc(tr('pdpaBody')) + '</p>' +
        '<div class="checkbox-row"><input type="checkbox" id="reconsentBox"><label for="reconsentBox">' + esc(tr('pdpaCheckbox')) + '</label></div>' +
      '</div>' +
      '<div id="reconsentError" class="error-text" hidden></div>' +
      '<div class="stack">' +
        '<button type="button" class="btn" data-action="confirm-consent">' + esc(tr('reconsentConfirm')) + '</button>' +
        '<button type="button" class="btn secondary" data-action="close-consent">' + esc(tr('reconsentLater')) + '</button>' +
      '</div>';
  }

  /* ---------- registration ---------- */

  function renderRegistration() {
    if (registrationPending) return renderRegistrationConfirm();
    return '' +
      '<div class="modal-lang"><button type="button" class="btn small secondary" data-action="toggle-lang">' +
        (state.lang === 'th' ? 'English' : 'ไทย') + '</button></div>' +
      '<svg class="modal-logo" viewBox="0 0 192 192" aria-hidden="true"><rect width="192" height="192" rx="38" fill="#1c5cab"/><g fill="#ffffff"><rect x="52" y="82" width="88" height="28" rx="14"/><circle cx="58" cy="76" r="21"/><circle cx="58" cy="116" r="21"/><circle cx="134" cy="76" r="21"/><circle cx="134" cy="116" r="21"/></g><g fill="#1c5cab"><circle cx="74" cy="96" r="7.5"/><circle cx="95" cy="87" r="5.5"/><circle cx="96" cy="106" r="6.5"/><circle cx="116" cy="95" r="7"/></g></svg>' +
      '<h2 class="center">' + esc(tr('registerTitle')) + '</h2>' +
      '<p class="muted center">' + esc(tr('registerIntro')) + '</p>' +
      (inLineApp() ? lineNotice() : '') +
      '<form id="registerForm" novalidate>' +
        '<label for="hnInput">' + esc(tr('registerHN')) + '</label>' +
        // Room for spaces between the HN's 20 characters: the 20 is checked
        // after spaces are removed, or a spaced HN would lose its last digits.
        '<input type="text" id="hnInput" name="hn" inputmode="numeric" autocomplete="off" maxlength="40" value="' + esc(registrationDraft.hn) + '">' +
        '<label id="yobLabel">' + esc(tr('registerYearOfBirth')) + '</label>' +
        birthYearWheel() +
        '<label>' + esc(tr('registerSex')) + '</label>' +
        '<div class="choice-grid">' +
          '<button type="button" class="choice-btn' + (registrationSex === 'female' ? ' selected' : '') + '" data-action="reg-sex" data-value="female">' + esc(tr('registerSexFemale')) + '</button>' +
          '<button type="button" class="choice-btn' + (registrationSex === 'male' ? ' selected' : '') + '" data-action="reg-sex" data-value="male">' + esc(tr('registerSexMale')) + '</button>' +
        '</div>' +
        '<input type="hidden" name="sex" id="regSexField" value="' + esc(registrationSex || '') + '">' +
        '<div class="card" style="margin-top:16px;">' +
          '<h3>' + esc(tr('pdpaTitle')) + '</h3>' +
          '<p class="muted">' + esc(tr('pdpaBody')) + '</p>' +
          '<div class="checkbox-row"><input type="checkbox" id="pdpaConsent" name="consent"><label for="pdpaConsent">' + esc(tr('pdpaCheckbox')) + '</label></div>' +
        '</div>' +
        '<div id="registerError" class="error-text" hidden></div>' +
        '<button type="submit" class="btn">' + esc(tr('registerSubmit')) + '</button>' +
      '</form>';
  }

  /** The HN large, to be compared with the hospital card before anything is sent. */
  function bigHn(hn) {
    return '<p class="big-hn">' + esc(hn) + '</p>';
  }

  function renderRegistrationConfirm() {
    var p = registrationPending;
    return '<h2 class="center">' + esc(tr('registerConfirmTitle')) + '</h2>' +
      '<p class="muted center">' + esc(tr('registerHN')) + '</p>' + bigHn(p.hn) +
      '<p class="center">' + esc(tr('registerYearReadout').replace('{be}', p.year).replace('{ce}', p.year - 543).replace('{age}', C.deriveAge(p.year))) +
        ' · ' + esc(tr(p.sex === 'male' ? 'registerSexMale' : 'registerSexFemale')) + '</p>' +
      '<div class="card warn"><p style="margin:0;">' + esc(tr('registerConfirmHint')) + '</p></div>' +
      '<div class="stack" style="margin-top:14px;">' +
        '<button type="button" class="btn" data-action="confirm-registration">' + esc(tr('registerConfirmYes')) + '</button>' +
        '<button type="button" class="btn secondary" data-action="edit-registration">' + esc(tr('registerConfirmEdit')) + '</button>' +
      '</div>';
  }

  /** Buddhist-era years for everyone the app is for (18 to 120), oldest first. */
  function birthYearWheel(id, value) {
    var thisYearBE = new Date().getFullYear() + 543;
    var values = [];
    for (var year = thisYearBE - C.PATIENT_AGE.max; year <= thisYearBE - C.PATIENT_AGE.min; year++) {
      values.push({ value: year, label: String(year) });
    }
    return wheelField({
      id: id || 'yobInput', name: id ? undefined : 'yearOfBirth', values: values, value: id ? value : registrationDraft.year,
      start: thisYearBE - 70, label: tr('registerYearOfBirth'), prompt: tr('registerYearBEHint'),
      readout: function (yearBE) {
        return tr('registerYearReadout')
          .replace('{be}', yearBE).replace('{ce}', yearBE - 543).replace('{age}', C.deriveAge(yearBE));
      }
    });
  }

  function handleRegisterSubmit(form) {
    var fd = new FormData(form);
    // Spaces and Thai digits are what a patient is likely to type; neither is an error.
    var hn = C.normalizeHn(fd.get('hn'));
    var yearRaw = parseInt(fd.get('yearOfBirth'), 10);
    registrationDraft = { hn: String(fd.get('hn') || ''), year: isNaN(yearRaw) ? null : yearRaw };
    var sex = fd.get('sex');
    var errorBox = $('#registerError');

    function fail(msgKey) {
      errorBox.hidden = false;
      errorBox.textContent = tr(msgKey);
    }

    if (!hn) return fail('registerHNRequiredOnly');
    // The HN becomes the patient's key in the Google Sheet, so it is held to
    // letters, digits, '-' and '/': a value starting with '=' would otherwise
    // be stored as a spreadsheet formula.
    if (!C.isValidHn(hn)) return fail('registerHNInvalid');
    if (isNaN(yearRaw)) return fail('registerYearRequired');
    // Years are collected in the Buddhist era only, so a Gregorian year is a mistake.
    if (!yearRaw || yearRaw < 2400 || yearRaw > 2600 || C.deriveAge(yearRaw) === null) {
      return fail('registerYearInvalidBE');
    }
    var age = C.deriveAge(yearRaw);
    if (age < C.PATIENT_AGE.min || age > C.PATIENT_AGE.max) return fail('registerAgeRange');
    if (!sex) return fail('registerSexRequired');
    if (!fd.get('consent')) return fail('registerConsentRequired');

    var consent = consentEvidence();
    var deviceKey = makeDeviceKey();
    var payload = C.buildRegistrationPayload({ hn: hn, yearOfBirth: yearRaw, sex: sex, consent: consent }, SHARED_TOKEN, deviceKey);

    var validation = C.validateRegistrationPayload(payload);
    if (!validation.valid) {
      errorBox.hidden = false;
      errorBox.textContent = validation.errors.join(', ');
      return;
    }

    errorBox.hidden = true;
    // Nothing is sent until the patient has looked at the HN once more.
    registrationPending = { hn: hn, year: yearRaw, sex: sex, payload: payload, deviceKey: deviceKey, consent: consent };
    render();
  }

  function commitRegistration() {
    var payload = registrationPending.payload;
    var deviceKey = registrationPending.deviceKey;
    var consent = registrationPending.consent;
    registrationPending = null;
    // The profile keeps who the patient is; the token and key are not part of it.
    state.patient = { patientId: payload.patientId, hn: payload.hn, yearOfBirth: payload.yearOfBirth, age: payload.age, sex: payload.sex };
    state.profile.age = payload.age;
    state.profile.sex = payload.sex;
    state.registered = true;
    state.deviceKey = deviceKey;
    state.consent = consent;
    state.needsConsent = false;
    queueRegistration();
    saveState();
    flushSyncQueue();
    render();
  }

  /* ---------- a wrong HN ---------- */

  function fraxRecordNow() {
    var shown = C.fractureRiskToShow(C.buildFraxWorksheet(state.profile, state.frax, state.tracking.bmdLogs));
    return {
      weightKg: state.frax.weightKg === undefined ? '' : state.frax.weightKg,
      heightCm: state.frax.heightCm === undefined ? '' : state.frax.heightCm,
      bmi: C.computeBmi(state.frax.weightKg, state.frax.heightCm) || '',
      tool: !shown ? 'incomplete' : (shown.isOfficial ? 'FRAX-official' : 'app-estimate'),
      majorFractureRisk: shown && shown.major !== null ? shown.major : '',
      hipFractureRisk: shown && shown.hip !== null ? shown.hip : ''
    };
  }

  /**
   * The hospital refuses this phone's HN: said at the top of every screen, not
   * only in the footer, since nothing the patient records reaches the doctor
   * until it is settled.
   */
  function hnProblemBanner() {
    var error = state.sync && state.sync.lastError;
    if (!state.syncQueue.length || (error !== 'hn marked wrong' && error !== 'details do not match this hn')) return '';
    // A mismatch is as likely a wrong year or sex as a wrong HN.
    return '<div class="card warn" role="alert"><p style="margin:0 0 10px;"><strong>⚠ ' +
      esc(tr(error === 'hn marked wrong' ? 'syncFooterWrongHn' : 'syncFooterDetailsMismatch')) + '</strong></p>' +
      '<div class="stack"><button type="button" class="btn" data-action="open-hn-change">' + esc(tr('hnChangeButton')) + '</button>' +
      (error === 'details do not match this hn'
        ? '<button type="button" class="btn secondary" data-action="open-details-change">' + esc(tr('detailsChangeButton')) + '</button>' : '') +
      '</div></div>';
  }

  function renderDetailsChange() {
    var d = detailsChange;
    var html = '<div class="card-head"><span class="ico">🎂</span><h2 style="margin:0;">' + esc(tr('detailsChangeTitle')) + '</h2></div>';
    if (d.step === 'confirm') {
      return html + '<p class="big-hn" style="font-size:1.5rem;letter-spacing:0;">' +
          esc(tr('registerYearReadout').replace('{be}', d.year).replace('{ce}', d.year - 543).replace('{age}', C.deriveAge(d.year))) +
          ' · ' + esc(tr(d.sex === 'male' ? 'registerSexMale' : 'registerSexFemale')) + '</p>' +
        '<div class="stack" style="margin-top:14px;">' +
          '<button type="button" class="btn" data-action="details-change-apply">' + esc(tr('detailsChangeConfirmYes')) + '</button>' +
          '<button type="button" class="btn secondary" data-action="details-change-edit">' + esc(tr('registerConfirmEdit')) + '</button>' +
        '</div>';
    }
    return html + '<p>' + esc(tr('detailsChangeBody')) + '</p>' +
      '<label>' + esc(tr('registerYearOfBirth')) + '</label>' + birthYearWheel('detailsYob', d.year) +
      '<label>' + esc(tr('registerSex')) + '</label>' +
      '<div class="choice-grid">' + ['female', 'male'].map(function (sex) {
        return '<button type="button" class="choice-btn' + (d.sex === sex ? ' selected' : '') + '" data-action="details-sex" data-value="' + sex + '">' +
          esc(tr(sex === 'male' ? 'registerSexMale' : 'registerSexFemale')) + '</button>';
      }).join('') + '</div>' +
      '<div id="detailsChangeError" class="error-text"' + (d.error ? '' : ' hidden') + '>' + esc(d.error) + '</div>' +
      '<div class="stack" style="margin-top:14px;">' +
        '<button type="button" class="btn" data-action="details-change-check">' + esc(tr('hnChangeCheck')) + '</button>' +
        '<button type="button" class="btn secondary" data-action="details-change-close">' + esc(tr('cancel')) + '</button>' +
      '</div>';
  }

  /**
   * The same phone registers again with the corrected details: the script
   * keeps the earlier registration as history and compares any new phone
   * with the corrected one. Queued records wait behind the registration.
   */
  function applyDetailsChange(yearBE, sex) {
    var age = C.deriveAge(yearBE);
    state.patient.yearOfBirth = C.normalizeBirthYear(yearBE);
    state.patient.age = age;
    state.patient.sex = sex;
    state.profile.age = age;
    state.profile.sex = sex;
    refreshClassification();
    queueRegistration();
    noteSync({ lastError: null });
    saveState();
    flushSyncQueue();
  }

  function renderHnChange() {
    var current = state.patient ? state.patient.hn : '';
    var html = '<div class="card-head"><span class="ico">🔢</span><h2 style="margin:0;">' + esc(tr('hnChangeTitle')) + '</h2></div>';
    if (hnChange.step === 'confirm') {
      return html + '<p class="muted">' + esc(tr('hnChangeNew')) + '</p>' + bigHn(hnChange.hn) +
        '<div class="card warn"><p style="margin:0;">' + esc(tr('registerConfirmHint')) + '</p></div>' +
        '<div class="stack" style="margin-top:14px;">' +
          '<button type="button" class="btn" data-action="hn-change-apply">' + esc(tr('hnChangeConfirmYes')) + '</button>' +
          '<button type="button" class="btn secondary" data-action="hn-change-edit">' + esc(tr('registerConfirmEdit')) + '</button>' +
        '</div>';
    }
    return html + '<p>' + esc(tr('hnChangeBody')) + '</p>' +
      '<p class="muted">' + esc(tr('hnChangeCurrent')) + ': <strong>' + esc(current) + '</strong></p>' +
      '<label for="hnChangeInput">' + esc(tr('hnChangeNew')) + '</label>' +
      '<input type="text" id="hnChangeInput" inputmode="numeric" autocomplete="off" maxlength="40" value="' + esc(hnChange.hn) + '">' +
      '<div id="hnChangeError" class="error-text"' + (hnChange.error ? '' : ' hidden') + '>' + esc(hnChange.error) + '</div>' +
      '<div class="stack" style="margin-top:14px;">' +
        '<button type="button" class="btn" data-action="hn-change-check">' + esc(tr('hnChangeCheck')) + '</button>' +
        '<button type="button" class="btn secondary" data-action="hn-change-close">' + esc(tr('cancel')) + '</button>' +
      '</div>';
  }

  /**
   * Everything this phone holds, as records under the given HN. After a
   * change of HN the hospital gets the whole history again, not only what
   * had not been sent yet; the script skips anything it already has.
   */
  function historyRecords(hn) {
    var out = [];
    var today = todayStr();
    function add(type, date, data) {
      if (!date) return;
      var record = Object.assign({ patientId: hn, date: date < '2020-01-01' ? today : date, type: type }, data);
      if (!recordProblem(record)) out.push(record);
    }
    var t = state.tracking;
    (t.heightLogs || []).forEach(function (h) { add('checkin', h.date, { heightCm: h.cm }); });
    (t.chairStandTests || []).forEach(function (x) { add('checkin', x.date, { chairStandReps: x.reps }); });
    (t.tugTests || []).forEach(function (x) { add('checkin', x.date, { tugSeconds: x.seconds }); });
    (t.falls || []).forEach(function (f) { add('falls', f.date, { injured: f.injured ? 1 : 0, cause: f.cause || '' }); });
    (t.bmdLogs || []).forEach(function (e) {
      if (C.lowestTScore(e) === null) return;
      add('bmd', e.date, { scanDate: e.date, spineT: e.spineT === undefined ? '' : e.spineT,
        hipT: e.hipT === undefined ? '' : e.hipT, lowestT: C.lowestTScore(e), boneStatus: state.boneStatus });
    });
    if (state.medication.classId) {
      (state.medication.adherenceLog || []).forEach(function (d, i) {
        add('adherence', d.date, { medication: state.medication.classId, doseNumber: i + 1 });
      });
    }
    var n = state.nutrition;
    if (n.result && n.lastAssessedDate) {
      add('nutrition', n.lastAssessedDate, {
        calciumIntakeMg: n.result.calcium.intakeMg,
        calciumSupplementMg: n.result.calcium.suggestedSupplementMg,
        vitaminDSupplementIu: n.result.vitaminD.suggestedSupplementIu,
        proteinIntakeG: n.result.protein ? n.result.protein.intakeG : ''
      });
    }
    if (state.safety.lastAuditDate) add('checkin', state.safety.lastAuditDate, { safetyScore: C.computeSafetyScore(state.safety.checkedIds).score });
    if (state.frax.weightKg !== undefined || state.frax.heightCm !== undefined) add('frax', today, fraxRecordNow());
    if (state.boneStatus) {
      add('checkin', today, { balanceLevel: state.balance.currentLevel, boneStatus: state.boneStatus, fallRisk: state.fallRisk });
    }
    return out;
  }

  /**
   * The phone says its old HN was a mistake, registers the right one and
   * sends everything again, in that order: the release has to reach the
   * script while this phone still holds the old HN.
   */
  function applyHnChange(newHn) {
    var oldHn = state.patient.hn;
    var records = state.syncQueue.filter(function (item) { return item.kind === 'record'; }).map(function (item) {
      return Object.assign({}, item.payload, { patientId: newHn });
    });
    var releases = state.syncQueue.filter(function (item) { return item.kind === 'release'; });
    state.patient.hn = newHn;
    state.patient.patientId = newHn;
    state.hnMarkedWrong = false;
    state.syncQueue = releases.concat([{ kind: 'release', hn: oldHn }, { kind: 'registration' }]);
    records.concat(historyRecords(newHn)).forEach(function (record) { C.queueRecord(state.syncQueue, record); });
    noteSync({ lastError: null });
    saveState();
    flushSyncQueue();
  }

  /* ---------- onboarding ---------- */

  function questionApplies(q) {
    if (!q.dependsOn) return true;
    var actual = state.profile[q.dependsOn.field];
    if (q.dependsOn.min !== undefined) return typeof actual === 'number' && actual >= q.dependsOn.min;
    return actual === q.dependsOn.value;
  }

  function currentQuestionIndex() {
    var qs = C.ONBOARDING_QUESTIONS;
    var idx = onboardingIndex;
    while (idx < qs.length && !questionApplies(qs[idx])) idx++;
    return idx;
  }

  function renderOnboarding() {
    var qs = C.ONBOARDING_QUESTIONS;
    var idx = currentQuestionIndex();

    if (idx >= qs.length && !showingTierResult) {
      finishOnboarding();
      showingTierResult = true;
    }
    if (showingTierResult) return renderAssessmentResult();

    var q = qs[idx];
    var value = state.profile[q.field];
    var input = '';

    if (q.type === 'boolean') {
      input = '<div class="choice-grid">' +
        '<button type="button" class="choice-btn' + (value === true ? ' selected' : '') + '" data-action="answer" data-field="' + q.field + '" data-type="boolean" data-value="true">' + esc(tr('yes')) + '</button>' +
        '<button type="button" class="choice-btn' + (value === false ? ' selected' : '') + '" data-action="answer" data-field="' + q.field + '" data-type="boolean" data-value="false">' + esc(tr('no')) + '</button>' +
        '</div>';
    } else if (q.type === 'count') {
      input = '<div class="count-grid">';
      for (var n = 0; n <= q.max; n++) {
        var picked = typeof value === 'number' && (n === q.max ? value >= q.max : value === n);
        var sub = n === 0 ? tr('countNever') : n === q.max ? tr('countOrMore') : tr(n === 1 ? 'countOnce' : 'countTimes');
        input += '<button type="button" class="count-btn' + (picked ? ' selected' : '') + '" data-action="answer" data-field="' + q.field + '"' +
          ' data-type="number" data-value="' + n + '" aria-pressed="' + picked + '">' + n + (n === q.max ? '+' : '') +
          '<small>' + esc(sub) + '</small></button>';
      }
      input += '</div>';
    } else if (q.field === 'currentMedClass') {
      // A picture of each medicine and how it is given, full width, so a
      // patient can match it to what they have at home.
      input = q.options.map(function (opt) {
        var med = C.getMedClass(opt.value);
        var picked = value === opt.value;
        return '<button type="button" class="med-card' + (picked ? ' selected' : '') + '" data-action="answer" data-field="' + q.field + '"' +
          ' data-type="choice" data-value="' + esc(opt.value) + '" aria-pressed="' + picked + '">' +
          (med && med.photo ? '<img class="med-photo" src="' + esc(med.photo) + '" alt="" loading="lazy" draggable="false">'
            : '<span class="med-icon" aria-hidden="true">' + (med ? med.icon : '🚫') + '</span>') +
          '<span class="med-body"><span class="med-name">' + esc(opt.labelKey ? tr(opt.labelKey) : loc(opt.label)) + '</span>' +
          (med ? '<span class="med-meta">' + esc(loc(med.route)) + '</span>' : '') + '</span></button>';
      }).join('');
    } else if (q.type === 'choice') {
      input = '<div class="choice-grid">' + q.options.map(function (opt) {
        var label = opt.labelKey ? tr(opt.labelKey) : loc(opt.label);
        return '<button type="button" class="choice-btn' + (value === opt.value ? ' selected' : '') + '" data-action="answer" data-field="' + q.field + '" data-type="choice" data-value="' + esc(opt.value) + '">' + esc(label) + '</button>';
      }).join('') + '</div>';
    } else {
      // The only number left is the T-score.
      input = tScoreSlider('onboardingNumberInput', value, tr(q.labelKey));
    }

    var ready = value !== undefined && value !== null && value !== '';
    return '' +
      '<div class="step-dots">' + qs.map(function (_, i) { return '<span class="' + (i <= idx ? 'on' : '') + '"></span>'; }).join('') + '</div>' +
      '<p class="muted">' + esc(tr('onboardingTitle')) + ' — ' + esc(tr('onboardingProgress')) + ' ' + (idx + 1) + '</p>' +
      '<div class="card"><h2>' + esc(tr(q.labelKey)) + '</h2>' +
        (q.helpKey ? '<p class="question-help">' + esc(tr(q.helpKey)) + '</p>' : '') + input + '</div>' +
      '<div class="btn-row">' +
        (idx > 0 ? '<button type="button" class="btn secondary" data-action="onboarding-back">' + esc(tr('onboardingBack')) + '</button>' : '') +
        '<button type="button" class="btn" id="onboardingNextBtn" data-action="onboarding-next"' + (ready ? '' : ' disabled') + '>' + esc(tr('onboardingNext')) + '</button>' +
      '</div>';
  }

  function finishOnboarding() {
    refreshClassification();
    state.balance.currentLevel = C.defaultBalanceLevelForProfile(state.profile, state.fallRisk);
    state.balance.levelSetDate = todayStr();
    if (state.profile.currentMedClass && state.profile.currentMedClass !== 'none' && !state.medication.classId) {
      state.medication.classId = state.profile.currentMedClass;
    }
    saveState();
  }

  var BONE_STATUS_TONE = {
    unknown: 'status-unknown', normal: 'status-good', osteopenia: 'status-mid',
    osteoporosis: 'status-high', severeOsteoporosis: 'status-high'
  };
  var FALL_RISK_TONE = { low: 'status-good', moderate: 'status-mid', high: 'status-high' };

  function refreshClassification() {
    var latestScan = C.latestBmdEntry(state.tracking.bmdLogs);
    var scanTScore = C.lowestTScore(latestScan);
    if (scanTScore !== null) state.profile.tScore = scanTScore;

    var latestTug = latestEntry(state.tracking.tugTests);
    state.boneStatus = C.resolveBoneStatus(state.profile);
    state.fallRisk = C.resolveFallRisk(state.profile, { tugSeconds: latestTug ? latestTug.seconds : undefined });
  }

  function renderStatusBlocks(showActions) {
    var bone = state.boneStatus;
    var fall = state.fallRisk;
    var html = '<div class="status-block">' +
      '<div class="muted">' + esc(tr('boneStatusLabel')) + '</div>' +
      '<span class="badge ' + BONE_STATUS_TONE[bone] + '">' + esc(tr('boneStatus' + capitalise(bone) + '_name')) + '</span>' +
      '<p class="meaning"><strong>' + esc(tr('homeWhatThisMeans')) + ':</strong> ' +
        esc(tr('boneStatus' + capitalise(bone) + '_desc')) + '</p>' +
      '<p class="basis">' + esc(tr('boneStatusBasis')) + '</p></div>';

    html += '<div class="status-block">' +
      '<div class="muted">' + esc(tr('fallRiskLabel')) + '</div>' +
      '<span class="badge ' + FALL_RISK_TONE[fall] + '">' + esc(tr('fallRisk' + capitalise(fall) + '_name')) + '</span>' +
      '<p class="meaning">' + esc(tr('fallRisk' + capitalise(fall) + '_desc')) + '</p>' +
      '<p class="basis">' + esc(tr('fallRiskBasis')) + '</p>';
    if (showActions) {
      html += '<div class="action"><strong>' + esc(tr('homeManagementLabel')) + '</strong>' +
        esc(tr('fallRisk' + capitalise(fall) + '_action')) + '</div>';
    }
    html += '</div>';
    return html;
  }

  function capitalise(value) {
    return String(value).charAt(0).toUpperCase() + String(value).slice(1);
  }

  function renderAssessmentResult() {
    return '' +
      '<h1>' + esc(tr('assessmentResultTitle')) + '</h1>' +
      '<p class="muted">' + esc(tr('assessmentIntro')) + '</p>' +
      '<div class="card accent">' + renderStatusBlocks(true) + '</div>' +
      '<div class="card"><p class="muted">' + esc(tr('balanceLevelLabel')) + ': <strong>' +
        esc(tr('balanceLevel' + state.balance.currentLevel)) + '</strong></p></div>' +
      '<button type="button" class="btn" data-action="finish-onboarding-review">' + esc(tr('onboardingFinish')) + '</button>';
  }

  /* ---------- home ---------- */

  var SAFETY_TIP_KEYS = ['footwearBody', 'visionBody', 'gettingUpBody', 'fallRiskMedsBody', 'moveNeverDoBody'];

  function medStatus() {
    var m = state.medication;
    if (!m.classId) return null;
    var med = C.getMedClass(m.classId);
    var base = m.lastTakenDate || m.startDate;
    if (!base) return { med: med, nextDue: null, needsStartDate: true };
    var nextDue = C.computeNextDue(m.classId, base, m.scheduleId);
    var days = C.daysBetween(todayStr(), nextDue);
    return {
      med: med,
      nextDue: nextDue,
      daysUntil: days,
      overdue: days < 0,
      dueToday: days === 0,
      takenToday: m.lastTakenDate === todayStr()
    };
  }

  function renderHome() {
    var med = medStatus();
    var checkinDue = C.isMonthlyCheckinDue(state.monthlyCheckin.lastDate, todayStr());
    var nutritionDue = C.isNutritionReviewDue(state.nutrition.lastAssessedDate, todayStr());
    var tip = SAFETY_TIP_KEYS[new Date().getDate() % SAFETY_TIP_KEYS.length];

    var html = '<h1>' + esc(tr('homeTodayTitle')) + '</h1>';
    html += sectionHead('🦴', 'secHomeStatus');
    html += '<div class="card accent"><h3>' + esc(tr('homeStatusTitle')) + '</h3>' +
      renderStatusBlocks(true) +
      '<div class="status-block"><div class="muted">' + esc(tr('balanceLevelLabel')) + '</div>' +
      '<span class="badge level">' + esc(tr('balanceLevel' + state.balance.currentLevel)) + '</span></div>' +
      '</div>';
    html += sectionHead('📊', 'secHomeRisk');
    html += renderFraxCard();

    if (checkinDue || nutritionDue) html += sectionHead('📋', 'secHomeTodo');

    if (checkinDue) {
      html += '<div class="card warn"><div class="card-head"><span class="ico">📋</span><h3>' + esc(tr('homeCheckinDue')) + '</h3></div>' +
        '<button type="button" class="btn" data-action="open-checkin">' + esc(tr('homeCheckinStart')) + '</button></div>';
    }
    if (nutritionDue) {
      html += '<div class="card warn"><div class="card-head"><span class="ico">🥛</span><h3>' + esc(tr('homeNutritionDue')) + '</h3></div>' +
        '<button type="button" class="btn" data-action="open-nutrition">' + esc(tr('nutritionStart')) + '</button></div>';
    }

    html += '<div class="card"><div class="card-head"><span class="ico">' + (med ? med.med.icon : '💊') + '</span><h3>' + esc(tr('homeMedDue')) + '</h3></div>';
    if (!med) {
      html += '<p class="muted">' + esc(tr('homeMedNone')) + '</p>' +
        '<button type="button" class="btn secondary" data-action="go-tab" data-tab="drug">' + esc(tr('drugPickClass')) + '</button>';
    } else if (med.needsStartDate) {
      html += '<p>' + esc(loc(med.med.name)) + '</p><button type="button" class="btn secondary" data-action="go-tab" data-tab="drug">' + esc(tr('drugStartDate')) + '</button>';
    } else {
      html += '<p><strong>' + esc(loc(med.med.name)) + '</strong></p>';
      html += renderDoseCountdown(med);
      if (med.takenToday) {
        html += '<p class="status-line good">✓ ' + esc(tr('homeMedTakenToday')) + '</p>';
      } else {
        html += '<button type="button" class="btn secondary" data-action="mark-med-taken">' + esc(tr('drugMarkTaken')) + '</button>';
      }
    }
    html += '</div>';

    html += '<div class="card"><div class="card-head"><span class="ico">💡</span><h3>' + esc(tr('homeSafetyTip')) + '</h3></div><p>' + esc(tr(tip)) + '</p></div>';
    return html;
  }

  /**
   * A labelled break between topics inside a tab. Older readers scroll past
   * an undifferentiated stack of cards; a rule and a heading give each topic
   * a visible start.
   */
  /**
   * Renders one picture or clip, or nothing at all when the file has not been
   * uploaded yet. Both the Move tab and the four self-care tabs go through
   * here, so the copy-protection attributes cannot drift apart between them.
   */
  function mediaBlock(media, altText, watchKey) {
    if (!media) return '';
    var isClip = media.type === 'video';
    var still = isClip ? media.poster : media.src;
    if (!still) return '';
    var html = '<div class="media-frame"' + frameRatio(media.w, media.h) +
      (isClip ? ' data-still-ratio="' + ratioText(media.w, media.h) + '" data-clip-ratio="' + ratioText(media.clipW, media.clipH) + '"' : '') + '>' +
      '<img class="media-el" loading="lazy" draggable="false" src="' + esc(still) + '" alt="' + esc(altText || '') + '">';
    if (isClip) {
      html += '<video class="media-el" hidden controls controlsList="nodownload noplaybackrate"' +
        ' disablePictureInPicture preload="none" playsinline muted loop' +
        ' src="' + esc(media.src) + '" poster="' + esc(media.poster) + '"></video>';
    }
    html += '</div>';
    if (isClip) {
      html += '<button type="button" class="btn secondary clip-toggle" data-action="toggle-clip" aria-pressed="false">' +
        '<span class="when-still">▶ ' + esc(tr(watchKey || 'clipWatch')) + '</span>' +
        '<span class="when-clip">🖼️ ' + esc(tr('clipBackToPicture')) + '</span></button>';
    }
    return html;
  }

  /**
   * Swaps the still for its clip in the same frame and back, without a
   * re-render, so the rest of the tab keeps its scroll position.
   */
  function toggleClip(button) {
    var frame = button.previousElementSibling;
    var img = frame.querySelector('img');
    var video = frame.querySelector('video');
    var toClip = button.getAttribute('aria-pressed') !== 'true';
    frame.style.aspectRatio = frame.getAttribute(toClip ? 'data-clip-ratio' : 'data-still-ratio');
    img.hidden = toClip;
    video.hidden = !toClip;
    button.setAttribute('aria-pressed', String(toClip));
    if (toClip) {
      var playing = video.play();
      if (playing && playing.catch) playing.catch(function () {});
    } else {
      video.pause();
    }
  }

  function ratioText(w, h) { return w && h ? w + ' / ' + h : '4 / 3'; }

  /** Reserves the frame at the file's own shape, so nothing jumps as it loads. */
  function frameRatio(w, h) { return ' style="aspect-ratio: ' + ratioText(w, h) + ';"'; }

  /** The self-care half: nothing renders until the file exists. */
  function selfcareMedia(key, altText) {
    return mediaBlock(C.getSelfcareMedia(key), altText);
  }

  /** An anatomy picture or animation with its caption; nothing until the file exists. */
  function anatomyMedia(key) {
    var media = C.getAnatomyMedia(key);
    if (!media) return '';
    var caption = loc(C.ANATOMY_CAPTIONS[key]);
    return mediaBlock(media, caption, 'clipWatchAnatomy') + '<p class="muted">' + esc(caption) + '</p>';
  }

  function sectionHead(icon, titleKey, subKey) {
    return '<div class="section-head"><span class="sec-ico">' + icon + '</span>' +
      '<h2>' + esc(tr(titleKey)) +
      (subKey ? '<span class="sec-sub">' + esc(tr(subKey)) + '</span>' : '') +
      '</h2></div>';
  }

  /**
   * A number box with big minus and plus buttons either side, and optional
   * one-tap values. Typing a decimal on a phone keypad is the hardest thing
   * we ask of these patients, so nothing here should require it.
   */
  function numberField(opts) {
    var id = opts.id;
    var step = opts.step || 1;
    var value = (opts.value === undefined || opts.value === null || opts.value === '') ? '' : opts.value;
    var html = '';
    if (opts.labelKey) html += '<label for="' + id + '">' + esc(tr(opts.labelKey)) + '</label>';
    html += '<div class="stepper">' +
      '<button type="button" data-action="num-step" data-target="' + id + '" data-step="' + (-step) + '" aria-label="' + esc(tr('stepDown')) + '">−</button>' +
      // iPhone's decimal keypad has no minus sign; a field that can go
      // below zero (a T-score) gets the keyboard that has one.
      '<input type="number" id="' + id + '"' + (opts.signed ? '' : ' inputmode="decimal"') + ' step="' + step + '"' +
        (opts.min !== undefined ? ' min="' + opts.min + '"' : '') +
        (opts.max !== undefined ? ' max="' + opts.max + '"' : '') +
        (opts.placeholder ? ' placeholder="' + esc(opts.placeholder) + '"' : '') +
        (opts.start !== undefined ? ' data-start="' + esc(opts.start) + '"' : '') +
        ' value="' + esc(value) + '">' +
      '<button type="button" data-action="num-step" data-target="' + id + '" data-step="' + step + '" aria-label="' + esc(tr('stepUp')) + '">+</button>' +
      '</div>';
    if (opts.quick && opts.quick.length) {
      html += '<div class="quick-row">' + opts.quick.map(function (q) {
        return '<button type="button" class="quick-chip" data-action="num-set" data-target="' + id + '" data-value="' + q.value + '">' +
          esc(q.label) + '</button>';
      }).join('') + '</div>';
    }
    if (opts.hintKey) html += '<p class="field-hint">' + esc(tr(opts.hintKey)) + '</p>';
    return html;
  }

  function hasNumber(value) {
    return value !== undefined && value !== null && value !== '' && !isNaN(parseFloat(value));
  }

  /** The digits a step needs: 0.1 → "1.5", 1 → "2", 0.5 → "155.5". */
  function stepText(value, step) {
    var decimals = String(step).indexOf('.') === -1 ? 0 : String(step).split('.')[1].length;
    return (Math.round(value * Math.pow(10, decimals)) / Math.pow(10, decimals)).toFixed(decimals);
  }

  /**
   * A number box and a slider kept in step: drag for a quick answer, or type
   * or press − + for an exact one. The box is what the app reads. The slider
   * stays grey until the patient moves one or the other, so nothing is saved
   * that they did not choose. Zones colour the track and name the band the
   * value is in (the T-score bands). compact: slider and a small box on one
   * line, for a list of foods.
   */
  function sliderField(opts) {
    var id = opts.id;
    var step = opts.step || 1;
    var sMin = opts.sliderMin !== undefined ? opts.sliderMin : opts.min;
    var sMax = opts.sliderMax !== undefined ? opts.sliderMax : opts.max;
    var has = hasNumber(opts.value);
    var start = has ? Math.min(sMax, Math.max(sMin, parseFloat(opts.value))) : (opts.start !== undefined ? opts.start : sMin);
    // Where a value sits on the track: the thumb's centre travels from half
    // a thumb in from each end, so the colours and ticks are placed the same way.
    var at = function (v) {
      var frac = Math.round((v - sMin) / (sMax - sMin) * 10000) / 10000;
      return 'calc(17px + (100% - 34px) * ' + frac + ')';
    };
    var scaleText = function (v) { return Math.round(v) === v ? String(v) : stepText(v, step); };
    var track = '';
    var scale = '<div class="slider-scale"><span>' + esc(scaleText(sMin)) + '</span>' +
      (opts.unit ? '<span>' + esc(opts.unit) + '</span>' : '') + '<span>' + esc(scaleText(sMax)) + '</span></div>';
    if (opts.zones) {
      var from = '0%';
      track = ' style="--track: linear-gradient(to right, ' + opts.zones.map(function (z) {
        var to = z.max === undefined ? '100%' : at(z.max);
        var part = 'var(--zone-' + z.tone + ') ' + from + ', var(--zone-' + z.tone + ') ' + to;
        from = to;
        return part;
      }).join(', ') + ')"';
      scale = '<div class="slider-scale zoned"><span class="lo">' + esc(scaleText(sMin)) + '</span>' +
        opts.zones.filter(function (z) { return z.max !== undefined; }).map(function (z) {
          return '<span class="tick" style="left:' + at(z.max) + '">' + esc(scaleText(z.max)) + '</span>';
        }).join('') + '<span class="hi">' + esc(scaleText(sMax)) + '</span></div>';
    }
    var range = '<input type="range" class="slider-range' + (has ? '' : ' unset') + '" data-slider-for="' + id + '"' +
      ' min="' + sMin + '" max="' + sMax + '" step="' + step + '" value="' + start + '"' +
      ' aria-label="' + esc(opts.label || '') + '"' +
      (opts.zones ? ' data-zones="' + esc(JSON.stringify(opts.zones.map(function (z) {
        return { max: z.max, below: !!z.below, tone: z.tone, text: tr(z.labelKey) };
      }))) + '"' : '') + track + '>';
    var value = has ? opts.value : '';
    if (opts.compact) {
      return '<div class="slider-row">' + range +
        '<input type="number" id="' + id + '" inputmode="decimal" step="' + step + '" min="' + opts.min + '" max="' + opts.max + '"' +
          ' placeholder="' + esc(opts.placeholder || '') + '" value="' + esc(value) + '"' +
          (opts.label ? ' aria-label="' + esc(opts.label) + '"' : '') + '>' +
        (opts.unit ? '<span class="slider-unit">' + esc(opts.unit) + '</span>' : '') + '</div>';
    }
    return '<div class="slider-field">' +
      numberField({ id: id, step: step, min: opts.min, max: opts.max, value: value, signed: opts.min < 0,
        placeholder: opts.placeholder, start: start }) +
      range + scale +
      (opts.zones ? '<p class="slider-zone" id="' + id + 'Zone" aria-live="polite">' + esc(zoneFor(opts.zones, has ? parseFloat(opts.value) : null)) + '</p>' : '') +
      '</div>';
  }

  function zoneFor(zones, value) {
    if (value === null || isNaN(value)) return '';
    for (var i = 0; i < zones.length; i++) {
      var z = zones[i];
      if (z.max === undefined || (z.below ? value < z.max : value <= z.max)) return z.text || tr(z.labelKey);
    }
    return '';
  }

  // The T-score bands the app classifies by (C.T_SCORE_OSTEOPOROSIS and
  // C.T_SCORE_NORMAL): -2.5 and below, above that but below -1, -1 and above.
  var T_SCORE_ZONES = [
    { max: C.T_SCORE_OSTEOPOROSIS, tone: 'bad', labelKey: 'tScoreZoneOsteoporosis' },
    { max: C.T_SCORE_NORMAL, below: true, tone: 'mid', labelKey: 'tScoreZoneOsteopenia' },
    { tone: 'good', labelKey: 'tScoreZoneNormal' }
  ];

  function tScoreSlider(id, value, label) {
    // The box takes all the rules allow; the slider covers the usual range.
    var rule = C.RECORD_SCHEMAS.bmd.fields.spineT;
    return sliderField({ id: id, step: 0.1, min: rule.min, max: rule.max, sliderMin: -5, sliderMax: 3, start: -1, value: value,
      label: label, placeholder: 'T-score', zones: T_SCORE_ZONES });
  }

  /** Keeps a slider and its box in step, whichever the patient moved. */
  function syncSlider(e) {
    var el = e.target;
    if (!el || !el.classList) return;
    if (el.classList.contains('slider-range')) {
      var box = document.getElementById(el.getAttribute('data-slider-for'));
      el.classList.remove('unset');
      if (box) {
        box.value = stepText(parseFloat(el.value), parseFloat(el.getAttribute('step')) || 1);
        box.dispatchEvent(new Event('input', { bubbles: true }));
      }
      showZone(el);
    } else if (el.id) {
      var range = document.querySelector('.slider-range[data-slider-for="' + el.id + '"]');
      if (!range) return;
      if (hasNumber(el.value)) {
        range.value = el.value;
        range.classList.remove('unset');
      } else {
        range.classList.add('unset');
      }
      showZone(range);
    }
  }

  function showZone(range) {
    var out = document.getElementById(range.getAttribute('data-slider-for') + 'Zone');
    var box = document.getElementById(range.getAttribute('data-slider-for'));
    if (!out || !box) return;
    var zones = JSON.parse(range.getAttribute('data-zones') || '[]');
    var value = hasNumber(box.value) ? parseFloat(box.value) : null;
    var text = zoneFor(zones, value);
    out.textContent = text;
    out.className = 'slider-zone' + (text ? ' ' + zones.filter(function (z) { return z.text === text; })[0].tone : '');
  }

  document.addEventListener('input', syncSlider);

  /**
   * A dial: a short list that scrolls and snaps, the row in the middle band
   * being the answer. Scrolling, tapping a row or the arrow keys choose. The
   * answer is kept in a hidden input (id), which stays empty until the
   * patient has chosen, so a dial left where it started saves nothing.
   * opts: id, name, values [{ value, label }], value, start, label, unit,
   * prompt, readout(value) → the sentence shown under the dial.
   */
  var WHEEL_ROW = 44;
  var wheelReadouts = {};

  function wheelField(opts) {
    var id = opts.id;
    var chosen = hasNumber(opts.value);
    wheelReadouts[id] = { readout: opts.readout, prompt: opts.prompt };
    return '<div class="wheel-field">' +
      '<input type="hidden" id="' + id + '"' + (opts.name ? ' name="' + opts.name + '"' : '') + ' value="' + (chosen ? esc(opts.value) : '') + '">' +
      '<div class="wheel-wrap">' +
        '<div class="wheel" role="listbox" tabindex="0" aria-label="' + esc(opts.label || '') + '" data-wheel-for="' + id + '"' +
          ' data-start="' + esc(chosen ? opts.value : opts.start) + '">' +
          '<div class="wheel-pad" aria-hidden="true"></div>' +
          opts.values.map(function (v, i) {
            var selected = chosen && Number(v.value) === Number(opts.value);
            return '<div class="wheel-item" role="option" id="' + id + '-o' + i + '" data-value="' + esc(v.value) + '"' +
              ' aria-selected="' + selected + '">' + esc(v.label) + '</div>';
          }).join('') +
          '<div class="wheel-pad" aria-hidden="true"></div>' +
        '</div>' +
        (opts.unit ? '<span class="wheel-unit" aria-hidden="true">' + esc(opts.unit) + '</span>' : '') +
      '</div>' +
      '<p class="wheel-readout' + (chosen ? '' : ' prompt') + '" id="' + id + 'Readout" aria-live="polite">' +
        esc(chosen ? opts.readout(Number(opts.value)) : opts.prompt) + '</p>' +
      '</div>';
  }

  function wireWheel(wheel) {
    var items = Array.prototype.slice.call(wheel.querySelectorAll('.wheel-item'));
    var indexOf = function (value) {
      for (var i = 0; i < items.length; i++) if (Number(items[i].getAttribute('data-value')) === Number(value)) return i;
      return 0;
    };
    var current = indexOf(wheel.getAttribute('data-start'));
    wheel.scrollTop = current * WHEEL_ROW;
    // Scrolling to the start is the app's doing, not an answer: only a
    // scroll that follows the patient's own touch, wheel or key chooses.
    var touched = false;
    var timer = null;
    ['pointerdown', 'touchstart', 'wheel'].forEach(function (type) {
      wheel.addEventListener(type, function () { touched = true; }, { passive: true });
    });
    function choose(i, scroll) {
      i = Math.max(0, Math.min(items.length - 1, i));
      current = i;
      var input = document.getElementById(wheel.getAttribute('data-wheel-for'));
      var value = items[i].getAttribute('data-value');
      items.forEach(function (item, j) { item.setAttribute('aria-selected', String(j === i)); });
      wheel.setAttribute('aria-activedescendant', items[i].id);
      if (input && input.value !== value) {
        input.value = value;
        input.dispatchEvent(new Event('change', { bubbles: true }));
      }
      var out = document.getElementById(wheel.getAttribute('data-wheel-for') + 'Readout');
      var texts = wheelReadouts[wheel.getAttribute('data-wheel-for')];
      if (out && texts) {
        out.textContent = texts.readout(Number(value));
        out.classList.remove('prompt');
      }
      if (scroll) wheel.scrollTo({ top: i * WHEEL_ROW, behavior: 'smooth' });
    }
    wheel.addEventListener('scroll', function () {
      if (!touched) return;
      clearTimeout(timer);
      timer = setTimeout(function () { choose(Math.round(wheel.scrollTop / WHEEL_ROW), false); }, 90);
    }, { passive: true });
    wheel.addEventListener('click', function (e) {
      var item = e.target.closest('.wheel-item');
      if (item) { touched = true; choose(items.indexOf(item), true); }
    });
    wheel.addEventListener('keydown', function (e) {
      var moves = { ArrowDown: 1, ArrowUp: -1, PageDown: 5, PageUp: -5 };
      if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); touched = true; choose(current, true); return; }
      if (!moves[e.key]) return;
      e.preventDefault();
      touched = true;
      choose(current + moves[e.key], true);
    });
  }

  /**
   * A date box with one-tap shortcuts. Almost every date a patient enters here
   * is today or a day or two back, so the calendar should rarely be needed.
   */
  function dateField(opts) {
    var id = opts.id;
    var html = '';
    if (opts.labelKey) html += '<label for="' + id + '">' + esc(tr(opts.labelKey)) + '</label>';
    html += '<input type="date" id="' + id + '"' + (opts.name ? ' name="' + opts.name + '"' : '') +
      ' value="' + esc(opts.value || todayStr()) + '"' +
      (opts.max === undefined ? ' max="' + todayStr() + '"' : (opts.max ? ' max="' + esc(opts.max) + '"' : '')) + '>';
    var choices = opts.choices || [
      { days: 0, key: 'dateToday' },
      { days: -1, key: 'dateYesterday' },
      { days: -7, key: 'dateLastWeek' }
    ];
    html += '<div class="quick-row">' + choices.map(function (c) {
      return '<button type="button" class="quick-chip" data-action="date-quick" data-target="' + id + '" data-days="' + c.days + '">' +
        esc(tr(c.key)) + '</button>';
    }).join('') + '</div>';
    return html;
  }

  /**
   * A countdown that is read as a number and seen as a bar. Used for the due
   * dates that were text only - a patient should be able to tell at a glance
   * how close something is without reading a date and doing the arithmetic.
   */
  function dueMeter(daysUntil, cycleDays, opts) {
    opts = opts || {};
    var overdue = daysUntil < 0;
    var due = daysUntil === 0;
    var elapsed = Math.max(0, Math.min(cycleDays, cycleDays - daysUntil));
    var pct = cycleDays > 0 ? Math.round(elapsed / cycleDays * 100) : 100;
    var color = overdue ? 'var(--critical)' : (due || daysUntil <= (opts.soonDays || 14) ? 'var(--warning)' : 'var(--series-1)');
    var num = overdue ? Math.abs(daysUntil) : daysUntil;
    var unit = overdue ? tr('dueOverdueBy') : (due ? tr('dueToday') : tr('dueInDays'));

    return '<div class="due-meter">' +
      '<div class="due-top"><span class="due-num" style="color:' + color + ';">' + (due ? '★' : num) + '</span>' +
      '<span class="due-unit">' + esc(unit) + '</span></div>' +
      '<div class="due-track"><div class="due-fill" style="width:' + Math.max(2, pct) + '%;background:' + color + ';"></div></div>' +
      '<div class="due-scale"><span>' + esc(opts.startLabel || tr('dueLastDone')) + '</span>' +
      '<span>' + esc(opts.endLabel || tr('dueNextDue')) + '</span></div>' +
      '</div>';
  }

  function renderDoseCountdown(med) {
    var reminder = C.doseReminderState(med.nextDue, todayStr());
    var progress = C.doseCycleProgress(state.medication.classId, state.medication.lastTakenDate || state.medication.startDate, todayStr(), state.medication.scheduleId);
    var radius = 46;
    var circumference = 2 * Math.PI * radius;
    var color = reminder.overdue ? 'var(--critical)' : (reminder.shouldRemind ? 'var(--warning)' : 'var(--series-1)');
    var ink = reminder.overdue ? 'var(--critical)' : (reminder.shouldRemind ? 'var(--warning-ink)' : 'var(--primary-dark)');

    var bigNumber, unitText, detail;
    if (reminder.overdue) {
      bigNumber = Math.abs(reminder.daysUntil);
      unitText = tr('homeCountdownOverdue');
      detail = '<p class="status-line bad">⚠ ' + esc(tr('homeMedOverdue')) + '</p>';
    } else if (reminder.dueToday) {
      bigNumber = '0';
      unitText = tr('homeCountdownToday');
      detail = '<p class="status-line warn">● ' + esc(tr('homeMedDueToday')) + '</p>';
    } else {
      bigNumber = reminder.daysUntil;
      unitText = tr('homeCountdownDays');
      detail = '<p class="' + (reminder.dueSoon ? 'status-line warn' : '') + '">' +
        (reminder.dueSoon ? '● ' : '') + esc(tr('homeMedUpcoming')) + '</p>';
    }

    return '<div class="countdown">' +
      '<svg viewBox="0 0 120 120" role="img" aria-label="' + esc(tr('homeCountdownTitle')) + ': ' + bigNumber + ' ' + esc(unitText) + '">' +
        '<circle class="ring-track" cx="60" cy="60" r="' + radius + '"/>' +
        '<circle class="ring-value" cx="60" cy="60" r="' + radius + '" stroke="' + color + '"' +
          ' stroke-dasharray="' + circumference.toFixed(1) + '"' +
          ' stroke-dashoffset="' + (circumference * (1 - progress)).toFixed(1) + '"/>' +
        '<text class="ring-number" x="60" y="58" fill="' + ink + '">' + bigNumber + '</text>' +
        '<text class="ring-unit" x="60" y="78">' + esc(unitText) + '</text>' +
      '</svg>' +
      '<div class="countdown-detail">' + detail +
        '<p><strong>' + esc(formatDate(med.nextDue)) + '</strong></p>' +
      '</div></div>';
  }

  function renderFraxCard() {
    var worksheet = C.buildFraxWorksheet(state.profile, state.frax, state.tracking.bmdLogs);
    var ready = C.fraxWorksheetComplete(worksheet);
    var result = C.fractureRiskToShow(worksheet);

    var html = '<div class="card"><div class="card-head"><span class="ico">📊</span><h3>' + esc(tr('fraxTitle')) + '</h3></div>';
    html += '<p>' + esc(tr('fraxIntro')) + '</p>';

    if (result && result.isOfficial) {
      html += '<p class="status-line good">✓ ' + esc(tr('fraxOfficialLabel')) + '</p>';
      html += '<div class="frax-results">' +
        riskFigure(tr('fraxMajorRisk'), result.major === null ? null : result.major + '%') +
        riskFigure(tr('fraxHipRisk'), result.hip === null ? null : result.hip + '%') +
        '</div>';
      if (result.recordedOn) {
        html += '<p class="muted">' + esc(tr('fraxRecordedOn')) + ' ' + esc(formatDate(result.recordedOn)) + '</p>';
      }
    } else if (result) {
      html += '<div class="estimate-banner">⚠ ' + esc(tr('fraxEstimateLabel')) + '</div>';
      html += '<div class="frax-results">' +
        riskFigure(tr('fraxMajorRisk'), esc(tr('fraxAboutRange')) + ' ' + result.majorRange[0] + '–' + result.majorRange[1] + '%') +
        riskFigure(tr('fraxHipRisk'), esc(tr('fraxAboutRange')) + ' ' + result.hipRange[0] + '–' + result.hipRange[1] + '%') +
        '</div>';
      html += '<p class="muted">' + esc(tr('fraxEstimateCaution')) + '</p>';
      html += renderEstimateWorking(result);
    } else {
      html += '<p class="muted">' + esc(tr('fraxNotRecorded')) + '</p>';
    }

    html += '<details class="table-view"><summary>' + esc(tr('fraxYourDetails')) + '</summary><table class="data"><tbody>' +
      fraxRow(tr('registerSex'), worksheet.sex ? tr(worksheet.sex === 'male' ? 'registerSexMale' : 'registerSexFemale') : '—') +
      fraxRow(tr('registerAgeLabel'), worksheet.age === null ? '—' : worksheet.age) +
      fraxRow(tr('fraxWeight'), worksheet.weightKg === null ? '—' : worksheet.weightKg) +
      fraxRow(tr('fraxHeight'), worksheet.heightCm === null ? '—' : worksheet.heightCm) +
      fraxRow(tr('fraxBmi'), worksheet.bmi === null ? '—' : worksheet.bmi) +
      fraxRow(tr('fraxFemoralNeck'), worksheet.femoralNeckTScore === null ? '—' : worksheet.femoralNeckTScore) +
      worksheet.factors.filter(function (f) { return f.value; }).map(function (factor) {
        return fraxRow(tr(factor.labelKey), tr('yes'));
      }).join('') +
      '</tbody></table></details>';

    if (!ready) html += '<p class="status-line warn">● ' + esc(tr('fraxNeedWeightHeight')) + '</p>';
    else if (!(result && result.isOfficial)) html += '<p class="status-line">● ' + esc(tr('fraxReady')) + '</p>';

    html += '<div class="stack">' +
      '<button type="button" class="btn secondary" data-action="open-frax">' +
        esc(worksheet.weightKg === null ? tr('fraxFillData') : tr('fraxEditData')) + '</button>' +
      '<a class="btn secondary" href="' + esc(C.FRAX_URL) + '" target="_blank" rel="noopener">' + esc(tr('fraxOpenCalculator')) + '</a>' +
      '</div>';
    return html + '</div>';
  }

  function riskFigure(label, value) {
    return '<div class="frax-figure"><span class="label">' + esc(label) + '</span>' +
      '<span class="figure">' + (value === null ? '—' : value) + '</span></div>';
  }

  /**
   * The estimate shows its working: where it started, what multiplied it, and
   * who published the multipliers — so it can be checked rather than trusted.
   */
  function renderEstimateWorking(result) {
    var html = '<details class="table-view"><summary>' + esc(tr('fraxHowCalculated')) + '</summary>';
    html += '<table class="data"><tbody>';
    html += '<tr><td>' + esc(tr('fraxBaselineLabel')) + '</td><td>' +
      result.baseline.major + '% / ' + result.baseline.hip + '%</td></tr>';
    result.steps.forEach(function (step) {
      html += '<tr><td>' + esc(tr(step.labelKey)) + '</td><td>× ' + step.majorRr + ' / × ' + step.hipRr + '</td></tr>';
    });
    // Without this row the multipliers above would not multiply out to the
    // total, and the panel would look like it had made an arithmetic slip.
    if (result.overlapAdjusted) {
      html += '<tr><td>' + esc(tr('fraxOverlapAdjust')) + '</td><td>−</td></tr>';
    }
    html += '<tr><td><strong>' + esc(tr('fraxMultiplierLabel')) + '</strong></td><td><strong>' +
      result.major + '% / ' + result.hip + '%</strong></td></tr>';
    html += '</tbody></table>';
    html += '<p class="muted">' + esc(tr('fraxSourceLabel')) + ': ' + esc(result.source) + '</p>';
    html += '<p class="muted">' + esc(tr('fraxBaselineCaveat')) + '</p>';
    return html + '</details>';
  }

  function fraxRow(label, value) {
    return '<tr><td>' + esc(label) + '</td><td>' + esc(String(value)) + '</td></tr>';
  }

  function collectFraxInputs() {
    var weight = $('#fraxWeight');
    var height = $('#fraxHeight');
    var major = $('#fraxMajor');
    var hip = $('#fraxHip');
    if (!weight) return;

    var weightValue = parseFloat(weight.value);
    var heightValue = parseFloat(height.value);
    var majorValue = parseFloat(major.value);
    var hipValue = parseFloat(hip.value);

    state.frax.weightKg = isNaN(weightValue) ? undefined : weightValue;
    state.frax.heightCm = isNaN(heightValue) ? undefined : heightValue;
    // An emptied box takes the figure away; keeping the old one left a wrong
    // result stuck on the card with no way to take it back.
    var newMajor = isNaN(majorValue) ? undefined : majorValue;
    var newHip = isNaN(hipValue) ? undefined : hipValue;
    if (newMajor === undefined && newHip === undefined) state.frax.recordedOn = undefined;
    else if (newMajor !== state.frax.majorFractureRisk || newHip !== state.frax.hipFractureRisk) state.frax.recordedOn = todayStr();
    state.frax.majorFractureRisk = newMajor;
    state.frax.hipFractureRisk = newHip;
  }

  function renderFraxForm() {
    var worksheet = C.buildFraxWorksheet(state.profile, state.frax, state.tracking.bmdLogs);

    var html = '<div class="card-head"><span class="ico">📊</span><h2 style="margin:0;">' + esc(tr('fraxFillData')) + '</h2></div>';
    // One above the other: side by side, each box was too narrow to show its number.
    html += '<label for="fraxWeight">' + esc(tr('fraxWeight')) + '</label>' +
        numberField({ id: 'fraxWeight', step: 0.5, min: 25, max: 200, value: state.frax.weightKg === undefined ? '' : state.frax.weightKg }) +
      '<label for="fraxHeight">' + esc(tr('fraxHeight')) + '</label>' +
        numberField({ id: 'fraxHeight', step: 0.5, min: 100, max: 210, value: state.frax.heightCm === undefined ? '' : state.frax.heightCm });

    html += '<h3 style="margin-top:16px;">' + esc(tr('fraxTapWhatApplies')) + '</h3>';
    html += worksheet.factors.map(function (factor) {
      // Anything the assessment already established is shown, not re-asked.
      if (factor.fromAssessment) {
        return '<div class="safety-item ' + (factor.value ? 'done' : 'todo') + '" style="cursor:default;">' +
          '<span class="txt">' + esc(tr(factor.labelKey)) +
          '<br><span class="muted" style="font-size:0.8rem;">' + esc(tr('fraxFromAssessment')) + '</span></span>' +
          '<span class="state">' + (factor.value ? '✓ ' + esc(tr('yes')) : esc(tr('no'))) + '</span></div>';
      }
      return '<button type="button" class="safety-item ' + (factor.value ? 'done' : 'todo') + '" data-action="toggle-frax-factor" data-factor="' + factor.id + '" aria-pressed="' + factor.value + '">' +
        '<span class="txt">' + esc(tr(factor.labelKey)) + '</span>' +
        '<span class="state">' + (factor.value ? '✓ ' + esc(tr('yes')) : esc(tr('no'))) + '</span></button>';
    }).join('');

    html += '<h3 style="margin-top:16px;">' + esc(tr('fraxRecordResult')) + '</h3>';
    html += '<div class="field-row">' +
      '<div><label for="fraxMajor">' + esc(tr('fraxMajorRisk')) + ' (%)</label>' +
        '<input type="number" id="fraxMajor" step="0.1" min="0" max="100" inputmode="decimal" value="' + esc(state.frax.majorFractureRisk === undefined ? '' : state.frax.majorFractureRisk) + '"></div>' +
      '<div><label for="fraxHip">' + esc(tr('fraxHipRisk')) + ' (%)</label>' +
        '<input type="number" id="fraxHip" step="0.1" min="0" max="100" inputmode="decimal" value="' + esc(state.frax.hipFractureRisk === undefined ? '' : state.frax.hipFractureRisk) + '"></div>' +
      '</div>';

    html += '<div class="btn-row" style="margin-top:16px;">' +
      '<button type="button" class="btn secondary" data-action="close-frax">' + esc(tr('cancel')) + '</button>' +
      '<button type="button" class="btn" data-action="save-frax">' + esc(tr('save')) + '</button>' +
      '</div>';
    return html;
  }

  function renderSyncPanel() {
    var sync = state.sync || {};
    var pending = state.syncQueue.length;
    var rejected = state.syncRejected || [];
    var html = '<div class="card"><div class="card-head"><span class="ico">☁️</span><h3>' + esc(tr('syncTitle')) + '</h3></div>';
    // An empty queue is not "everything sent" while refused records sit aside.
    html += '<div class="sync-row"><span class="label">' + esc(tr('syncPending')) + '</span>' +
      '<span class="value">' + (pending || rejected.length ? pending + ' ' + esc(tr('syncItems')) : '✓ ' + esc(tr('syncAllSent'))) + '</span></div>';
    if (rejected.length) {
      html += '<div class="sync-row"><span class="label">' + esc(tr('syncRejectedLabel')) + '</span>' +
        '<span class="value" style="color:var(--critical);">' + rejected.length + ' ' + esc(tr('syncItems')) +
        ' (' + esc(rejected[rejected.length - 1].reason) + ')</span></div>' +
        '<p class="muted" style="margin-top:8px;">' + esc(tr('syncFooterRejected').replace('{n}', rejected.length)) + '</p>';
    }
    html += '<div class="sync-row"><span class="label">' + esc(tr('syncLastOk')) + '</span>' +
      '<span class="value">' + (sync.lastOkAt ? esc(formatDateTime(sync.lastOkAt)) : esc(tr('syncNever'))) + '</span></div>';
    if (sync.lastError === 'offline') {
      html += '<p class="muted" style="margin-top:8px;">' + esc(tr('offlineNotice')) + '</p>';
    } else if (sync.lastError) {
      html += '<div class="sync-row"><span class="label">' + esc(tr('syncLastError')) + '</span>' +
        '<span class="value" style="color:var(--critical);">' + esc(sync.lastError) + '</span></div>';
    }
    if (pending) {
      html += '<button type="button" class="btn secondary" style="margin-top:10px;" data-action="sync-now">' + esc(tr('syncSendNow')) + '</button>';
    }
    return html + '</div>';
  }

  function formatDateTime(iso) {
    var d = new Date(iso);
    if (isNaN(d.getTime())) return '-';
    var time = String(d.getHours()).padStart(2, '0') + ':' + String(d.getMinutes()).padStart(2, '0');
    return formatDate(C.formatYMD(d)) + ' ' + time;
  }

  /* ---------- drug tab ---------- */

  function renderDrug() {
    var m = state.medication;
    var html = '<h1>' + esc(tr('drugTitle')) + '</h1>';

    if (!m.classId) {
      html += '<div class="card"><h3>' + esc(tr('drugNoneTitle')) + '</h3>' +
        '<p class="muted">' + esc(tr('drugPickClass')) + '</p>' +
        C.MED_CLASSES.map(function (med) {
          var selected = pendingMedClassId === med.id ? ' selected' : '';
          var cadences = med.schedules.map(function (sc) { return loc(sc.label); }).join(' / ');
          return '<button type="button" class="med-card' + selected + '" data-action="pick-med" data-med-id="' + med.id + '" aria-pressed="' + (selected ? 'true' : 'false') + '">' +
            (med.photo ? '<img class="med-photo" src="' + esc(med.photo) + '" alt="" loading="lazy" draggable="false">'
                       : '<span class="med-icon" aria-hidden="true">' + med.icon + '</span>') +
            '<span class="med-body"><span class="med-name">' + esc(loc(med.name)) + '</span>' +
            '<span class="med-meta">' + esc(loc(med.route)) + ' · ' + esc(cadences) + '</span></span></button>';
        }).join('') +
        renderSchedulePicker() +
        '<label for="medStartDate">' + esc(tr('drugStartDate')) + '</label>' +
        dateField({ id: 'medStartDate' }) +
        '<button type="button" class="btn" style="margin-top:14px;" data-action="save-med-class"' + (pendingMedClassId ? '' : ' disabled') + '>' + esc(tr('drugSave')) + '</button></div>';
      html += '<div class="card"><p class="muted">' + esc(tr('drugSupplementNote')) + '</p></div>';
      return html;
    }

    var med = C.getMedClass(m.classId);
    var status = medStatus();

    html += sectionHead('💊', 'secDrugCurrent');
    html += '<div class="card accent">' +
      (med.photo ? '<img class="med-photo-wide" src="' + esc(med.photo) + '" alt="' + esc(loc(med.name)) + '" loading="lazy" draggable="false">' : '') +
      '<div class="card-head"><span class="ico" style="font-size:2.2rem;">' + med.icon + '</span>' +
      '<div><h2 style="margin:0;">' + esc(loc(med.name)) + '</h2>' +
      '<span class="med-meta muted">' + esc(loc(med.route)) + ' · ' + esc(loc(C.medCadenceLabel(med, state.medication.scheduleId))) + '</span></div></div>';
    if (status.needsStartDate) {
      html += '<label for="medStartDate">' + esc(tr('drugStartDate')) + '</label>' +
        dateField({ id: 'medStartDate' }) +
        '<button type="button" class="btn" style="margin-top:12px;" data-action="set-med-start">' + esc(tr('save')) + '</button>';
    } else {
      if (status.overdue) html += '<p class="status-line bad">⚠ ' + esc(tr('homeMedOverdue')) + '</p>';
      else if (status.dueToday) html += '<p class="status-line warn">● ' + esc(tr('homeMedDueToday')) + '</p>';
      html += '<p>' + esc(tr('drugNextDue')) + ': <strong>' + esc(formatDate(status.nextDue)) + '</strong></p>';
      html += '<div class="btn-row">' +
        '<button type="button" class="btn" data-action="mark-med-taken">' + esc(tr('drugMarkTaken')) + '</button>' +
        '<a class="btn secondary" href="' + buildIcsDataUri(med, status.nextDue) + '" download="osteo-reminder.ics">' + esc(tr('drugAddCalendar')) + '</a>' +
        '</div>';
    }
    html += '</div>';

    html += renderMedProgress();

    if (med.doNotStop) {
      html += '<div class="card critical"><div class="card-head"><span class="ico">🛑</span><h3>' + esc(tr('drugDoNotStop')) + '</h3></div><p>' + esc(loc(med.doNotStop)) + '</p></div>';
    }

    html += infoCard('💡', 'drugWhatItDoes', med.whatItDoes);
    html += anatomyMedia(C.medAnatomyKey(med));
    html += sectionHead('📋', 'secDrugHowTo');
    html += selfcareMedia(C.medCareImageKey(med), loc(med.name));
    html += infoCard('📋', 'drugHowToTake', med.instructions);
    html += infoCard('⏰', 'drugMissedDose', med.missedDose);
    html += infoCard('🩺', 'drugSideEffects', med.sideEffects);
    if (med.dentalCare) {
      html += '<div class="card warn"><div class="card-head"><span class="ico">🦷</span><h3>' + esc(tr('drugDentalNote')) + '</h3></div>' +
        '<p>' + esc(tr('drugDentalBody')) + '</p></div>';
    }
    html += infoCard('📞', 'drugTellDoctor', med.tellDoctor);

    var log = state.medication.adherenceLog;
    html += '<div class="card"><div class="card-head"><span class="ico">🗓️</span><h3>' + esc(tr('drugAdherenceLog')) + '</h3></div>';
    html += log.length
      ? '<ul class="plain">' + log.slice(-6).reverse().map(function (a) { return '<li>' + esc(formatDate(a.date)) + '</li>'; }).join('') + '</ul>'
      : '<p class="muted">' + esc(tr('drugAdherenceEmpty')) + '</p>';
    html += '</div>';

    html += '<div class="card"><p class="muted">' + esc(tr('drugSupplementNote')) + '</p>' +
      '<button type="button" class="btn ghost" data-action="clear-med">' + esc(tr('drugChange')) + '</button></div>';
    html += sectionHead('📜', 'secDrugHistory');
    html += renderMedHistory();
    return html;
  }

  function renderMedProgress() {
    var progress = C.medicationProgress(state.medication, todayStr());
    if (!progress) return '';

    var html = '<div class="card"><div class="card-head"><span class="ico">📆</span><h3>' + esc(tr('drugDuration')) + '</h3></div>';
    html += '<p class="chart-latest">' + (progress.months >= 1
      ? progress.months + ' <span class="muted" style="font-size:1rem;">' + esc(tr('drugMonthsUnit')) + '</span>'
      : '<span style="font-size:1.2rem;">' + esc(tr('drugLessThanMonth')) + '</span>') + '</p>';

    if (progress.doses > 0) {
      html += '<p>' + esc(tr('drugDosesReceived')) + ': <strong>' + progress.doses + ' ' +
        esc(progress.isInjection ? tr('drugInjectionsUnit') : tr('drugDosesUnit')) + '</strong></p>';
    }

    if (progress.courseTotalDoses) {
      html += progress.courseComplete
        ? '<p class="status-line warn">● ' + esc(tr('drugCourseComplete').replace('{total}', progress.courseTotalDoses)) + '</p>'
        : '<p class="status-line">' + esc(tr('drugCourseProgress')
            .replace('{n}', progress.nextDoseNumber)
            .replace('{total}', progress.courseTotalDoses)) + '</p>' +
          '<div class="progress-bar"><div style="width:' +
            Math.round(progress.doses / progress.courseTotalDoses * 100) + '%"></div></div>';
    }
    return html + '</div>';
  }

  /**
   * Which schedule the patient was prescribed. Only shown once a drug is
   * picked and only when that drug has more than one - alendronate weekly or
   * daily, risedronate daily, weekly or monthly. Asking on a drug with a
   * single schedule would be a question with one answer.
   */
  function renderSchedulePicker() {
    if (!pendingMedClassId) return '';
    var med = C.getMedClass(pendingMedClassId);
    if (!med || med.schedules.length < 2) return '';
    return '<h3 style="margin-top:16px;">' + esc(tr('drugPickSchedule')) + '</h3>' +
      med.schedules.map(function (sc) {
        var on = (pendingScheduleId || med.schedules[0].id) === sc.id;
        return '<button type="button" class="safety-item ' + (on ? 'done' : 'todo') +
          '" data-action="pick-schedule" data-schedule-id="' + sc.id + '" aria-pressed="' + on + '">' +
          '<span class="txt">' + esc(loc(sc.label)) + '</span>' +
          '<span class="state">' + (on ? '✓' : '') + '</span></button>';
      }).join('');
  }

  function renderMedHistory() {
    var history = state.medicationHistory || [];
    var html = '<div class="card"><div class="card-head"><span class="ico">📜</span><h3>' + esc(tr('drugHistoryTitle')) + '</h3></div>';
    if (!history.length) {
      html += '<p class="muted">' + esc(tr('drugHistoryEmpty')) + '</p>';
    } else {
      html += '<ul class="plain">' + history.slice().reverse().map(function (entry) {
        var med = C.getMedClass(entry.classId);
        var name = med ? loc(med.name) : entry.classId;
        var icon = med ? med.icon : '💊';
        var period = entry.months === null ? '' : tr('drugHistoryPeriod').replace('{n}', entry.months);
        return '<li>' + icon + ' <strong>' + esc(name) + '</strong><br>' +
          '<span class="muted">' + esc(formatDate(entry.startDate)) + ' – ' + esc(formatDate(entry.endDate)) +
          (period ? ' · ' + esc(period) : '') +
          (entry.doses ? ' · ' + entry.doses + ' ' + esc(tr('drugDosesUnit')) : '') + '</span></li>';
      }).join('') + '</ul>';
    }
    return html + '</div>';
  }

  function bulletList(listKey) {
    var items = C.LISTS[listKey] || [];
    return '<ul class="bullets">' + items.map(function (item) {
      return '<li>' + esc(loc(item)) + '</li>';
    }).join('') + '</ul>';
  }

  function infoCard(icon, titleKey, body) {
    if (!body) return '';
    return '<div class="card"><div class="card-head"><span class="ico">' + icon + '</span><h3>' + esc(tr(titleKey)) + '</h3></div><p>' + esc(loc(body)) + '</p></div>';
  }

  /**
   * The calendar file is the reliable phone reminder: web push does not
   * survive a closed tab on iOS, but a calendar alarm does. It carries one
   * alarm a week ahead and another on the day itself.
   */
  function buildIcsDataUri(med, dueDateStr) {
    var stamp = new Date().toISOString().replace(/[-:]/g, '').replace(/\.\d{3}/, '');
    var lines = [
      'BEGIN:VCALENDAR',
      'VERSION:2.0',
      'PRODID:-//Osteoporosis Care//TH',
      'CALSCALE:GREGORIAN',
      'BEGIN:VEVENT',
      'UID:osteo-' + dueDateStr + '-' + med.id + '@osteoporosis-care',
      'DTSTAMP:' + stamp,
      'DTSTART;VALUE=DATE:' + dueDateStr.replace(/-/g, ''),
      'SUMMARY:' + loc(med.name).replace(/[\r\n,;]/g, ' '),
      'DESCRIPTION:' + loc(med.instructions).replace(/[\r\n,;]/g, ' '),
      'BEGIN:VALARM',
      'TRIGGER:-P7D',
      'ACTION:DISPLAY',
      'DESCRIPTION:' + tr('reminderNotificationBody').replace(/[\r\n,;]/g, ' '),
      'END:VALARM',
      'BEGIN:VALARM',
      'TRIGGER:-PT9H',
      'ACTION:DISPLAY',
      'DESCRIPTION:' + tr('reminderDueToday').replace(/[\r\n,;]/g, ' '),
      'END:VALARM',
      'END:VEVENT',
      'END:VCALENDAR'
    ];
    return 'data:text/calendar;charset=utf-8,' + encodeURIComponent(lines.join('\r\n'));
  }

  /* ---------- bone / nutrition tab ---------- */

  var FOOD_ICONS = {
    oily_fish: '🐟', egg_yolk: '🥚', fortified_milk: '🥛', sun_mushroom: '🍄',
    meat_fish: '🍗', egg: '🥚', tofu_soy: '🧈', milk_protein: '🥛', beans: '🫘',
    milk: '🥛', soy_milk_fortified: '🥤', yogurt: '🍶', small_dried_fish: '🐟',
    dried_shrimp: '🦐', sardine: '🥫', tofu: '🧈', dark_greens: '🥬',
    sesame: '⚫', cheese: '🧀'
  };

  function renderBone() {
    var html = '<h1>' + esc(tr('tabTitleBone')) + '</h1>';
    var due = C.isNutritionReviewDue(state.nutrition.lastAssessedDate, todayStr());

    /* --- topic 1: the yearly review --- */
    html += sectionHead('📋', 'secFoodReview');
    html += '<div class="card ' + (due ? 'warn' : 'accent') + '">' +
      '<div class="card-head"><span class="ico">🥛</span><h3>' + esc(tr('boneNutritionTitle')) + '</h3></div>' +
      '<p class="muted">' + esc(tr('boneNutritionIntro')) + '</p>';
    if (state.nutrition.lastAssessedDate) {
      var nextDue = C.addMonthsSafe(state.nutrition.lastAssessedDate, C.NUTRITION_REVIEW_MONTHS);
      html += dueMeter(C.daysBetween(todayStr(), nextDue), 365, { soonDays: 30 });
      html += '<p class="muted">' + esc(tr('nutritionLastDone')) + ' ' + esc(formatDate(state.nutrition.lastAssessedDate)) +
        ' · ' + esc(tr('nutritionNextDue')) + ' ' + esc(formatDate(nextDue)) + '</p>';
    } else {
      html += '<p class="muted">' + esc(tr('nutritionNeverDone')) + '</p>';
    }
    html += '<button type="button" class="btn" data-action="open-nutrition">' +
      esc(state.nutrition.lastAssessedDate ? tr('nutritionRedo') : tr('nutritionStart')) + '</button></div>';

    /* --- topic 2: this patient's own numbers --- */
    if (state.nutrition.result) {
      html += sectionHead('📊', 'secFoodResult');
      html += renderNutritionResultCards(state.nutrition.result);
    }

    /* --- topic 3: calcium, as a picture --- */
    html += sectionHead('🥛', 'secFoodCalcium');
    html += renderCalciumGraphic();

    /* --- topic 4: vitamin D, as a picture --- */
    html += sectionHead('☀️', 'secFoodVitD');
    html += renderVitaminDGraphic();

    /* --- topic 5: what to cut down --- */
    html += sectionHead('🚫', 'secFoodAvoid');
    html += '<div class="card warn"><p>' + esc(tr('foodAvoidBody')) + '</p><ul class="icon-list">' +
      C.FOOD_AVOID_ITEMS.map(function (item) {
        return '<li><span class="il-ico">' + item.icon + '</span><span><strong>' + esc(loc(item.name)) + '</strong>' +
          '<br><span class="muted" style="font-size:0.88rem;">' + esc(loc(item.why)) + '</span></span></li>';
      }).join('') + '</ul></div>';
    return html;
  }

  /**
   * Calcium as a picture rather than a paragraph: each food sized by how much
   * it actually gives, then a worked example of one ordinary day reaching the
   * target. A patient can compare foods at a glance without reading numbers.
   */
  function renderCalciumGraphic() {
    var target = C.calciumTargetMg(state.profile.age || 70, state.profile.sex || 'female');
    var foods = C.CALCIUM_FOODS.slice().sort(function (a, b) { return b.mgPerServing - a.mgPerServing; });
    var max = foods[0].mgPerServing;

    var html = '<div class="card">' +
      selfcareMedia('food_calcium', tr('secFoodCalcium')) +
      '<p>' + esc(tr('foodCalciumKnowledgeBody')) + '</p>' +
      '<p class="field-hint">' + esc(tr('foodTargetLabel')) + ': <strong>' + target + ' ' + esc(tr('calciumMgUnit')) + '</strong> · ' +
      esc(tr('foodBarNote')) + '</p>' +
      '<div class="food-graphic">' +
      foods.map(function (f) {
        return '<div class="food-row">' +
          '<span class="f-ico">' + (FOOD_ICONS[f.id] || '🍽️') + '</span>' +
          '<span><span class="f-name">' + esc(loc(f.name)) + '</span>' +
          '<span class="f-serving">' + esc(loc(f.serving)) + '</span>' +
          '<span class="f-bar" style="width:' + Math.round(f.mgPerServing / max * 100) + '%;"></span></span>' +
          '<span class="f-mg">' + f.mgPerServing + '<small> ' + esc(tr('calciumMgUnit')) + '</small></span>' +
          '</div>';
      }).join('') +
      '</div></div>';

    // A curated example day rather than the highest-milligram foods, which
    // came out as three milk-like items in a row.
    var byId = {};
    C.CALCIUM_FOODS.forEach(function (f) { byId[f.id] = f; });
    var plan = C.CALCIUM_EXAMPLE_DAY.map(function (id) { return byId[id]; }).filter(Boolean);
    var running = plan.reduce(function (sum, f) { return sum + f.mgPerServing; }, 0) + C.BASELINE_DIET_CALCIUM_MG;
    html += '<div class="card accent"><div class="card-head"><span class="ico">🍽️</span><h3>' +
      esc(tr('foodDayPlanTitle')) + '</h3></div><div class="day-plan">' +
      '<div class="dp-item"><span class="dp-ico">🍚</span>' +
      '<span class="dp-label">' + esc(tr('foodBaselineDiet')) + '</span>' +
      '<span class="dp-mg">' + C.BASELINE_DIET_CALCIUM_MG + '</span></div>' +
      plan.map(function (f) {
        return '<span class="dp-plus">+</span>' +
          '<div class="dp-item"><span class="dp-ico">' + (FOOD_ICONS[f.id] || '🍽️') + '</span>' +
          '<span class="dp-label">' + esc(loc(f.serving)) + '</span>' +
          '<span class="dp-mg">' + f.mgPerServing + '</span></div>';
      }).join('') +
      '</div><div class="day-total">' + esc(tr('foodDayPlanTotal')) + ': ' + running + ' ' +
      esc(tr('calciumMgUnit')) + ' ' + (running >= target ? '✓' : '') + '</div></div>';
    return html;
  }

  /**
   * Vitamin D is a weekly habit, not a portion, so the picture is a week of
   * days with the sunny ones marked - what to do, not what to eat.
   */
  function renderVitaminDGraphic() {
    var days = C.DAY_SHORT[state.lang];
    var sunny = [1, 3, 5];
    var html = '<div class="card"><div class="card-head"><span class="ico">☀️</span><h3>' +
      esc(tr('foodSunTitle')) + '</h3></div>' +
      selfcareMedia('food_vitamin_d', tr('secFoodVitD')) +
      '<div class="sun-graphic">' +
      days.map(function (d, i) {
        var on = sunny.indexOf(i) !== -1;
        return '<div class="sun-day' + (on ? ' on' : '') + '"><span class="sd-name">' + esc(d) + '</span>' +
          '<span class="sd-ico">' + (on ? '☀️' : '·') + '</span></div>';
      }).join('') +
      '</div>' +
      '<p>' + esc(tr('foodSunWhen')) + '</p>' +
      '<ul class="icon-list">' +
      C.VITD_FOODS.map(function (f) {
        return '<li><span class="il-ico">' + f.icon + '</span><span>' + esc(loc(f.name)) + '</span></li>';
      }).join('') +
      '</ul>' +
      '<p class="field-hint">' + esc(tr('foodSunWhy')) + '</p>' + anatomyMedia('calcium_absorption') +
      '</div>';
    return html;
  }

  function supplementFigure(label, value, unit) {
    return '<div class="supplement-figure"><span class="label">' + esc(label) + '</span>' +
      '<span class="figure">' + value + '</span> <span class="unit">' + esc(unit) + '</span></div>';
  }

  function renderNutritionResultCards(result) {
    var html = '';
    var ca = result.calcium;
    html += '<div class="card"><div class="card-head"><span class="ico">🥛</span><h3>' + esc(tr('nutritionSectionCalcium')) + '</h3></div>' +
      '<p>' + esc(tr('nutritionEstimatedIntake')) + ': <strong>' + ca.intakeMg + ' ' + esc(tr('calciumMgUnit')) + '</strong> / ' +
      esc(tr('nutritionTarget')) + ' ' + ca.targetMg + ' ' + esc(tr('calciumMgUnit')) + '</p>' +
      '<div class="progress-bar"><div style="width:' + Math.min(100, Math.round(ca.intakeMg / ca.targetMg * 100)) + '%"></div></div>';
    html += ca.sufficient
      ? '<p class="status-line good">✓ ' + esc(tr('nutritionEnough')) + '</p>'
      : '<p>' + esc(tr('nutritionGap')) + ' ' + ca.gapMg + ' ' + esc(tr('calciumMgUnit')) + '</p>' +
        supplementFigure(tr('nutritionSupplementAdvice'), ca.suggestedSupplementMg, tr('nutritionCalciumSupplementUnit'));
    html += '</div>';

    var vd = result.vitaminD;
    html += '<div class="card"><div class="card-head"><span class="ico">☀️</span><h3>' + esc(tr('nutritionSectionVitD')) + '</h3></div>' +
      '<p>' + esc(vd.lowSun ? tr('nutritionSunLow') : tr('nutritionSunOk')) + '</p>' +
      '<p>' + esc(tr('nutritionEstimatedIntake')) + ': <strong>' + vd.dietIu + ' ' + esc(tr('iuUnit')) + '</strong></p>' +
      supplementFigure(tr('nutritionSupplementAdvice'), vd.suggestedSupplementIu, tr('nutritionVitDSupplementUnit')) + '</div>';

    if (result.protein) {
      var pr = result.protein;
      html += '<div class="card"><div class="card-head"><span class="ico">🍳</span><h3>' + esc(tr('nutritionSectionProtein')) + '</h3></div>' +
        '<p>' + esc(tr('nutritionEstimatedIntake')) + ': <strong>' + pr.intakeG + ' ' + esc(tr('gramUnit')) + '</strong> / ' +
        esc(tr('nutritionTarget')) + ' ' + pr.targetG + ' ' + esc(tr('gramUnit')) + '</p>' +
        '<div class="progress-bar"><div style="width:' + Math.min(100, Math.round(pr.intakeG / pr.targetG * 100)) + '%"></div></div>';
      html += pr.sufficient
        ? '<p class="status-line good">✓ ' + esc(tr('nutritionEnough')) + '</p>'
        : '<p>' + esc(tr('nutritionGap')) + ' ' + pr.gapG + ' ' + esc(tr('nutritionProteinGap')) + '</p>' +
          '<p class="muted">' + esc(tr('nutritionProteinIdea')) + ' ' + esc(tr('nutritionEggsPerDay').replace('{n}', pr.exampleEggs)) + '</p>';
      html += '</div>';
    }

    html += '<div class="card warn"><p>' + esc(tr('nutritionConfirmDoctor')) + '</p></div>';
    return html;
  }

  /* ---------- nutrition wizard ---------- */

  function renderNutritionWizard() {
    var steps = ['calcium', 'vitaminD', 'protein', 'result'];
    var stepId = steps[nutrition.step];
    var html = '<div class="step-dots">' + steps.map(function (_, i) { return '<span class="' + (i <= nutrition.step ? 'on' : '') + '"></span>'; }).join('') + '</div>';
    html += '<p class="muted">' + esc(tr('step')) + ' ' + (nutrition.step + 1) + ' ' + esc(tr('of')) + ' ' + steps.length + '</p>';

    if (stepId === 'calcium') {
      html += '<h2>' + esc(tr('nutritionSectionCalcium')) + '</h2><p>' + esc(tr('nutritionFoodFrequencyIntro')) + '</p>';
      html += C.CALCIUM_FOODS.map(function (f) {
        return freqRow('ca_' + f.id, loc(f.name), nutrition.draft.calcium[f.id], f.id, loc(f.serving));
      }).join('');
    } else if (stepId === 'vitaminD') {
      html += '<h2>' + esc(tr('nutritionSectionVitD')) + '</h2>';
      html += '<label for="sunMinutes">' + esc(tr('nutritionSunQuestion')) + '</label>' +
        sliderField({ id: 'sunMinutes', step: 5, min: 0, max: 600, sliderMax: 300, unit: tr('minutesPerWeekUnit'),
          label: tr('nutritionSunQuestion'), value: nutrition.draft.sunMinutesPerWeek });
      html += '<p style="margin-top:18px;">' + esc(tr('nutritionFoodFrequencyIntro')) + '</p>';
      html += C.VITAMIN_D_FOODS.map(function (f) {
        return freqRow('vd_' + f.id, loc(f.name), nutrition.draft.vitaminD[f.id], f.id, loc(f.serving));
      }).join('');
    } else if (stepId === 'protein') {
      html += '<h2>' + esc(tr('nutritionSectionProtein')) + '</h2>';
      html += '<label for="weightKg">' + esc(tr('nutritionWeightQuestion')) + '</label>' +
        sliderField({ id: 'weightKg', step: 0.5, min: 25, max: 200, sliderMin: 30, sliderMax: 120, start: 55,
          unit: tr('kgUnit'), label: tr('nutritionWeightQuestion'), value: nutrition.draft.weightKg });
      html += '<p style="margin-top:18px;">' + esc(tr('nutritionFoodFrequencyIntroDay')) + '</p>';
      html += C.PROTEIN_FOODS.map(function (f) {
        return freqRow('pr_' + f.id, loc(f.name), nutrition.draft.protein[f.id], f.id, loc(f.serving), true);
      }).join('');
    } else {
      html += '<h2>' + esc(tr('nutritionResultTitle')) + '</h2>';
      html += renderNutritionResultCards(nutrition.result);
    }

    html += '<div class="btn-row" style="margin-top:16px;">';
    if (nutrition.step > 0 && stepId !== 'result') {
      html += '<button type="button" class="btn secondary" data-action="nutrition-back">' + esc(tr('back')) + '</button>';
    }
    if (stepId === 'result') {
      html += '<button type="button" class="btn" data-action="nutrition-save">' + esc(tr('save')) + '</button>';
    } else {
      html += '<button type="button" class="btn" data-action="nutrition-next">' + esc(tr('onboardingNext')) + '</button>';
    }
    html += '</div>';
    html += '<button type="button" class="btn ghost" data-action="nutrition-close">' + esc(tr('cancel')) + '</button>';
    return html;
  }

  /**
   * One food: its name and serving read as one line of text across the
   * whole width, then a slider and a box for how often. Per week tops out
   * at 3 a day; per day at 10.
   */
  function freqRow(id, label, value, foodId, serving, perDay) {
    var icon = FOOD_ICONS[foodId] || '🍽️';
    return '<div class="freq-row"><div class="freq-head">' +
      '<span class="freq-ico" aria-hidden="true">' + icon + '</span>' +
      '<span class="freq-text"><span class="freq-food">' + esc(label) + '</span>' +
      (serving ? ' <span class="freq-serving">' + esc(serving) + '</span>' : '') + '</span></div>' +
      sliderField({ id: id, compact: true, step: 1, min: 0, max: perDay ? 10 : 21, placeholder: '0', value: value,
        unit: tr(perDay ? 'nutritionServingsPerDay' : 'nutritionServingsPerWeek'),
        label: label + (serving ? ' ' + serving : '') }) + '</div>';
  }

  function collectNutritionStep() {
    var steps = ['calcium', 'vitaminD', 'protein', 'result'];
    var stepId = steps[nutrition.step];
    if (stepId === 'calcium') {
      C.CALCIUM_FOODS.forEach(function (f) {
        var el = document.getElementById('ca_' + f.id);
        if (el) nutrition.draft.calcium[f.id] = el.value === '' ? 0 : parseFloat(el.value);
      });
    } else if (stepId === 'vitaminD') {
      var sun = document.getElementById('sunMinutes');
      if (sun) nutrition.draft.sunMinutesPerWeek = sun.value === '' ? 0 : parseFloat(sun.value);
      C.VITAMIN_D_FOODS.forEach(function (f) {
        var el = document.getElementById('vd_' + f.id);
        if (el) nutrition.draft.vitaminD[f.id] = el.value === '' ? 0 : parseFloat(el.value);
      });
    } else if (stepId === 'protein') {
      var weight = document.getElementById('weightKg');
      if (weight) nutrition.draft.weightKg = weight.value === '' ? null : parseFloat(weight.value);
      C.PROTEIN_FOODS.forEach(function (f) {
        var el = document.getElementById('pr_' + f.id);
        if (el) nutrition.draft.protein[f.id] = el.value === '' ? 0 : parseFloat(el.value);
      });
    }
  }

  function openNutrition() {
    var saved = state.nutrition.answers;
    nutrition.draft = saved
      ? JSON.parse(JSON.stringify(saved))
      : { calcium: {}, vitaminD: {}, protein: {}, weightKg: null, sunMinutesPerWeek: null };
    nutrition.step = 0;
    nutrition.result = null;
    nutrition.open = true;
    render();
  }

  /* ---------- move tab ---------- */

  function renderMove() {
    var level = state.balance.currentLevel;
    var exercises = C.getExercisesForPatient(level, computeAvoidTags());
    var groups = [
      { id: 'balance', labelKey: 'moveGroupBalance', freqKey: 'moveBalanceFrequency', icon: '⚖️' },
      { id: 'strength', labelKey: 'moveGroupStrength', freqKey: 'moveStrengthFrequency', icon: '💪' },
      { id: 'posture', labelKey: 'moveGroupPosture', freqKey: 'movePostureFrequency', icon: '🧍' }
    ];
    var reqKey = { chair: 'reqChair', wall: 'reqWall', band: 'reqBand' };

    var html = '<h1>' + esc(tr('tabTitleMove')) + '</h1>';
    html += '<div class="card accent"><span class="badge level">' + esc(tr('balanceLevel' + level)) + '</span>' +
      '<p style="margin-top:10px;">' + esc(tr('moveIntro')) + '</p>' +
      '<p class="muted">🚶 ' + esc(tr('moveWalking')) + '</p>' + anatomyMedia('muscle_support') + '</div>';

    groups.forEach(function (group) {
      html += sectionHead(group.icon, group.labelKey);
      html += '<div class="card"><p class="muted" style="margin:0;">' +
        esc(tr('moveHowOften')) + ': <strong>' + esc(tr(group.freqKey)) + '</strong></p></div>';
      var inGroup = exercises.filter(function (ex) { return ex.group === group.id; });
      html += inGroup.map(function (ex, i) {
        var mediaHtml = mediaBlock(C.getExerciseMedia(ex.id), loc(ex.name));
        var reqs = ex.requires.length
          ? ex.requires.map(function (r) { return '<span class="tag">' + esc(tr(reqKey[r])) + '</span>'; }).join('')
          : '<span class="tag">' + esc(tr('reqNone')) + '</span>';
        return '<div class="card exercise-card">' +
          '<div class="exercise-head"><span class="ex-num" aria-hidden="true">' + (i + 1) + '</span><div>' +
          '<span class="ex-count">' + esc(tr('exerciseNumber')) + ' ' + (i + 1) + ' ' + esc(tr('of')) + ' ' + inGroup.length + '</span>' +
          '<h3>' + esc(loc(ex.name)) + '</h3></div></div>' +
          '<div class="exercise-body' + (mediaHtml ? ' has-media' : '') + '">' +
          (mediaHtml ? '<div class="exercise-visual">' + mediaHtml + '</div>' : '') +
          '<div class="exercise-text">' +
          '<p class="howto-label">' + esc(tr('moveHowTo')) + '</p><p>' + esc(loc(ex.howTo)) + '</p>' +
          '<p><span class="tag">' + esc(tr('exerciseAmount')) + ': ' + esc(loc(ex.amount)) + '</span>' + reqs + '</p>' +
          '</div></div></div>';
      }).join('');
    });

    html += '<div class="card critical"><div class="card-head"><span class="ico">⛔</span><h3>' + esc(tr('moveNeverDo')) + '</h3></div><p>' + esc(tr('moveNeverDoBody')) + '</p></div>';
    return html;
  }

  /* ---------- safety tab ---------- */

  function renderSafety() {
    var checked = state.safety.checkedIds;
    var result = C.computeSafetyScore(checked);
    var rooms = [
      { id: 'bedroom', labelKey: 'safetyRoomBedroom', icon: '🛏️' },
      { id: 'bathroom', labelKey: 'safetyRoomBathroom', icon: '🚿' },
      { id: 'stairs', labelKey: 'safetyRoomStairs', icon: '🪜' },
      { id: 'kitchen', labelKey: 'safetyRoomKitchen', icon: '🍳' },
      { id: 'outdoors', labelKey: 'safetyRoomOutdoors', icon: '🌳' }
    ];

    var html = '<h1>' + esc(tr('tabTitleSafety')) + '</h1>';
    html += sectionHead('🏠', 'secSafetyScore');
    html += '<div class="card accent"><h3>' + esc(tr('safetyScoreLabel')) + ': ' + result.score + ' / ' + result.max + '</h2>' +
      '<div class="progress-bar"><div style="width:' + Math.round(result.score / result.max * 100) + '%"></div></div>' +
      '<p class="muted">' + esc(tr('safetyIntro')) + '</p>';
    if (result.priorityFixes.length) {
      html += '<h3>' + esc(tr('safetyPriorityTitle')) + '</h3><ul class="plain">' +
        result.priorityFixes.map(function (i) { return '<li>' + i.icon + ' ' + esc(loc(i.name)) + '</li>'; }).join('') + '</ul>';
    } else {
      html += '<p class="status-line good">✓ ' + esc(tr('safetyAllDone')) + '</p>';
    }
    if (state.safety.lastAuditDate) {
      html += '<p class="muted">' + esc(tr('safetyLastChecked')) + ': ' + esc(formatDate(state.safety.lastAuditDate)) + '</p>';
    }
    if (C.isSafetyAuditDue(state.safety.lastAuditDate, todayStr())) {
      html += '<p class="muted">🔄 ' + esc(tr('reauditReminder')) + '</p>';
    }
    html += '</div>';

    html += anatomyMedia('hip_fracture');
    html += sectionHead('🔍', 'secSafetyRooms');
    rooms.forEach(function (room) {
      html += '<div class="card"><div class="card-head"><span class="ico">' + room.icon + '</span><h3>' + esc(tr(room.labelKey)) + '</h3></div>';
      html += selfcareMedia('safety_' + room.id, tr(room.labelKey));
      html += C.SAFETY_ITEMS.filter(function (i) { return i.room === room.id; }).map(function (item) {
        var isDone = checked.indexOf(item.id) !== -1;
        return '<button type="button" class="safety-item ' + (isDone ? 'done' : 'todo') + '" data-action="toggle-safety" data-item-id="' + item.id + '" aria-pressed="' + isDone + '">' +
          '<span class="ico" aria-hidden="true">' + item.icon + '</span>' +
          '<span class="txt">' + esc(loc(item.name)) + '</span>' +
          '<span class="state">' + (isDone ? '✓ ' + esc(tr('safetyDone')) : '● ' + esc(tr('safetyTodo'))) + '</span>' +
          '</button>';
      }).join('');
      html += '</div>';
    });

    html += '<button type="button" class="btn" data-action="save-safety-audit">' + esc(tr('safetySave')) + '</button>';
    html += sectionHead('💡', 'secSafetyAdvice');
    html += infoCard('👟', 'footwearTitle', C.CONTENT.footwearBody);
    html += infoCard('👓', 'visionTitle', C.CONTENT.visionBody);
    html += infoCard('💊', 'fallRiskMedsTitle', C.CONTENT.fallRiskMedsBody);
    html += infoCard('🆘', 'gettingUpTitle', C.CONTENT.gettingUpBody);
    return html;
  }

  /* ---------- track tab ---------- */

  function renderTrack() {
    var html = '<h1>' + esc(tr('trackTitle')) + '</h1>';
    html += sectionHead('🦴', 'secTrackBmd');
    html += renderBmdCard();
    html += renderBmdHistory();
    html += sectionHead('📏', 'secTrackBody');
    html += renderHeightCard();
    html += renderChairStandCard();
    html += renderTugCard();
    html += sectionHead('📋', 'secTrackFalls');
    html += renderFallsCard();
    html += renderAdherenceCard();
    return html;
  }

  function renderBmdCard() {
    var logs = state.tracking.bmdLogs || [];
    var spine = C.buildBmdSeries(logs, 'spine');
    var hip = C.buildBmdSeries(logs, 'hip');
    var latest = C.latestBmdEntry(logs);

    var html = '<div class="chart-card"><div class="card-head"><span class="ico">🦴</span><h3>' + esc(tr('bmdTitle')) + '</h3></div>';
    html += '<p class="muted">' + esc(tr('bmdIntro')) + '</p>';

    if (bmdJustSaved) {
      html += '<p class="status-line good">✓ ' + esc(tr('bmdUpdatedStatus')) + '</p>';
      bmdJustSaved = false;
    }
    if (!C.hasBmdData(logs)) {
      html += '<p class="muted">' + esc(tr('bmdNoData')) + '</p>';
    } else {
      if (latest) {
        html += '<p>' + esc(tr('bmdLatestScan')) + ' ' + esc(formatDate(latest.date)) + ': ' +
          (typeof latest.spineT === 'number' ? '<strong>' + esc(tr('bmdSpine')) + ' ' + latest.spineT + '</strong>' : '') +
          (typeof latest.spineT === 'number' && typeof latest.hipT === 'number' ? ' · ' : '') +
          (typeof latest.hipT === 'number' ? '<strong>' + esc(tr('bmdHip')) + ' ' + latest.hipT + '</strong>' : '') +
          '</p>';
      }
      html += deltaChip(C.seriesChange(spine.length >= 2 ? spine : hip, 1), '', true);
      html += '<div class="chart-wrap">' + lineChart({
        title: tr('bmdChartTitle'),
        unit: 'T-score',
        series: [
          { points: spine, color: 'var(--series-1)', name: tr('bmdSpine') },
          { points: hip, color: 'var(--series-2)', name: tr('bmdHip') }
        ],
        refValue: C.T_SCORE_OSTEOPOROSIS,
        refLabel: tr('bmdThresholdOsteoporosis'),
        refColor: 'var(--critical)',
        formatAxis: function (v) { return v.toFixed(1); }
      }) + '</div>';
      html += '<p class="muted">' + esc(tr('bmdHigherBetter')) + '</p>';
    }

    html += '<form id="bmdForm">' +
      '<p class="muted">' + esc(tr('bmdEnterTScores')) + '</p>' +
      '<label for="bmdDate">' + esc(tr('bmdScanDate')) + '</label>' +
      dateField({ id: 'bmdDate', choices: [{ days: 0, key: 'dateToday' }, { days: -30, key: 'dateThisMonth' }] }) +
      '<label for="bmdSpineT">' + esc(tr('bmdSpine')) + '</label>' +
      tScoreSlider('bmdSpineT', '', tr('bmdSpine')) +
      '<label for="bmdHipT">' + esc(tr('bmdHip')) + '</label>' +
      tScoreSlider('bmdHipT', '', tr('bmdHip')) +
      '<button type="button" class="btn secondary" style="margin-top:12px;" data-action="save-bmd">' + esc(tr('bmdAdd')) + '</button>' +
      '</form></div>';
    return html;
  }

  function renderBmdHistory() {
    var logs = (state.tracking.bmdLogs || []).filter(function (e) { return C.lowestTScore(e) !== null; });
    var html = '<div class="card"><div class="card-head"><span class="ico">📋</span><h3>' + esc(tr('bmdPreviousResults')) + '</h3></div>';
    if (!logs.length) {
      html += '<p class="muted">' + esc(tr('bmdNoData')) + '</p>';
    } else {
      html += '<table class="data"><thead><tr>' +
        '<th>' + esc(tr('bmdScanDate')) + '</th>' +
        '<th>' + esc(tr('bmdSpine')) + '</th>' +
        '<th>' + esc(tr('bmdHip')) + '</th></tr></thead><tbody>' +
        logs.slice().reverse().map(function (entry) {
          return '<tr><td>' + esc(formatDate(entry.date)) + '</td>' +
            '<td>' + (typeof entry.spineT === 'number' ? entry.spineT : '—') + '</td>' +
            '<td>' + (typeof entry.hipT === 'number' ? entry.hipT : '—') + '</td></tr>';
        }).join('') + '</tbody></table>';
    }
    return html + '</div>';
  }

  function renderHeightCard() {
    var logs = state.tracking.heightLogs;
    var baseline = state.tracking.heightBaseline;
    var latest = latestEntry(logs);
    var flagged = latest && C.checkHeightLoss(baseline, latest.cm);
    var points = C.buildTimeSeries(logs, 'cm');

    var html = '<div class="chart-card"><div class="card-head"><span class="ico">📏</span><h3>' + esc(tr('heightChartTitle')) + '</h3></div>';
    if (latest) html += '<p class="chart-latest">' + latest.cm + ' <span class="muted" style="font-size:1rem;">cm</span></p>';
    html += deltaChip(C.seriesChange(points, 1), 'cm', true);
    html += '<div class="chart-wrap">' + lineChart({
      points: points, title: tr('heightChartTitle'), unit: 'cm', valueHeader: tr('heightTitle'),
      refValue: baseline ? baseline - C.HEIGHT_LOSS_FLAG_CM : undefined,
      refLabel: baseline ? '-' + C.HEIGHT_LOSS_FLAG_CM + ' cm' : '',
      refColor: 'var(--critical)',
      formatAxis: function (v) { return v.toFixed(1); }
    }) + '</div>';
    if (flagged) html += '<p class="status-line bad">⚠ ' + esc(tr('heightLossWarning')) + '</p>';
    else if (latest) html += '<p class="status-line good">✓ ' + esc(tr('heightLossOk')) + '</p>';
    html += '<label>' + esc(tr('heightCurrent')) + '</label>' + heightWheel('heightInput') +
      '<button type="button" class="btn secondary" style="margin-top:10px;" data-action="save-height">' + esc(tr('save')) + '</button>' +
      '<p class="muted">' + esc(tr('heightEvery6Months')) + '</p>' + anatomyMedia('spine_fracture') + '</div>';
    return html;
  }

  /** Heights in half centimetres, starting at the last one measured. */
  function heightWheel(id) {
    var latest = latestEntry(state.tracking.heightLogs);
    var baseline = state.tracking.heightBaseline;
    // Every height the rules accept, and no other.
    var rule = C.RECORD_SCHEMAS.checkin.fields.heightCm;
    var values = [];
    for (var cm = rule.min; cm <= rule.max; cm += 0.5) values.push({ value: cm, label: cm.toFixed(1) });
    return wheelField({
      id: id, values: values, start: latest ? latest.cm : (state.profile.sex === 'male' ? 165 : 155),
      label: tr('heightCurrent'), unit: tr('cmUnit'), prompt: tr('heightDialPrompt'),
      readout: function (value) {
        if (typeof baseline !== 'number') return tr('heightReadout').replace('{cm}', value.toFixed(1));
        var change = Math.round((value - baseline) * 10) / 10;
        return tr('heightReadoutChange').replace('{cm}', value.toFixed(1))
          .replace('{change}', (change > 0 ? '+' : '') + change.toFixed(1) + ' ' + tr('cmUnit'));
      }
    });
  }

  /** Saving a dial nobody has turned: point at it instead of doing nothing. */
  function nudgeWheel(id) {
    var hint = document.getElementById(id + 'Readout');
    if (hint) hint.classList.add('nudge');
    var dial = document.querySelector('.wheel[data-wheel-for="' + id + '"]');
    if (dial) dial.focus();
  }

  function renderChairStandCard() {
    var tests = state.tracking.chairStandTests;
    var latest = latestEntry(tests);
    var norm = C.chairStandNorm(state.profile.age || 70, state.profile.sex || 'female');
    var html = '<div class="chart-card"><div class="card-head"><span class="ico">🪑</span><h3>' + esc(tr('chairStandTitle')) + '</h3></div>';
    html += selfcareMedia('test_chair_stand', tr('chairStandTitle'));
    html += '<p class="muted">' + esc(tr('chairStandInstructions')) + '</p>';
    html += '<div class="card warn" style="margin:10px 0;"><p style="margin:0;">⚠ ' + esc(tr('selfTestSafety')) + '</p></div>';
    if (latest) {
      html += '<p class="chart-latest">' + latest.reps + ' <span class="muted" style="font-size:1rem;">' + esc(tr('reps')) + '</span></p>';
      html += '<p class="status-line ' + (latest.reps >= norm ? 'good' : 'warn') + '">' + (latest.reps >= norm ? '✓ ' + esc(tr('chairStandPass')) : '● ' + esc(tr('chairStandBelow'))) + '</p>';
    }
    html += '<p class="muted">' + esc(tr('chairStandNormLabel')) + ': ' + norm + ' ' + esc(tr('reps')) + '</p>';
    html += deltaChip(C.seriesChange(C.buildTimeSeries(tests, 'reps'), 0), tr('reps'), true);
    html += '<div class="chart-wrap">' + lineChart({
      points: C.buildTimeSeries(tests, 'reps'), title: tr('chairStandChartTitle'), unit: tr('reps'), valueHeader: tr('reps'),
      refValue: norm, refLabel: norm + ' ' + tr('reps'), refColor: 'var(--good)'
    }) + '</div>';
    html += '<div class="timer-display" id="chairStandDisplay">' + chairStandTimer.remaining + ' ' + esc(tr('seconds')) + '</div>';
    html += chairStandTimer.running
      ? '<button type="button" class="btn danger" data-action="stop-chairstand">' + esc(tr('stopTimer')) + '</button>'
      : '<button type="button" class="btn secondary" data-action="start-chairstand">' + esc(tr('startTimer')) + '</button>';
    if (chairStandTimer.awaitingReps) {
      html += '<label for="chairStandRepsField">' + esc(tr('reps')) + '</label>' +
        numberField({ id: 'chairStandRepsField', step: 1, min: 0, max: 60 }) +
        '<button type="button" class="btn" style="margin-top:10px;" data-action="save-chairstand">' + esc(tr('recordResult')) + '</button>';
    }
    html += '</div>';
    return html;
  }

  function renderTugCard() {
    var tests = state.tracking.tugTests;
    var latest = latestEntry(tests);
    var html = '<div class="chart-card"><div class="card-head"><span class="ico">⏱️</span><h3>' + esc(tr('tugTitle')) + '</h3></div>';
    html += selfcareMedia('test_tug', tr('tugTitle'));
    html += '<p class="muted">' + esc(tr('tugInstructions')) + '</p>';
    if (latest) {
      html += '<p class="chart-latest">' + latest.seconds + ' <span class="muted" style="font-size:1rem;">' + esc(tr('seconds')) + '</span></p>';
      html += '<p class="status-line ' + (C.meetsTUG(latest.seconds) ? 'good' : 'warn') + '">' +
        (C.meetsTUG(latest.seconds) ? '✓ ' + esc(tr('tugPass')) : '● ' + esc(tr('tugSlow'))) + '</p>';
    }
    html += deltaChip(C.seriesChange(C.buildTimeSeries(tests, 'seconds'), 1), tr('seconds'), false);
    html += '<div class="chart-wrap">' + lineChart({
      points: C.buildTimeSeries(tests, 'seconds'), title: tr('tugChartTitle'), unit: tr('seconds'), valueHeader: tr('seconds'),
      refValue: C.TUG_THRESHOLD_SECONDS, refLabel: C.TUG_THRESHOLD_SECONDS + 's', refColor: 'var(--critical)',
      formatAxis: function (v) { return v.toFixed(0); }
    }) + '</div>';
    html += '<div class="timer-display" id="tugDisplay">' + tugTimer.elapsed.toFixed(1) + ' ' + esc(tr('seconds')) + '</div>';
    if (tugTimer.notSaved) html += '<p class="status-line warn" role="alert">● ' + esc(tr('tugNotSaved')) + '</p>';
    html += tugTimer.running
      ? '<button type="button" class="btn danger" data-action="stop-tug">' + esc(tr('stopTimer')) + '</button>'
      : '<button type="button" class="btn secondary" data-action="start-tug">' + esc(tr('startTimer')) + '</button>';
    html += '</div>';
    return html;
  }

  function renderFallsCard() {
    var falls = state.tracking.falls;
    var html = '<div class="chart-card"><div class="card-head"><span class="ico">🩹</span><h3>' + esc(tr('fallsChartTitle')) + '</h3></div>';
    if (!falls.length) {
      html += '<p class="status-line good">✓ ' + esc(tr('fallsNone')) + '</p>';
    } else {
      // The graph and a one-line summary; the dates themselves are for the
      // doctor, who sees them in the sheet.
      var months = C.buildMonthlyCounts(falls.map(function (f) { return f.date; }), 6, todayStr());
      var since = months[0].label + '-01';
      var recent = falls.filter(function (f) { return f.date >= since; });
      html += '<div class="chart-wrap">' + barChart({
        points: months, title: tr('fallsChartTitle'), unit: tr('reps'), valueHeader: tr('fallsLogTitle')
      }) + '</div>';
      if (!recent.length) {
        html += '<p class="status-line good">✓ ' + esc(tr('fallsNoneRecent')) + '</p>';
      } else {
        var injuredCount = recent.filter(function (f) { return f.injured; }).length;
        var lastFall = recent.reduce(function (a, b) { return b.date > a.date ? b : a; });
        html += '<p class="status-line warn">● ' + esc([
          recent.length === 1 ? tr('fallsSummaryCountOne') : tr('fallsSummaryCount').replace('{n}', recent.length),
          injuredCount ? tr('fallsSummaryInjured').replace('{n}', injuredCount) : tr('fallsSummaryNotInjured'),
          tr('fallsSummaryLast').replace('{date}', formatDate(lastFall.date))
        ].join(' · ')) + '</p>';
      }
    }
    html += '<form id="fallForm">' +
      dateField({ id: 'fallDate', name: 'date', labelKey: 'fallsLogDate' }) +
      '<label>' + esc(tr('fallsLogInjured')) + '</label>' +
      '<div class="choice-grid">' +
        '<button type="button" class="choice-btn" data-action="set-fall-injured" data-value="true">' + esc(tr('yes')) + '</button>' +
        '<button type="button" class="choice-btn selected" data-action="set-fall-injured" data-value="false">' + esc(tr('no')) + '</button>' +
      '</div>' +
      '<input type="hidden" name="injured" id="fallInjuredField" value="false">' +
      '<label for="fallCause">' + esc(tr('fallsLogCause')) + '</label><input type="text" id="fallCause" name="cause" maxlength="200">' +
      '<button type="button" class="btn secondary" style="margin-top:12px;" data-action="save-fall">' + esc(tr('fallsLogAdd')) + '</button>' +
      '</form></div>';
    return html;
  }

  function renderAdherenceCard() {
    var log = state.medication.adherenceLog;
    if (!state.medication.classId) return '';
    var streak = C.computeAdherenceStreak(log.map(function (a) { return a.date; }), todayStr());
    var html = '<div class="chart-card"><div class="card-head"><span class="ico">💊</span><h3>' + esc(tr('adherenceChartTitle')) + '</h3></div>';
    if (log.length) {
      html += '<div class="chart-wrap">' + barChart({
        points: C.buildMonthlyCounts(log.map(function (a) { return a.date; }), 6, todayStr()),
        title: tr('adherenceChartTitle'), valueHeader: tr('adherenceTitle')
      }) + '</div>';
    } else {
      html += '<p class="muted">' + esc(tr('drugAdherenceEmpty')) + '</p>';
    }
    if (streak > 1) html += '<p class="status-line good">🔥 ' + esc(tr('adherenceStreak')) + ': ' + streak + ' ' + esc(tr('days')) + '</p>';
    html += '</div>';
    return html;
  }

  /* ---------- alert tab ---------- */

  function renderAlert() {
    var justFell = state.tracking.falls.length && latestEntry(state.tracking.falls).injured &&
      C.daysBetween(latestEntry(state.tracking.falls).date, todayStr()) <= 1;

    var html = '<h1>' + esc(tr('alertTitle')) + '</h1>';
    if (justFell) html += '<div class="card critical"><p style="margin:0;">🩹 ' + esc(tr('alertAfterFall')) + '</p></div>';
    html += '<p class="muted">' + esc(tr('alertIntro')) + '</p>';

    html += sectionHead('⚠️', 'secAlertSigns');
    html += C.RED_FLAGS.map(function (flag) {
      return '<div class="alert-card ' + flag.severity + '">' +
        '<span class="sev">' + flag.icon + ' ' + esc(tr(flag.severity === 'critical' ? 'alertSeverityCritical' : 'alertSeveritySerious')) + '</span>' +
        '<div class="sign">' + esc(tr(flag.key)) + '</div>' +
        '<div class="action">→ ' + esc(tr(flag.actionKey)) + '</div>' +
        '</div>';
    }).join('');

    html += sectionHead('📞', 'secAlertCall');
    html += '<div class="call-bar">' +
      '<a class="btn danger" href="tel:' + C.ALERT_CONTACTS.emsPhone + '">📞 ' + esc(tr('alertCallEms')) + '</a>' +
      '<a class="btn secondary" href="tel:' + C.ALERT_CONTACTS.hospitalPhone.replace(/\s/g, '') + '">🏥 ' + esc(tr('alertCallClinic')) + ' ' + esc(C.ALERT_CONTACTS.hospitalPhone) + '</a>' +
      '</div>';
    return html;
  }

  /* ---------- resources ---------- */

  /** Dr. Sorawut's own site leads the tab: home page first, then the three matching articles. */
  function doctorSiteCard() {
    var site = C.DOCTOR_SITE;
    var home = C.doctorSiteUrl('', state.lang);
    return sectionHead('🩺', 'secDoctorSite') +
      '<div class="card site-card">' +
      '<p class="site-name">' + esc(loc(site.name)) + '</p>' +
      '<p class="muted" style="margin:4px 0 2px;">' + esc(tr('doctorSiteTagline')) + '</p>' +
      '<span class="site-url">' + esc(home.replace(/^https:\/\//, '').replace(/\/$/, '')) + '</span>' +
      '<a class="btn" href="' + esc(home) + '" target="_blank" rel="noopener">🌐 ' + esc(tr('doctorSiteOpen')) + '</a>' +
      '<h4 style="margin:14px 0 2px;">' + esc(tr('doctorSiteArticles')) + '</h4>' +
      '<div class="link-list">' + site.pages.map(function (page) {
        return '<a href="' + esc(C.doctorSiteUrl(page.path, state.lang)) + '" target="_blank" rel="noopener">' +
          '<span class="ico" aria-hidden="true">' + page.icon + '</span><span class="title">' + esc(loc(page.title)) + '</span></a>';
      }).join('') + '</div></div>';
  }

  function renderKnowledge() {
    var html = '<h1>' + esc(tr('tabTitleKnowledge')) + '</h1>';
    html += doctorSiteCard();
    html += sectionHead('📖', 'secLearnBasics');
    [['learnWhatIsTitle', 'boneWhatIsBody', '🦴', null, 'bone_loss'], ['learnTScoreTitle', 'learnTScoreBody', '📊', null],
     ['learnScreeningTitle', 'learnScreeningBody', '🩻', 'learnScreening', 'dxa_scan'], ['learnMedMattersTitle', 'learnMedMattersBody', '💊', null],
     ['learnExpectTitle', 'learnExpectBody', '🎯', null]].forEach(function (panel) {
      html += '<div class="card"><div class="card-head"><span class="ico">' + panel[2] + '</span><h3>' + esc(tr(panel[0])) + '</h3></div>' +
        '<p>' + esc(tr(panel[1])) + '</p>' + (panel[3] ? bulletList(panel[3]) : '') + (panel[4] ? anatomyMedia(panel[4]) : '') + '</div>';
    });
    html += sectionHead('🔗', 'secLearnMore');
    html += '<div class="card link-list">' + C.RESOURCE_LINKS.map(function (link) {
      var card = C.renderResourceCard(link, state.lang);
      return '<a href="' + esc(link.url) + '" target="_blank" rel="noopener"><span class="title">' + esc(card.title) + '</span><span class="desc">' + esc(card.description) + '</span></a>';
    }).join('') + '</div>';
    return html;
  }

  /* ---------- monthly check-in ---------- */

  function buildCheckinSteps() {
    var steps = ['falls'];
    if (state.medication.classId) steps.push('medication');
    if (C.isHeightCheckDue(latestEntry(state.tracking.heightLogs) ? latestEntry(state.tracking.heightLogs).date : null, todayStr())) steps.push('height');
    if (C.isSelfTestDue(lastSelfTestDate(), todayStr())) steps.push('selftest');
    steps.push('done');
    return steps;
  }

  function renderCheckin() {
    var stepId = checkin.steps[checkin.index];
    var html = '<div class="step-dots">' + checkin.steps.map(function (_, i) { return '<span class="' + (i <= checkin.index ? 'on' : '') + '"></span>'; }).join('') + '</div>';
    html += '<p class="muted">' + esc(tr('monthlyCheckinTitle')) + ' — ' + esc(tr('step')) + ' ' + (checkin.index + 1) + ' ' + esc(tr('of')) + ' ' + checkin.steps.length + '</p>';

    if (stepId === 'falls') {
      html += '<h2>' + esc(tr('checkinStepFalls')) + '</h2><p class="muted">' + esc(tr('checkinStepFallsHelp')) + '</p>';
      if (checkin.fallLogged) {
        html += '<p class="status-line warn">✓ ' + esc(tr('checkinFallLogged')) + '</p>' +
          '<button type="button" class="btn" data-action="checkin-next">' + esc(tr('onboardingNext')) + '</button>';
      } else {
        html += '<div id="checkinFallForm" hidden>' +
          '<label for="checkinFallDate">' + esc(tr('fallsLogDate')) + '</label>' +
          dateField({ id: 'checkinFallDate' }) +
          '<label>' + esc(tr('fallsLogInjured')) + '</label>' +
          '<div class="choice-grid">' +
            '<button type="button" class="choice-btn" data-action="set-checkin-injured" data-value="true">' + esc(tr('yes')) + '</button>' +
            '<button type="button" class="choice-btn selected" data-action="set-checkin-injured" data-value="false">' + esc(tr('no')) + '</button>' +
          '</div>' +
          '<input type="hidden" id="checkinInjuredField" value="false">' +
          '<label for="checkinFallCause">' + esc(tr('fallsLogCause')) + '</label><input type="text" id="checkinFallCause" maxlength="200">' +
          '<button type="button" class="btn" style="margin-top:12px;" data-action="checkin-save-fall">' + esc(tr('fallsLogAdd')) + '</button>' +
          '</div>' +
          '<div class="btn-row" id="checkinFallChoice">' +
            '<button type="button" class="btn secondary" data-action="checkin-show-fall-form">' + esc(tr('yes')) + '</button>' +
            '<button type="button" class="btn" data-action="checkin-next">' + esc(tr('no')) + '</button>' +
          '</div>';
      }
    } else if (stepId === 'medication') {
      html += '<h2>' + esc(tr('checkinStepMed')) + '</h2>';
      html += '<div class="stack">' +
        '<button type="button" class="btn" data-action="checkin-med" data-value="ok">' + esc(tr('checkinStepMedOk')) + '</button>' +
        '<button type="button" class="btn secondary" data-action="checkin-med" data-value="missed">' + esc(tr('checkinStepMedMissed')) + '</button>' +
        '</div>';
      if (checkin.missedDoses) html += '<p class="status-line warn" style="margin-top:12px;">⚠ ' + esc(tr('checkinMissedAdvice')) + '</p>';
    } else if (stepId === 'height') {
      html += '<h2>' + esc(tr('checkinStepHeight')) + '</h2>';
      html += '<label>' + esc(tr('heightCurrent')) + '</label>' + heightWheel('checkinHeight') +
        '<div class="stack" style="margin-top:12px;">' +
          '<button type="button" class="btn" data-action="checkin-save-height">' + esc(tr('save')) + '</button>' +
          '<button type="button" class="btn secondary" data-action="checkin-next">' + esc(tr('checkinStepHeightSkip')) + '</button>' +
        '</div>';
    } else if (stepId === 'selftest') {
      html += '<h2>' + esc(tr('checkinStepSelfTest')) + '</h2><p class="muted">' + esc(tr('selfTestSafety')) + '</p>';
      html += '<div class="btn-row">' +
        '<button type="button" class="btn secondary" data-action="checkin-next">' + esc(tr('skip')) + '</button>' +
        '<button type="button" class="btn" data-action="checkin-goto-tests">' + esc(tr('checkinStepSelfTestGo')) + '</button>' +
        '</div>';
    } else {
      html += '<h2>✓ ' + esc(tr('checkinDone')) + '</h2><p>' + esc(tr('checkinDoneBody')) + '</p>' +
        '<button type="button" class="btn" data-action="checkin-finish">' + esc(tr('finish')) + '</button>';
    }

    if (stepId !== 'done') {
      html += '<button type="button" class="btn ghost" data-action="checkin-close">' + esc(tr('cancel')) + '</button>';
    }
    return html;
  }

  function completeCheckin() {
    state.monthlyCheckin.lastDate = todayStr();
    checkin.open = false;
    saveState();
    enqueueSyncRecord('checkin', {
      falls: checkin.fallLogged ? 1 : 0,
      missedDoses: checkin.missedDoses ? 1 : 0,
      balanceLevel: state.balance.currentLevel,
      boneStatus: state.boneStatus,
      fallRisk: state.fallRisk
    });
    checkin.fallLogged = false;
    checkin.missedDoses = false;
    render();
  }

  function logFall(dateStr, injured, cause) {
    state.tracking.falls.push({ date: dateStr || todayStr(), injured: !!injured, cause: cause || '' });
    recomputeBalanceLevel();
    saveState();
    enqueueSyncRecord('falls', { injured: injured ? 1 : 0, cause: cause || '' });
  }

  /* ---------- dose reminder ---------- */

  function currentDoseReminder() {
    var med = medStatus();
    if (!med || med.needsStartDate || med.takenToday) return null;
    return C.doseReminderState(med.nextDue, todayStr());
  }

  function maybeOpenDoseReminder() {
    var reminder = currentDoseReminder();
    if (C.shouldShowDoseReminder(reminder, state.reminderShownDate, todayStr())) {
      reminderOpen = true;
      notifyDoseOnPhone(reminder);
    }
  }

  function notificationsSupported() {
    return typeof window.Notification !== 'undefined';
  }

  /**
   * A phone-level notification is best effort: browsers only allow it while
   * the app has been opened, and iOS drops scheduled web notifications
   * entirely. The calendar alarm in the .ics file is the dependable path,
   * so both are offered side by side.
   */
  function notifyDoseOnPhone(reminder) {
    if (!reminder || !notificationsSupported() || Notification.permission !== 'granted') return;
    if (state.notificationSentDate === todayStr()) return;
    var med = medStatus();
    if (!med) return;
    var body = reminder.overdue
      ? tr('reminderOverdue').replace('{n}', Math.abs(reminder.daysUntil))
      : (reminder.dueToday ? tr('reminderDueToday') : tr('reminderDaysLeft').replace('{n}', reminder.daysUntil));
    try {
      new Notification(loc(med.med.name), { body: body, icon: 'icon.svg', tag: 'osteo-dose' });
      state.notificationSentDate = todayStr();
      saveState();
    } catch (e) {}
  }

  function renderDoseReminder() {
    var reminder = currentDoseReminder();
    if (!reminder) return '';
    var med = medStatus();
    var headline = reminder.overdue
      ? tr('reminderOverdue').replace('{n}', Math.abs(reminder.daysUntil))
      : (reminder.dueToday ? tr('reminderDueToday') : tr('reminderDaysLeft').replace('{n}', reminder.daysUntil));

    var html = '<div class="card-head"><span class="ico" style="font-size:2rem;">' + med.med.icon + '</span>' +
      '<h2 style="margin:0;">' + esc(tr('reminderTitle')) + '</h2></div>';
    html += '<p class="' + (reminder.overdue ? 'status-line bad' : 'status-line warn') + '">' + esc(headline) + '</p>';
    html += '<p><strong>' + esc(loc(med.med.name)) + '</strong><br>' + esc(formatDate(reminder.nextDue)) + '</p>';
    html += '<p>' + esc(tr('reminderBody')) + '</p>';

    html += '<a class="btn" href="' + buildIcsDataUri(med.med, reminder.nextDue) + '" download="osteo-reminder.ics">📅 ' + esc(tr('reminderAddCalendar')) + '</a>';
    html += '<p class="muted">' + esc(tr('reminderCalendarNote')) + '</p>';

    if (notificationsSupported()) {
      if (Notification.permission === 'granted') {
        html += '<p class="status-line good">✓ ' + esc(tr('reminderNotificationsOn')) + '</p>';
      } else if (Notification.permission === 'denied') {
        html += '<p class="muted">' + esc(tr('reminderNotificationsBlocked')) + '</p>';
      } else {
        html += '<button type="button" class="btn secondary" data-action="enable-notifications">🔔 ' + esc(tr('reminderEnableNotifications')) + '</button>';
      }
    }

    html += '<button type="button" class="btn ghost" data-action="dismiss-reminder">' + esc(tr('reminderDismiss')) + '</button>';
    return html;
  }

  /* ---------- A2HS ---------- */

  window.addEventListener('beforeinstallprompt', function (e) {
    e.preventDefault();
    deferredInstallPrompt = e;
    renderA2hs();
  });

  /**
   * LINE opens links in its own browser, where the app cannot be added to the
   * home screen, works only online, and may lose what it saves. Most patients
   * will be sent the link in LINE, so the app says so and offers the way out:
   * LINE opens any link carrying openExternalBrowser=1 in the phone's browser.
   */
  function inLineApp() {
    return /\bLine\//i.test(navigator.userAgent || '');
  }

  function externalBrowserUrl() {
    var url = new URL(location.href);
    url.searchParams.set('openExternalBrowser', '1');
    return url.toString();
  }

  function lineNotice() {
    return '<div class="card warn" role="note"><p>' + esc(tr('lineBrowserNotice')) + '</p>' +
      '<a class="btn secondary" href="' + esc(externalBrowserUrl()) + '">' + esc(tr('lineBrowserOpen')) + '</a></div>';
  }

  function isStandalone() {
    return window.matchMedia('(display-mode: standalone)').matches || window.navigator.standalone === true;
  }

  /**
   * Where the app is open, as far as adding it to the home screen goes. Each
   * phone and browser puts the button somewhere else, so the guide shows only
   * the steps for this one. iPadOS Safari calls itself a Mac; touch gives it away.
   */
  function installPlatform() {
    var ua = navigator.userAgent || '';
    if (isStandalone()) return 'installed';
    if (inLineApp() || /FBAN|FBAV|Instagram/i.test(ua)) return 'inapp';
    var ios = /iPhone|iPad|iPod/.test(ua) || (/Macintosh/.test(ua) && navigator.maxTouchPoints > 1);
    if (ios) return /CriOS|EdgiOS/.test(ua) ? 'ios-chrome' : /FxiOS|OPiOS/.test(ua) ? 'ios-other' : 'ios-safari';
    if (/Android/i.test(ua)) return /SamsungBrowser/i.test(ua) ? 'android-samsung' : 'android';
    return 'desktop';
  }

  /** iPhone Safari has no install prompt: the patient needs to be told where the button is. */
  function isIosSafari() { return installPlatform() === 'ios-safari'; }

  // The buttons as the phone draws them, so the patient knows what to look for.
  var INSTALL_GLYPHS = {
    share: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 15V3M7.5 7.5 12 3l4.5 4.5" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/><path d="M8 10H5.5v10.5h13V10H16" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/></svg>',
    add: '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3.5" y="3.5" width="17" height="17" rx="4" fill="none" stroke="currentColor" stroke-width="2"/><path d="M12 8v8M8 12h8" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>',
    more: '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="5" r="2" fill="currentColor"/><circle cx="12" cy="12" r="2" fill="currentColor"/><circle cx="12" cy="19" r="2" fill="currentColor"/></svg>',
    menu: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 6h16M4 12h16M4 18h16" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>',
    tap: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 11V5.5a1.5 1.5 0 0 1 3 0V10m0-1.5a1.5 1.5 0 0 1 3 0V11m0-1a1.5 1.5 0 0 1 3 0v4.5c0 3.5-2.5 6-6 6s-4.5-1.5-6.5-4l-1.8-2.6a1.4 1.4 0 0 1 2.2-1.7L9 14" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>'
  };

  function installSteps(where) {
    var steps = {
      'ios-safari': [['share', 'installIosSafari1'], ['add', 'installIosSafari2'], ['tap', 'installIosSafari3']],
      'ios-chrome': [['share', 'installIosChrome1'], ['add', 'installIosSafari2'], ['tap', 'installIosSafari3']],
      android: [['more', 'installAndroid1'], ['add', 'installAndroid2'], ['tap', 'installAndroid3']],
      'android-samsung': [['menu', 'installSamsung1'], ['add', 'installSamsung2'], ['tap', 'installAndroid3']]
    }[where] || [];
    return '<ol class="install-steps">' + steps.map(function (step, i) {
      return '<li><span class="step-n">' + (i + 1) + '</span><span class="step-ico">' + INSTALL_GLYPHS[step[0]] + '</span>' +
        '<span class="step-text">' + esc(tr(step[1])) + '</span></li>';
    }).join('') + '</ol>';
  }

  function renderInstallGuide() {
    var where = installPlatform();
    var html = '<div class="card-head"><img class="install-icon" src="apple-touch-icon.png" alt="" width="48" height="48">' +
      '<h2 style="margin:0;">' + esc(tr('installTitle')) + '</h2></div>';
    if (where === 'installed') {
      html += '<p class="status-line good">✓ ' + esc(tr('installDone')) + '</p>';
    } else if (where === 'inapp') {
      html += lineNotice();
    } else {
      html += '<p>' + esc(tr('installWhy')) + '</p>';
      if (deferredInstallPrompt) {
        // Android Chrome (and desktop Chrome) can install in one tap.
        html += '<p>' + esc(tr('installOneTap')) + '</p>' +
          '<button type="button" class="btn" data-action="install-a2hs">' + esc(tr('installNow')) + '</button>';
      } else if (where === 'desktop') {
        html += '<p>' + esc(tr('installDesktop')) + '</p><img class="install-qr" src="app-qr.png" alt="QR" width="200" height="200">';
      } else if (where === 'ios-other') {
        html += '<p>' + esc(tr('installIosOther')) + '</p><p class="big-hn" style="font-size:1.1rem;letter-spacing:0;">' + esc(location.origin + '/') + '</p>' +
          installSteps('ios-safari');
      } else {
        html += installSteps(where);
      }
      if (where !== 'desktop') {
        html += '<div class="install-result"><img src="apple-touch-icon.png" alt="" width="56" height="56">' +
          '<span><strong>' + esc(tr('appName')) + '</strong><br><span class="muted">' + esc(tr('installResult')) + '</span></span></div>';
      }
    }
    return html + '<button type="button" class="btn secondary" style="margin-top:14px;" data-action="close-install">' + esc(tr('close')) + '</button>';
  }

  function renderA2hs() {
    var banner = $('#a2hsBanner');
    var where = installPlatform();
    // Not before onboarding is done: the banner is fixed to the bottom of the
    // screen and would sit over the questionnaire's Next button.
    if (where === 'installed' || where === 'inapp' || state.a2hsDismissed || !state.registered || !state.boneStatus ||
        installGuideOpen || (where === 'desktop' && !deferredInstallPrompt)) {
      banner.hidden = true;
      document.body.style.paddingBottom = '';
      return;
    }
    banner.hidden = false;
    var bannerText = where.indexOf('ios') === 0 ? tr('a2hsIos') : tr('a2hsPrompt');
    banner.innerHTML = '<p>' + esc(bannerText) + '</p><div class="a2hs-actions">' +
      (deferredInstallPrompt
        ? '<button type="button" class="install" data-action="install-a2hs">' + esc(tr('installNow')) + '</button>'
        : '<button type="button" class="install" data-action="open-install">' + esc(tr('installHow')) + '</button>') +
      '<button type="button" class="dismiss" data-action="dismiss-a2hs">' + esc(tr('a2hsDismiss')) + '</button></div>';
    // The banner floats over the bottom of the page: make room for it, or it
    // covers the footer's links (install, change HN, erase).
    document.body.style.paddingBottom = (88 + banner.offsetHeight + 12) + 'px';
  }

  window.addEventListener('appinstalled', function () {
    deferredInstallPrompt = null;
    state.a2hsDismissed = true;
    saveState();
    render();
  });

  /* ---------- timers ---------- */

  function startChairStandTimer() {
    chairStandTimer.running = true;
    chairStandTimer.remaining = 30;
    chairStandTimer.awaitingReps = false;
    chairStandTimer.intervalId = setInterval(function () {
      chairStandTimer.remaining -= 1;
      if (chairStandTimer.remaining <= 0) {
        clearInterval(chairStandTimer.intervalId);
        chairStandTimer.running = false;
        chairStandTimer.remaining = 0;
        chairStandTimer.awaitingReps = true;
        render();
        return;
      }
      updateTimerDisplays();
    }, 1000);
    render();
  }

  function stopChairStandTimer() {
    clearInterval(chairStandTimer.intervalId);
    chairStandTimer.running = false;
    chairStandTimer.awaitingReps = true;
    render();
  }

  function startTugTimer() {
    tugTimer.running = true;
    tugTimer.elapsed = 0;
    tugTimer.notSaved = false;
    var startTime = Date.now();
    tugTimer.intervalId = setInterval(function () {
      tugTimer.elapsed = (Date.now() - startTime) / 1000;
      updateTimerDisplays();
    }, 100);
    render();
  }

  function stopTugTimer() {
    clearInterval(tugTimer.intervalId);
    tugTimer.running = false;
    var seconds = Math.round(tugTimer.elapsed * 10) / 10;
    if (!C.isUsableTUG(seconds)) {
      tugTimer.notSaved = true;
      render();
      return;
    }
    state.tracking.tugTests.push({ date: todayStr(), seconds: seconds });
    recomputeBalanceLevel();
    saveState();
    enqueueSyncRecord('checkin', { tugSeconds: seconds });
    render();
  }

  function updateTimerDisplays() {
    var chairEl = $('#chairStandDisplay');
    if (chairEl) chairEl.textContent = chairStandTimer.remaining + ' ' + tr('seconds');
    var tugEl = $('#tugDisplay');
    if (tugEl) tugEl.textContent = tugTimer.elapsed.toFixed(1) + ' ' + tr('seconds');
  }

  /* ---------- widget wiring ---------- */

  function wireWidgets() {
    var form = $('#registerForm');
    if (form) {
      form.addEventListener('submit', function (e) {
        e.preventDefault();
        handleRegisterSubmit(form);
      });
    }
    $all('.wheel').forEach(wireWheel);
    var numberInput = $('#onboardingNumberInput');
    if (numberInput) {
      numberInput.addEventListener('input', function () {
        var q = C.ONBOARDING_QUESTIONS[currentQuestionIndex()];
        state.profile[q.field] = numberInput.value === '' ? undefined : parseFloat(numberInput.value);
        $('#onboardingNextBtn').disabled = numberInput.value === '';
      });
    }
  }

  /* ---------- events ---------- */

  document.addEventListener('click', function (e) {
    var el = e.target.closest('[data-action]');
    if (!el) return;
    var action = el.getAttribute('data-action');

    if (action === 'toggle-lang') {
      var hnDraft = $('#hnInput');
      var yearDraft = $('#yobInput');
      if (hnDraft) registrationDraft.hn = hnDraft.value;
      if (yearDraft) registrationDraft.year = yearDraft.value ? parseInt(yearDraft.value, 10) : null;
      state.lang = state.lang === 'th' ? 'en' : 'th';
      saveState(); render();

    } else if (action === 'toggle-clip') {
      toggleClip(el);

    } else if (action === 'go-tab') {
      state.activeTab = el.getAttribute('data-tab');
      saveState(); render();

    } else if (action === 'reg-sex') {
      registrationSex = el.getAttribute('data-value');
      $all('[data-action="reg-sex"]').forEach(function (b) { b.classList.remove('selected'); });
      el.classList.add('selected');
      $('#regSexField').value = registrationSex;

    } else if (action === 'answer') {
      var field = el.getAttribute('data-field');
      var raw = el.getAttribute('data-value');
      var answerType = el.getAttribute('data-type');
      state.profile[field] = answerType === 'boolean' ? raw === 'true' : answerType === 'number' ? Number(raw) : raw;
      if (field === 'priorFragilityFracture' && raw === 'false') delete state.profile.fractureSite;
      if (field === 'tScoreKnown' && raw === 'false') delete state.profile.tScore;
      if (field === 'fallsLast12mo' && !state.profile.fallsLast12mo) delete state.profile.fallWithInjury;
      saveState(); render();

    } else if (action === 'onboarding-next') {
      onboardingIndex = currentQuestionIndex() + 1;
      render();

    } else if (action === 'onboarding-back') {
      var idx = currentQuestionIndex() - 1;
      while (idx >= 0 && !questionApplies(C.ONBOARDING_QUESTIONS[idx])) idx--;
      onboardingIndex = Math.max(0, idx);
      render();

    } else if (action === 'finish-onboarding-review') {
      showingTierResult = false;
      state.activeTab = 'home';
      saveState(); render();

    } else if (action === 'pick-med') {
      pendingMedClassId = el.getAttribute('data-med-id');
      pendingScheduleId = null;
      render();

    } else if (action === 'pick-schedule') {
      pendingScheduleId = el.getAttribute('data-schedule-id');
      render();

    } else if (action === 'save-med-class') {
      var startDate = $('#medStartDate').value;
      if (pendingMedClassId && startDate) {
        var picked = C.getMedClass(pendingMedClassId);
        state.medication.classId = pendingMedClassId;
        state.medication.scheduleId = pendingScheduleId || picked.schedules[0].id;
        state.medication.startDate = startDate;
        pendingMedClassId = null;
        pendingScheduleId = null;
        saveState(); render();
      }

    } else if (action === 'set-med-start') {
      var start = $('#medStartDate').value;
      if (start) { state.medication.startDate = start; saveState(); render(); }

    } else if (action === 'clear-med') {
      var archived = C.archiveMedication(state.medication, todayStr());
      if (archived) {
        if (!state.medicationHistory) state.medicationHistory = [];
        state.medicationHistory.push(archived);
      }
      state.medication = { classId: null, startDate: null, lastTakenDate: null, adherenceLog: [] };
      pendingMedClassId = null;
      saveState(); render();

    } else if (action === 'mark-med-taken') {
      state.medication.lastTakenDate = todayStr();
      state.medication.adherenceLog.push({ date: todayStr() });
      saveState();
      enqueueSyncRecord('adherence', {
        medication: state.medication.classId,
        doseNumber: state.medication.adherenceLog.length
      });
      render();

    } else if (action === 'open-nutrition') {
      openNutrition();

    } else if (action === 'nutrition-next') {
      collectNutritionStep();
      nutrition.step += 1;
      if (nutrition.step === 3) {
        nutrition.result = C.buildNutritionResult(nutrition.draft, state.profile);
      }
      render();

    } else if (action === 'nutrition-back') {
      collectNutritionStep();
      nutrition.step = Math.max(0, nutrition.step - 1);
      render();

    } else if (action === 'nutrition-save') {
      state.nutrition.lastAssessedDate = todayStr();
      state.nutrition.answers = nutrition.draft;
      state.nutrition.result = nutrition.result;
      nutrition.open = false;
      saveState();
      enqueueSyncRecord('nutrition', {
        calciumIntakeMg: nutrition.result.calcium.intakeMg,
        calciumSupplementMg: nutrition.result.calcium.suggestedSupplementMg,
        vitaminDSupplementIu: nutrition.result.vitaminD.suggestedSupplementIu,
        proteinIntakeG: nutrition.result.protein ? nutrition.result.protein.intakeG : ''
      });
      render();

    } else if (action === 'nutrition-close') {
      nutrition.open = false;
      render();

    } else if (action === 'toggle-safety') {
      var itemId = el.getAttribute('data-item-id');
      var pos = state.safety.checkedIds.indexOf(itemId);
      if (pos === -1) state.safety.checkedIds.push(itemId); else state.safety.checkedIds.splice(pos, 1);
      saveState(); render();

    } else if (action === 'save-safety-audit') {
      state.safety.lastAuditDate = todayStr();
      saveState();
      enqueueSyncRecord('checkin', { safetyScore: C.computeSafetyScore(state.safety.checkedIds).score });
      render();

    } else if (action === 'set-fall-injured') {
      $all('[data-action="set-fall-injured"]').forEach(function (b) { b.classList.remove('selected'); });
      el.classList.add('selected');
      $('#fallInjuredField').value = el.getAttribute('data-value');

    } else if (action === 'save-fall') {
      var injured = $('#fallInjuredField').value === 'true';
      logFall($('#fallDate').value, injured, $('#fallCause').value);
      if (injured) state.activeTab = 'alert';
      saveState(); render();

    } else if (action === 'save-height') {
      var cm = parseFloat($('#heightInput').value);
      if (isNaN(cm)) nudgeWheel('heightInput');
      if (!isNaN(cm) && recordProblem({ patientId: 'X', date: todayStr(), type: 'checkin', heightCm: cm })) {
        flagOutOfRange('heightInput');
      } else if (!isNaN(cm) && cm > 0) {
        if (!state.tracking.heightBaseline) state.tracking.heightBaseline = cm;
        state.tracking.heightLogs.push({ date: todayStr(), cm: cm });
        saveState();
        enqueueSyncRecord('checkin', { heightCm: cm });
        render();
      }

    } else if (action === 'start-chairstand') {
      startChairStandTimer();
    } else if (action === 'stop-chairstand') {
      stopChairStandTimer();
    } else if (action === 'save-chairstand') {
      var reps = parseInt($('#chairStandRepsField').value, 10);
      if (!isNaN(reps) && recordProblem({ patientId: 'X', date: todayStr(), type: 'checkin', chairStandReps: reps })) {
        flagOutOfRange('chairStandRepsField');
      } else if (!isNaN(reps) && reps >= 0) {
        state.tracking.chairStandTests.push({ date: todayStr(), reps: reps });
        chairStandTimer.awaitingReps = false;
        chairStandTimer.remaining = 30;
        recomputeBalanceLevel();
        saveState();
        enqueueSyncRecord('checkin', { chairStandReps: reps });
        render();
      }
    } else if (action === 'start-tug') {
      startTugTimer();
    } else if (action === 'stop-tug') {
      stopTugTimer();

    } else if (action === 'save-bmd') {
      var bmdEntry = {
        date: $('#bmdDate').value || todayStr(),
        spineT: parseFloat($('#bmdSpineT').value),
        hipT: parseFloat($('#bmdHipT').value)
      };
      ['spineT', 'hipT'].forEach(function (k) { if (isNaN(bmdEntry[k])) delete bmdEntry[k]; });
      var bmdProblem = C.lowestTScore(bmdEntry) === null ? null : recordProblem({
        patientId: 'X', date: todayStr(), type: 'bmd', scanDate: bmdEntry.date,
        spineT: bmdEntry.spineT === undefined ? '' : bmdEntry.spineT,
        hipT: bmdEntry.hipT === undefined ? '' : bmdEntry.hipT,
        lowestT: C.lowestTScore(bmdEntry)
      });

      if (bmdProblem) {
        flagOutOfRange({ 'invalid spineT': 'bmdSpineT', 'invalid hipT': 'bmdHipT', 'invalid scanDate': 'bmdDate' }[bmdProblem] || 'bmdSpineT');
      } else if (C.lowestTScore(bmdEntry) !== null) {
        if (!state.tracking.bmdLogs) state.tracking.bmdLogs = [];
        state.tracking.bmdLogs.push(bmdEntry);
        state.tracking.bmdLogs.sort(function (a, b) { return a.date < b.date ? -1 : 1; });
        refreshClassification();
        bmdJustSaved = true;
        saveState();
        enqueueSyncRecord('bmd', {
          scanDate: bmdEntry.date,
          spineT: bmdEntry.spineT === undefined ? '' : bmdEntry.spineT,
          hipT: bmdEntry.hipT === undefined ? '' : bmdEntry.hipT,
          lowestT: C.lowestTScore(bmdEntry),
          boneStatus: state.boneStatus
        });
        render();
      }

    } else if (action === 'open-frax') {
      fraxFormOpen = true;
      render();

    } else if (action === 'close-frax') {
      fraxFormOpen = false;
      render();

    } else if (action === 'toggle-frax-factor') {
      // The toggle re-renders the form, so capture the typed fields first.
      collectFraxInputs();
      var factorId = el.getAttribute('data-factor');
      state.frax[factorId] = !state.frax[factorId];
      saveState(); render();

    } else if (action === 'save-frax') {
      collectFraxInputs();
      // 0 % is what gets typed when there is no result to copy; say so rather
      // than quietly sending the app's estimate in its place.
      if (state.frax.majorFractureRisk === 0) { flagOutOfRange('fraxMajor'); return; }
      // The tool column says which of the two the figures are, so an estimate
      // is never read back off the sheet as though a clinician had run FRAX.
      var fraxRecord = fraxRecordNow();
      var fraxProblem = recordProblem(Object.assign({ patientId: 'X', date: todayStr(), type: 'frax' }, fraxRecord));
      if (fraxProblem) {
        flagOutOfRange({
          'invalid weightKg': 'fraxWeight', 'invalid bmi': 'fraxWeight', 'invalid heightCm': 'fraxHeight',
          'invalid majorFractureRisk': 'fraxMajor', 'invalid hipFractureRisk': 'fraxHip'
        }[fraxProblem] || 'fraxWeight');
        return;
      }
      fraxFormOpen = false;
      saveState();
      enqueueSyncRecord('frax', fraxRecord);
      render();

    } else if (action === 'num-step') {
      var stepField = document.getElementById(el.getAttribute('data-target'));
      if (stepField) {
        var stepBy = parseFloat(el.getAttribute('data-step')) || 1;
        var current = parseFloat(stepField.value);
        if (isNaN(current)) current = parseFloat(stepField.getAttribute('data-start')) || 0;
        var stepped = Math.round((current + stepBy) * 100) / 100;
        var lo = stepField.getAttribute('min'), hi = stepField.getAttribute('max');
        if (lo !== null && lo !== '' && stepped < parseFloat(lo)) stepped = parseFloat(lo);
        if (hi !== null && hi !== '' && stepped > parseFloat(hi)) stepped = parseFloat(hi);
        stepField.value = stepped;
        stepField.dispatchEvent(new Event('input', { bubbles: true }));
      }

    } else if (action === 'num-set') {
      var setField = document.getElementById(el.getAttribute('data-target'));
      if (setField) {
        setField.value = el.getAttribute('data-value');
        setField.dispatchEvent(new Event('input', { bubbles: true }));
      }

    } else if (action === 'date-quick') {
      var dateInput = document.getElementById(el.getAttribute('data-target'));
      if (dateInput) {
        var shift = parseInt(el.getAttribute('data-days'), 10) || 0;
        var when = C.parseYMD(todayStr());
        when.setDate(when.getDate() + shift);
        dateInput.value = C.formatYMD(when);
      }

    } else if (action === 'sync-now') {
      el.disabled = true;
      el.textContent = tr('syncSending');
      flushSyncQueue(function () { render(); });

    } else if (action === 'enable-notifications') {
      if (notificationsSupported()) {
        Notification.requestPermission().then(function () {
          notifyDoseOnPhone(currentDoseReminder());
          render();
        });
      }

    } else if (action === 'dismiss-reminder') {
      reminderOpen = false;
      state.reminderShownDate = todayStr();
      saveState(); render();

    } else if (action === 'confirm-registration') {
      if (registrationPending) commitRegistration();

    } else if (action === 'edit-registration') {
      registrationPending = null;
      render();

    } else if (action === 'open-details-change') {
      // Starts at what is registered now: a year off by one is one row away.
      detailsChange = { step: 'form', year: state.patient && state.patient.yearOfBirth ? state.patient.yearOfBirth + 543 : null,
        sex: state.patient ? state.patient.sex : null, error: '' };
      render();

    } else if (action === 'details-sex') {
      detailsChange.sex = el.getAttribute('data-value');
      var pickedYear = $('#detailsYob');
      if (pickedYear && pickedYear.value) detailsChange.year = parseInt(pickedYear.value, 10);
      render();

    } else if (action === 'details-change-close') {
      detailsChange = { step: null, year: null, sex: null, error: '' };
      render();

    } else if (action === 'details-change-edit') {
      detailsChange.step = 'form';
      render();

    } else if (action === 'details-change-check') {
      var yobField = $('#detailsYob');
      var newYear = yobField && yobField.value ? parseInt(yobField.value, 10) : detailsChange.year;
      detailsChange.year = newYear || null;
      var newAge = newYear ? C.deriveAge(newYear) : null;
      var p0 = state.patient || {};
      detailsChange.error = !newYear ? tr('registerYearRequired')
        : (newAge < C.PATIENT_AGE.min || newAge > C.PATIENT_AGE.max) ? tr('registerAgeRange')
        : !detailsChange.sex ? tr('registerSexRequired')
        : (C.normalizeBirthYear(newYear) === p0.yearOfBirth && detailsChange.sex === p0.sex) ? tr('detailsChangeSame') : '';
      if (!detailsChange.error) detailsChange.step = 'confirm';
      render();

    } else if (action === 'details-change-apply') {
      var fixYear = detailsChange.year;
      var fixSex = detailsChange.sex;
      detailsChange = { step: null, year: null, sex: null, error: '' };
      hnChangedNotice = { kind: 'details', until: Date.now() + 60000 };
      applyDetailsChange(fixYear, fixSex);
      render();

    } else if (action === 'open-hn-change') {
      hnChange = { step: 'form', hn: '', error: '' };
      render();

    } else if (action === 'hn-change-close') {
      hnChange = { step: null, hn: '', error: '' };
      render();

    } else if (action === 'hn-change-check') {
      var typed = $('#hnChangeInput') ? $('#hnChangeInput').value : '';
      var newHn = C.normalizeHn(typed);
      hnChange.hn = typed;
      hnChange.error = !newHn ? tr('registerHNRequiredOnly')
        : !C.isValidHn(newHn) ? tr('registerHNInvalid')
        : newHn === state.patient.hn ? tr('hnChangeSame') : '';
      if (!hnChange.error) { hnChange.hn = newHn; hnChange.step = 'confirm'; }
      render();

    } else if (action === 'hn-change-edit') {
      hnChange.step = 'form';
      render();

    } else if (action === 'hn-change-apply') {
      var chosenHn = hnChange.hn;
      hnChange = { step: null, hn: '', error: '' };
      hnChangedNotice = { kind: 'hn', until: Date.now() + 60000 };
      applyHnChange(chosenHn);
      render();

    } else if (action === 'open-reset') {
      resetConfirmOpen = true;
      render();

    } else if (action === 'confirm-consent') {
      if (!$('#reconsentBox').checked) {
        $('#reconsentError').hidden = false;
        $('#reconsentError').textContent = tr('registerConsentRequired');
        return;
      }
      state.consent = consentEvidence();
      state.needsConsent = false;
      consentPromptOpen = false;
      queueRegistration();
      saveState();
      render();
      flushSyncQueue();

    } else if (action === 'close-consent') {
      consentPromptOpen = false;
      render();

    } else if (action === 'open-consent') {
      consentPromptOpen = true;
      render();

    } else if (action === 'close-reset') {
      resetConfirmOpen = false;
      render();

    } else if (action === 'confirm-reset') {
      try { localStorage.removeItem(STORAGE_KEY); } catch (e) {}
      state = defaultState();
      pendingMedClassId = null;
      registrationSex = null;
      registrationDraft = { hn: '', year: null };
      fraxFormOpen = false;
      resetConfirmOpen = false;
      reminderOpen = false;
      checkin = { open: false, steps: [], index: 0, fallLogged: false, missedDoses: false };
      nutrition = { open: false, step: 0, draft: null, result: null };
      onboardingIndex = 0;
      showingTierResult = false;
      saveState(); render();

        } else if (action === 'open-checkin') {
      checkin = { open: true, steps: buildCheckinSteps(), index: 0, fallLogged: false, missedDoses: false };
      render();

    } else if (action === 'checkin-next') {
      checkin.index = Math.min(checkin.steps.length - 1, checkin.index + 1);
      render();

    } else if (action === 'checkin-close') {
      checkin.open = false;
      render();

    } else if (action === 'checkin-show-fall-form') {
      $('#checkinFallForm').hidden = false;
      $('#checkinFallChoice').hidden = true;

    } else if (action === 'set-checkin-injured') {
      $all('[data-action="set-checkin-injured"]').forEach(function (b) { b.classList.remove('selected'); });
      el.classList.add('selected');
      $('#checkinInjuredField').value = el.getAttribute('data-value');

    } else if (action === 'checkin-save-fall') {
      logFall($('#checkinFallDate').value, $('#checkinInjuredField').value === 'true', $('#checkinFallCause').value);
      checkin.fallLogged = true;
      render();

    } else if (action === 'checkin-med') {
      checkin.missedDoses = el.getAttribute('data-value') === 'missed';
      if (checkin.missedDoses) {
        render();
        setTimeout(function () {
          checkin.index = Math.min(checkin.steps.length - 1, checkin.index + 1);
          render();
        }, 2500);
      } else {
        checkin.index = Math.min(checkin.steps.length - 1, checkin.index + 1);
        render();
      }

    } else if (action === 'checkin-save-height') {
      var checkinCm = parseFloat($('#checkinHeight').value);
      if (isNaN(checkinCm)) {
        // Nothing chosen yet; "skip" is the other button.
        nudgeWheel('checkinHeight');
        return;
      }
      if (!isNaN(checkinCm) && recordProblem({ patientId: 'X', date: todayStr(), type: 'checkin', heightCm: checkinCm })) {
        flagOutOfRange('checkinHeight');
        return;
      }
      if (!isNaN(checkinCm) && checkinCm > 0) {
        if (!state.tracking.heightBaseline) state.tracking.heightBaseline = checkinCm;
        state.tracking.heightLogs.push({ date: todayStr(), cm: checkinCm });
        saveState();
        enqueueSyncRecord('checkin', { heightCm: checkinCm });
      }
      checkin.index = Math.min(checkin.steps.length - 1, checkin.index + 1);
      render();

    } else if (action === 'checkin-goto-tests') {
      completeCheckin();
      state.activeTab = 'track';
      saveState(); render();

    } else if (action === 'checkin-finish') {
      completeCheckin();

    } else if (action === 'open-install') {
      installGuideOpen = true;
      render();

    } else if (action === 'close-install') {
      installGuideOpen = false;
      render();

    } else if (action === 'install-a2hs') {
      if (deferredInstallPrompt) {
        deferredInstallPrompt.prompt();
        deferredInstallPrompt.userChoice.then(function (choice) {
          deferredInstallPrompt = null;
          if (choice && choice.outcome === 'accepted') installGuideOpen = false;
          render();
        });
      }
    } else if (action === 'dismiss-a2hs') {
      state.a2hsDismissed = true;
      saveState(); renderA2hs();
    }
  });

  $('#langToggleBtn').addEventListener('click', function () {
    state.lang = state.lang === 'th' ? 'en' : 'th';
    saveState(); render();
  });

  if ('serviceWorker' in navigator) {
    window.addEventListener('load', function () {
      navigator.serviceWorker.register('sw.js').catch(function () {});
    });
  }

  /**
   * Copy deterrents, the JavaScript half. Blocks the routes a patient would
   * reach by accident or casually - right-click, long-press, drag, Ctrl+C.
   * A determined copier still has the page source and the image URLs, and no
   * web app can block a screenshot; this is friction, not protection.
   * Form fields are exempt so patients can still cut and paste what they type.
   */
  (function installCopyDeterrents() {
    function inFormField(target) {
      return !!(target && target.closest && target.closest('input, textarea, select'));
    }
    ['contextmenu', 'dragstart', 'copy', 'cut'].forEach(function (type) {
      document.addEventListener(type, function (e) {
        if (inFormField(e.target)) return;
        e.preventDefault();
      });
    });
  })();

  if (state.registered && state.boneStatus) maybeOpenDoseReminder();
  render();
  flushSyncQueue();
})();
