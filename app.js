/* ==================== TET CBT Mock Test Engine ==================== */
(function () {
  "use strict";

  // ★ Admin Google Sheet Web App URL (google-apps-script.gs से प्राप्त लिंक)
  const SHEET_WEBAPP_URL = "https://script.google.com/macros/s/AKfycby6cjEA8VlBC3Itp64fN3Px1a6_zZlYvcmJAjT9HkDpWgyHhtG8UL7anPFY10udDrmCug/exec";

  const HISTORY_KEY = "tet_cbt_history_v1";

  function sendToAdminSheet(payload) {
    if (!SHEET_WEBAPP_URL || !SHEET_WEBAPP_URL.startsWith("https://")) return;
    try {
      fetch(SHEET_WEBAPP_URL, {
        method: "POST",
        mode: "no-cors",
        headers: { "Content-Type": "text/plain;charset=utf-8" },
        body: JSON.stringify(payload)
      }).catch(() => {});
    } catch {
      // keep exam experience smooth even if offline
    }
  }

  const state = {
    lang: "hi",
    isLoggedIn: false,
    candidateName: "परीक्षार्थी",
    candidateRoll: "TET2026" + Math.floor(1000 + Math.random() * 8999),
    questionCount: 30, // 10, 20, 30, 60, 90, 120, 150 (1 minute per question)
    paperId: null,
    paper: null,
    questions: [],
    currentIndex: 0,
    // responses[index] = null | 0..3 (saved response)
    responses: [],
    // tempSelection = null | 0..3 (currently clicked radio before Save & Next)
    tempSelection: null,
    // statuses[index] = "not-visited" | "not-answered" | "answered" | "marked" | "answered-marked"
    statuses: [],
    totalSeconds: 0,
    remainingSeconds: 0,
    timerId: null,
    examStartTime: null,
    lastResult: null,
    reviewFilter: "all"
  };

  // ==================== DOM HELPERS ====================
  const $ = (id) => document.getElementById(id);

  function showView(viewId) {
    document.querySelectorAll(".view").forEach((v) => v.classList.remove("active"));
    $(viewId).classList.add("active");
    window.scrollTo({ top: 0, behavior: "instant" });
  }

  function getPaperData(paperId) {
    return paperId === "middle" ? window.MIDDLE_PAPER : window.PRIMARY_PAPER;
  }

  // Fisher-Yates shuffle
  function shuffleArray(arr) {
    const a = [...arr];
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  }

  function buildQuestions(paper, count) {
    const numSections = paper.sections.length;
    const perSection = Math.floor(count / numSections);
    let remainder = count % numSections;
    const picked = [];

    paper.sections.forEach((sec) => {
      const secQs = shuffleArray(paper.questions.filter((q) => q.section === sec.id));
      const take = perSection + (remainder > 0 ? 1 : 0);
      if (remainder > 0) remainder -= 1;
      picked.push(...secQs.slice(0, take));
    });
    return picked;
  }

  function generateRoll() {
    return "TET2026" + Math.floor(1000 + Math.random() * 8999);
  }

  function updateAuthUI() {
    const loggedIn = state.isLoggedIn;
    $("login-form-box").classList.toggle("hidden", loggedIn);
    $("logged-in-box").classList.toggle("hidden", !loggedIn);
    $("home-logout-btn").classList.toggle("hidden", !loggedIn);

    if (loggedIn) {
      $("home-welcome-name").textContent = state.candidateName;
      $("home-welcome-roll").textContent = state.candidateRoll;
      $("home-avatar").textContent = getInitial(state.candidateName);
    }
  }

  function loginCandidate() {
    const nameInput = $("candidate-name").value.trim();
    const errEl = $("login-error-msg");
    if (!nameInput) {
      errEl.textContent = "कृपया लॉग इन करने के लिए अपना नाम लिखें।";
      errEl.classList.remove("hidden");
      $("candidate-name").focus();
      return;
    }
    errEl.classList.add("hidden");
    state.candidateName = nameInput;
    state.candidateRoll = $("candidate-roll").value.trim() || generateRoll();
    state.isLoggedIn = true;
    updateAuthUI();

    // Save login securely to Admin Google Sheet (student cannot delete it)
    sendToAdminSheet({
      action: "login",
      name: state.candidateName,
      roll: state.candidateRoll,
      lang: state.lang,
      userAgent: (navigator.userAgent || "").slice(0, 120)
    });
  }

  function logoutSession() {
    const examActive = $("view-exam").classList.contains("active");
    const msg = examActive
      ? "क्या आप लॉग आउट करना चाहते हैं? चल रही परीक्षा समाप्त हो जाएगी और वर्तमान उत्तर सेव नहीं होंगे।"
      : "क्या आप लॉग आउट करना चाहते हैं? नया परीक्षार्थी सत्र शुरू होगा।";

    if (!window.confirm(msg)) return;

    clearInterval(state.timerId);
    closeSubmitModal();
    closeMobilePalette();

    state.isLoggedIn = false;
    state.candidateName = "परीक्षार्थी";
    state.candidateRoll = generateRoll();
    state.paperId = null;
    state.paper = null;
    state.questions = [];
    state.responses = [];
    state.statuses = [];
    state.tempSelection = null;
    state.currentIndex = 0;
    state.lastResult = null;

    $("candidate-name").value = "";
    $("candidate-roll").value = state.candidateRoll;
    $("login-error-msg").classList.add("hidden");
    $("agree-checkbox").checked = false;
    $("begin-exam-btn").disabled = true;

    updateAuthUI();
    renderHistory();
    showView("view-home");
  }

  function formatTime(sec) {
    const m = Math.floor(Math.max(0, sec) / 60);
    const s = Math.max(0, sec) % 60;
    return `${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}`;
  }

  function getInitial(name) {
    const clean = (name || "C").trim();
    return clean ? clean.charAt(0).toUpperCase() : "C";
  }

  // ==================== HISTORY (localStorage) ====================
  function loadHistory() {
    try {
      const raw = localStorage.getItem(HISTORY_KEY);
      return raw ? JSON.parse(raw) : [];
    } catch {
      return [];
    }
  }

  function saveHistoryItem(item) {
    try {
      const list = loadHistory();
      list.unshift(item);
      localStorage.setItem(HISTORY_KEY, JSON.stringify(list.slice(0, 12)));
    } catch {
      // ignore storage errors
    }
  }

  function renderHistory() {
    const list = loadHistory();
    const sec = $("history-section");
    const tbody = $("history-tbody");
    if (!list.length) {
      sec.classList.add("hidden");
      return;
    }
    sec.classList.remove("hidden");
    tbody.innerHTML = list
      .map(
        (h) => `
      <tr>
        <td>${escapeHtml(h.date)}</td>
        <td>${escapeHtml(h.name)}</td>
        <td>${escapeHtml(h.paperLabel)}</td>
        <td><strong>${h.score}/${h.total}</strong> (${h.pct}%)</td>
        <td>${h.accuracy}%</td>
        <td><span class="rev-badge ${h.pct >= 60 ? "correct" : h.pct >= 55 ? "skipped" : "wrong"}">${h.statusText}</span></td>
      </tr>`
      )
      .join("");
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  // ==================== LANGUAGE SWITCH ====================
  function setLanguage(lang) {
    state.lang = lang === "en" ? "en" : "hi";
    document.querySelectorAll(".lang-btn").forEach((b) => {
      b.classList.toggle("active", b.dataset.lang === state.lang);
    });
    const sel = $("exam-lang-select");
    if (sel) sel.value = state.lang;

    if ($("view-exam").classList.contains("active")) {
      renderSectionTabs();
      renderCurrentQuestion();
      updatePaletteSectionHeading();
    } else if ($("view-result").classList.contains("active") && state.lastResult) {
      renderReviewList();
    }
  }

  // ==================== INSTRUCTIONS ====================
  function openInstructions(paperId) {
    if (!state.isLoggedIn) {
      const errEl = $("login-error-msg");
      errEl.textContent = "परीक्षा शुरू करने से पहले कृपया अपना नाम डालकर लॉग इन करें।";
      errEl.classList.remove("hidden");
      $("candidate-name").focus();
      $("login-form-box").scrollIntoView({ behavior: "smooth", block: "center" });
      return;
    }

    state.paperId = paperId;
    state.paper = getPaperData(paperId);
    state.questionCount = Math.min(Number($("exam-mode").value) || 30, state.paper.questions.length);
    state.questions = buildQuestions(state.paper, state.questionCount);

    const mins = state.questions.length; // 1 minute per question
    $("inst-exam-title").textContent = state.lang === "en" ? state.paper.title_en : state.paper.title_hi;
    $("inst-duration").textContent = `${mins} मिनट (${mins} Minutes)`;
    $("inst-total-q").textContent = `${state.questions.length} प्रश्न (${state.questions.length} Questions)`;
    $("inst-candidate-name").textContent = state.candidateName;
    $("inst-candidate-roll").textContent = state.candidateRoll;
    $("inst-avatar").textContent = getInitial(state.candidateName);
    $("inst-paper-pill").textContent = paperId === "middle" ? "Paper II — Middle" : "Paper I — Primary";

    $("agree-checkbox").checked = false;
    $("begin-exam-btn").disabled = true;
    showView("view-instructions");
  }

  // ==================== EXAM INITIALIZATION ====================
  function startExam() {
    clearInterval(state.timerId);
    const n = state.questions.length;
    state.currentIndex = 0;
    state.responses = new Array(n).fill(null);
    state.statuses = new Array(n).fill("not-visited");
    state.statuses[0] = "not-answered";
    state.tempSelection = null;

    state.totalSeconds = n * 60;
    state.remainingSeconds = state.totalSeconds;
    state.examStartTime = Date.now();

    $("exam-header-title").textContent = state.lang === "en" ? state.paper.title_en : state.paper.title_hi;
    $("exam-header-sub").textContent = `${n} रैंडम प्रश्न | ${n} मिनट (1 मिनट/प्रश्न)`;
    $("exam-candidate-name").textContent = state.candidateName;
    $("exam-candidate-roll").textContent = state.candidateRoll;
    $("exam-avatar").textContent = getInitial(state.candidateName);
    $("q-total-num").textContent = String(n);
    $("exam-lang-select").value = state.lang;

    updateTimerDisplay();
    startTimer();
    renderSectionTabs();
    renderCurrentQuestion();
    renderPalette();
    updatePaletteSectionHeading();
    showView("view-exam");
  }

  function startTimer() {
    state.timerId = setInterval(() => {
      state.remainingSeconds -= 1;
      updateTimerDisplay();
      if (state.remainingSeconds <= 0) {
        clearInterval(state.timerId);
        submitExam(true);
      }
    }, 1000);
  }

  function updateTimerDisplay() {
    $("timer-display").textContent = formatTime(state.remainingSeconds);
    const box = $("timer-box");
    box.classList.toggle("warning", state.remainingSeconds <= 300);
  }

  // ==================== SECTION TABS ====================
  function renderSectionTabs() {
    const container = $("section-tabs");
    const activeSec = state.questions[state.currentIndex]?.section;

    container.innerHTML = state.paper.sections
      .map((sec) => {
        const indices = [];
        state.questions.forEach((q, idx) => {
          if (q.section === sec.id) indices.push(idx);
        });
        if (!indices.length) return "";
        const answeredCount = indices.filter((i) => state.responses[i] !== null).length;
        const label = state.lang === "en" ? sec.name_en : sec.name_hi;
        return `
          <button type="button" class="sec-tab ${sec.id === activeSec ? "active" : ""}" data-sec="${sec.id}">
            <span>${escapeHtml(label)}</span>
            <span class="sec-count">${answeredCount}/${indices.length}</span>
          </button>`;
      })
      .join("");

    container.querySelectorAll(".sec-tab").forEach((btn) => {
      btn.addEventListener("click", () => {
        const secId = btn.dataset.sec;
        const firstIdx = state.questions.findIndex((q) => q.section === secId);
        if (firstIdx !== -1) jumpToQuestion(firstIdx);
      });
    });
  }

  function updatePaletteSectionHeading() {
    const activeSecId = state.questions[state.currentIndex]?.section;
    const sec = state.paper.sections.find((s) => s.id === activeSecId);
    if (sec) {
      $("palette-section-name").textContent = state.lang === "en" ? sec.name_en : sec.name_hi;
    }
  }

  // ==================== RENDER QUESTION ====================
  function renderCurrentQuestion() {
    const idx = state.currentIndex;
    const q = state.questions[idx];
    const isEn = state.lang === "en";

    $("q-current-num").textContent = String(idx + 1);
    $("question-text").textContent = `Q${idx + 1}. ${isEn ? q.q_en : q.q_hi}`;

    state.tempSelection = state.responses[idx];
    const opts = isEn ? q.options_en : q.options_hi;
    const letters = ["A", "B", "C", "D"];

    const list = $("options-list");
    list.innerHTML = opts
      .map((optText, oIdx) => {
        const isSelected = state.tempSelection === oIdx;
        return `
          <label class="option-card ${isSelected ? "selected" : ""}" data-opt="${oIdx}">
            <input type="radio" name="cbt-option" value="${oIdx}" ${isSelected ? "checked" : ""} />
            <span class="opt-letter">${letters[oIdx]}</span>
            <span class="opt-text">${escapeHtml(optText)}</span>
          </label>`;
      })
      .join("");

    list.querySelectorAll(".option-card").forEach((card) => {
      card.addEventListener("click", () => {
        const chosen = Number(card.dataset.opt);
        state.tempSelection = chosen;
        list.querySelectorAll(".option-card").forEach((c) => {
          const match = Number(c.dataset.opt) === chosen;
          c.classList.toggle("selected", match);
          c.querySelector("input").checked = match;
        });
      });
    });

    $("btn-prev").disabled = idx === 0;
  }

  // ==================== PALETTE ====================
  function renderPalette() {
    const grid = $("palette-grid");
    let cAns = 0,
      cNotAns = 0,
      cNotVis = 0,
      cMarked = 0,
      cAnsMarked = 0;

    const buttonsHtml = state.questions
      .map((q, idx) => {
        const st = state.statuses[idx];
        if (st === "answered") cAns++;
        else if (st === "not-answered") cNotAns++;
        else if (st === "not-visited") cNotVis++;
        else if (st === "marked") cMarked++;
        else if (st === "answered-marked") cAnsMarked++;

        const isCurrent = idx === state.currentIndex ? "current-q" : "";
        return `<button type="button" class="st-${st} ${isCurrent}" data-qidx="${idx}">${idx + 1}</button>`;
      })
      .join("");

    grid.innerHTML = buttonsHtml;
    $("cnt-answered").textContent = String(cAns);
    $("cnt-not-answered").textContent = String(cNotAns);
    $("cnt-not-visited").textContent = String(cNotVis);
    $("cnt-marked").textContent = String(cMarked);
    $("cnt-answered-marked").textContent = String(cAnsMarked);

    grid.querySelectorAll("button").forEach((btn) => {
      btn.addEventListener("click", () => {
        jumpToQuestion(Number(btn.dataset.qidx));
        closeMobilePalette();
      });
    });
  }

  // ==================== NAVIGATION & ACTIONS ====================
  function jumpToQuestion(targetIdx) {
    if (targetIdx < 0 || targetIdx >= state.questions.length) return;
    state.currentIndex = targetIdx;
    if (state.statuses[targetIdx] === "not-visited") {
      state.statuses[targetIdx] = "not-answered";
    }
    renderSectionTabs();
    renderCurrentQuestion();
    renderPalette();
    updatePaletteSectionHeading();
  }

  function saveAndNext() {
    const idx = state.currentIndex;
    if (state.tempSelection !== null) {
      state.responses[idx] = state.tempSelection;
      state.statuses[idx] = "answered";
    } else {
      state.responses[idx] = null;
      state.statuses[idx] = "not-answered";
    }

    if (idx < state.questions.length - 1) {
      jumpToQuestion(idx + 1);
    } else {
      renderSectionTabs();
      renderPalette();
      openSubmitModal();
    }
  }

  function markForReviewAndNext() {
    const idx = state.currentIndex;
    if (state.tempSelection !== null) {
      state.responses[idx] = state.tempSelection;
      state.statuses[idx] = "answered-marked";
    } else {
      state.responses[idx] = null;
      state.statuses[idx] = "marked";
    }

    if (idx < state.questions.length - 1) {
      jumpToQuestion(idx + 1);
    } else {
      renderSectionTabs();
      renderPalette();
      openSubmitModal();
    }
  }

  function clearResponse() {
    const idx = state.currentIndex;
    state.responses[idx] = null;
    state.tempSelection = null;
    state.statuses[idx] = "not-answered";
    renderSectionTabs();
    renderCurrentQuestion();
    renderPalette();
  }

  function goPrev() {
    if (state.currentIndex > 0) {
      jumpToQuestion(state.currentIndex - 1);
    }
  }

  // ==================== MOBILE PALETTE DRAWER ====================
  function openMobilePalette() {
    $("cbt-sidebar").classList.add("open");
    $("sidebar-backdrop").classList.add("open");
  }
  function closeMobilePalette() {
    $("cbt-sidebar").classList.remove("open");
    $("sidebar-backdrop").classList.remove("open");
  }

  // ==================== SUBMIT MODAL ====================
  function openSubmitModal() {
    const tbody = $("submit-summary-tbody");
    tbody.innerHTML = state.paper.sections
      .map((sec) => {
        const indices = [];
        state.questions.forEach((q, idx) => {
          if (q.section === sec.id) indices.push(idx);
        });
        if (!indices.length) return "";
        const ans = indices.filter((i) => state.statuses[i] === "answered").length;
        const notAns = indices.filter((i) => state.statuses[i] === "not-answered").length;
        const marked = indices.filter(
          (i) => state.statuses[i] === "marked" || state.statuses[i] === "answered-marked"
        ).length;
        const notVis = indices.filter((i) => state.statuses[i] === "not-visited").length;
        const name = state.lang === "en" ? sec.name_en : sec.name_hi;
        return `
          <tr>
            <td><strong>${escapeHtml(name)}</strong></td>
            <td>${indices.length}</td>
            <td>${ans}</td>
            <td>${notAns}</td>
            <td>${marked}</td>
            <td>${notVis}</td>
          </tr>`;
      })
      .join("");
    $("submit-modal").classList.remove("hidden");
  }

  function closeSubmitModal() {
    $("submit-modal").classList.add("hidden");
  }

  // ==================== SUBMIT & RESULT CALCULATION ====================
  function submitExam(autoSubmitted = false) {
    clearInterval(state.timerId);
    closeSubmitModal();
    closeMobilePalette();

    const timeTakenSec = Math.min(state.totalSeconds, state.totalSeconds - state.remainingSeconds);
    let correct = 0;
    let wrong = 0;
    let skipped = 0;

    const sectionStats = state.paper.sections
      .map((sec) => {
        const qs = [];
        state.questions.forEach((q, idx) => {
          if (q.section === sec.id) qs.push({ q, idx });
        });
        if (!qs.length) return null;
        let sc = 0,
          sw = 0,
          ss = 0;
        qs.forEach(({ q, idx }) => {
          const resp = state.responses[idx];
          if (resp === null || resp === undefined) {
            ss++;
            skipped++;
          } else if (resp === q.answer) {
            sc++;
            correct++;
          } else {
            sw++;
            wrong++;
          }
        });
        const attempted = sc + sw;
        return {
          sec,
          total: qs.length,
          correct: sc,
          wrong: sw,
          skipped: ss,
          accuracy: attempted ? Math.round((sc / attempted) * 100) : 0
        };
      })
      .filter(Boolean);

    const total = state.questions.length;
    const pct = total ? Math.round((correct / total) * 100) : 0;
    const attempted = correct + wrong;
    const accuracy = attempted ? Math.round((correct / attempted) * 100) : 0;

    let statusClass = "fail";
    let statusText = "अधिक अभ्यास की आवश्यकता";
    if (pct >= 60) {
      statusClass = "pass";
      statusText = "उत्तीर्ण (Qualified — सामान्य मानक ≥60%)";
    } else if (pct >= 55) {
      statusClass = "borderline";
      statusText = "सीमावर्ती (आरक्षित मानक ≥55%)";
    }

    state.lastResult = {
      correct,
      wrong,
      skipped,
      total,
      pct,
      accuracy,
      timeTakenSec,
      statusClass,
      statusText,
      autoSubmitted,
      sectionStats
    };

    // Save history locally
    const now = new Date();
    const paperLabel = state.paperId === "middle" ? "Paper-II (मिडिल)" : "Paper-I (प्राथमिक)";
    const shortStatus = pct >= 60 ? "उत्तीर्ण" : pct >= 55 ? "सीमावर्ती" : "असफल";
    saveHistoryItem({
      date: now.toLocaleString("hi-IN", { dateStyle: "short", timeStyle: "short" }),
      name: state.candidateName,
      paperLabel,
      score: correct,
      total,
      pct,
      accuracy,
      statusText: shortStatus
    });

    // Build question-by-question answer log for Admin "Answers" tab
    const letters = ["A", "B", "C", "D"];
    const answersLog = state.questions.map((q, idx) => {
      const resp = state.responses[idx];
      const secObj = state.paper.sections.find((s) => s.id === q.section);
      const secName = secObj ? secObj.name_hi : q.section;
      const givenText =
        resp === null || resp === undefined
          ? "छोड़ा गया"
          : `${letters[resp]}. ${q.options_hi[resp]}`;
      const correctText = `${letters[q.answer]}. ${q.options_hi[q.answer]}`;
      const statusLabel =
        resp === null || resp === undefined
          ? "छोड़ा गया"
          : resp === q.answer
          ? "सही"
          : "गलत";
      return {
        qNum: idx + 1,
        section: secName,
        question: q.q_hi,
        given: givenText,
        correct: correctText,
        status: statusLabel
      };
    });

    // Save result + every answer permanently to Admin Google Sheet (student cannot delete it)
    sendToAdminSheet({
      action: "result",
      name: state.candidateName,
      roll: state.candidateRoll,
      paper: paperLabel,
      total,
      correct,
      wrong,
      skipped,
      pct,
      accuracy,
      timeTaken: formatTime(timeTakenSec),
      status: shortStatus,
      answers: answersLog
    });

    renderResultView();
    showView("view-result");
  }

  function renderResultView() {
    const r = state.lastResult;
    $("res-paper-title").textContent = state.lang === "en" ? state.paper.title_en : state.paper.title_hi;
    $("res-score-text").textContent = `${r.correct}/${r.total}`;
    $("res-pct-text").textContent = `${r.pct}%`;
    $("res-candidate-name").textContent = state.candidateName;
    $("res-meta-line").textContent = `रोल नं.: ${state.candidateRoll} | लिया गया समय: ${formatTime(r.timeTakenSec)}${
      r.autoSubmitted ? " | (समय समाप्त होने पर स्वतः जमा)" : ""
    }`;

    const pill = $("res-status-pill");
    pill.className = `status-pill ${r.statusClass}`;
    pill.textContent = r.statusText;

    $("kpi-correct").textContent = String(r.correct);
    $("kpi-wrong").textContent = String(r.wrong);
    $("kpi-skipped").textContent = String(r.skipped);
    $("kpi-accuracy").textContent = `${r.accuracy}%`;

    $("res-section-tbody").innerHTML = r.sectionStats
      .map(
        (s) => `
      <tr>
        <td><strong>${escapeHtml(state.lang === "en" ? s.sec.name_en : s.sec.name_hi)}</strong></td>
        <td>${s.total}</td>
        <td style="color:#1f6b2b;font-weight:700">${s.correct}</td>
        <td style="color:#b72b1e;font-weight:700">${s.wrong}</td>
        <td>${s.skipped}</td>
        <td><strong>${s.correct}/${s.total}</strong></td>
        <td>${s.accuracy}%</td>
      </tr>`
      )
      .join("");

    state.reviewFilter = "all";
    document.querySelectorAll(".filter-btn").forEach((b) => {
      b.classList.toggle("active", b.dataset.filter === "all");
    });
    renderReviewList();
  }

  function renderReviewList() {
    const isEn = state.lang === "en";
    const filter = state.reviewFilter;
    const letters = ["A", "B", "C", "D"];

    const html = state.questions
      .map((q, idx) => {
        const resp = state.responses[idx];
        const status = resp === null || resp === undefined ? "skipped" : resp === q.answer ? "correct" : "wrong";
        if (filter !== "all" && filter !== status) return "";

        const badgeLabel = status === "correct" ? "सही (+1)" : status === "wrong" ? "गलत (0)" : "छोड़ा गया (0)";
        const opts = isEn ? q.options_en : q.options_hi;
        const sec = state.paper.sections.find((s) => s.id === q.section);
        const secName = sec ? (isEn ? sec.name_en : sec.name_hi) : "";

        return `
          <article class="review-item rev-${status}">
            <div class="rev-head">
              <span>प्रश्न ${idx + 1} • ${escapeHtml(secName)}</span>
              <span class="rev-badge ${status}">${badgeLabel}</span>
            </div>
            <div class="rev-q">${escapeHtml(isEn ? q.q_en : q.q_hi)}</div>
            <div class="rev-opts">
              ${opts
                .map((o, oIdx) => {
                  let cls = "";
                  if (oIdx === q.answer) cls = "is-right";
                  else if (oIdx === resp && resp !== q.answer) cls = "is-wrong";
                  const marker = oIdx === q.answer ? " ✓" : oIdx === resp && resp !== q.answer ? " ✗" : "";
                  return `<div class="rev-opt ${cls}"><strong>${letters[oIdx]}.</strong> ${escapeHtml(o)}${marker}</div>`;
                })
                .join("")}
            </div>
            <div class="rev-exp"><strong>व्याख्या (Explanation):</strong> ${escapeHtml(isEn ? q.exp_en : q.exp_hi)}</div>
          </article>`;
      })
      .join("");

    $("review-list").innerHTML = html || `<p style="color:#64748b;padding:12px 0;">इस श्रेणी में कोई प्रश्न नहीं है।</p>`;
  }

  // ==================== EVENT BINDINGS ====================
  function bindEvents() {
    $("candidate-roll").value = state.candidateRoll;
    $("btn-login").addEventListener("click", loginCandidate);
    $("candidate-name").addEventListener("keydown", (e) => {
      if (e.key === "Enter") loginCandidate();
    });
    updateAuthUI();

    document.querySelectorAll(".lang-btn").forEach((btn) => {
      btn.addEventListener("click", () => setLanguage(btn.dataset.lang));
    });

    document.querySelectorAll(".start-paper-btn").forEach((btn) => {
      btn.addEventListener("click", () => openInstructions(btn.dataset.paper));
    });

    document.querySelectorAll(".logout-trigger").forEach((btn) => {
      btn.addEventListener("click", logoutSession);
    });

    $("clear-history-btn").addEventListener("click", () => {
      const ok = window.confirm(
        "यह केवल आपके इस डिवाइस से इतिहास हटाएगा। मुख्य Admin रिकॉर्ड सुरक्षित रहेगा और उसे केवल Admin ही मिटा सकता है। जारी रखें?"
      );
      if (!ok) return;
      localStorage.removeItem(HISTORY_KEY);
      renderHistory();
    });

    // Instructions
    $("back-to-home-btn").addEventListener("click", () => {
      renderHistory();
      showView("view-home");
    });
    $("cancel-inst-btn").addEventListener("click", () => {
      renderHistory();
      showView("view-home");
    });
    $("agree-checkbox").addEventListener("change", (e) => {
      $("begin-exam-btn").disabled = !e.target.checked;
    });
    $("begin-exam-btn").addEventListener("click", startExam);

    // Exam controls
    $("exam-lang-select").addEventListener("change", (e) => setLanguage(e.target.value));
    $("btn-save-next").addEventListener("click", saveAndNext);
    $("btn-mark-review").addEventListener("click", markForReviewAndNext);
    $("btn-clear-response").addEventListener("click", clearResponse);
    $("btn-prev").addEventListener("click", goPrev);

    $("mobile-palette-toggle").addEventListener("click", openMobilePalette);
    $("close-palette-btn").addEventListener("click", closeMobilePalette);
    $("sidebar-backdrop").addEventListener("click", closeMobilePalette);

    $("btn-open-submit").addEventListener("click", openSubmitModal);
    $("modal-close-btn").addEventListener("click", closeSubmitModal);
    $("modal-cancel-btn").addEventListener("click", closeSubmitModal);
    $("modal-confirm-btn").addEventListener("click", () => submitExam(false));

    // Result actions
    $("btn-print-result").addEventListener("click", () => window.print());
    $("btn-result-home").addEventListener("click", () => {
      renderHistory();
      showView("view-home");
    });
    $("btn-retake-same").addEventListener("click", () => openInstructions(state.paperId));
    $("btn-try-other").addEventListener("click", () => {
      const other = state.paperId === "primary" ? "middle" : "primary";
      openInstructions(other);
    });

    document.querySelectorAll(".filter-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.reviewFilter = btn.dataset.filter;
        document.querySelectorAll(".filter-btn").forEach((b) => b.classList.remove("active"));
        btn.classList.add("active");
        renderReviewList();
      });
    });

    renderHistory();
  }

  document.addEventListener("DOMContentLoaded", bindEvents);
})();
