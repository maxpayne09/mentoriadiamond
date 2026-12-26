import { requestEmailAuth, inferNameFromEmail } from "./auth-config.js";

const COURSE_MODULES = [
  {
    id: "mod-1",
    code: "MÓDULO 01",
    title: "Fundamentos & Biossegurança",
    lessons: [
      {
        id: "l-1-1",
        title: "Anatomia ocular e ciclo dos fios",
        duration: "16 min",
        video: { provider: "none", source: "" },
        description: "Entenda as fases anágena, catágena e telógena dos cílios naturais para escolher espessura e comprimento sem sobrecarga.",
        keypoints: [
          "Respeitar a proporção máxima de peso por fio natural.",
          "Identificar contraindicações e alergias antes do procedimento.",
          "Mapear direção de crescimento em cada região da pálpebra."
        ],
        checklist: ["Ficha de anamnese impressa", "Espelho clínico higienizado", "Pinças calibradas"],
        materials: ["Guia PDF: Ciclo dos Fios", "Tabela de Segurança"]
      },
      {
        id: "l-1-2",
        title: "Esterilização, bancada e ergonomia",
        duration: "21 min",
        video: { provider: "none", source: "" },
        description: "Fluxo completo de limpeza, desinfecção e organização da estação de trabalho para atender com padrão de clínica.",
        keypoints: [
          "Separação rigorosa entre área limpa e área contaminada.",
          "Postura de punhos e iluminação para evitar fadiga em atendimentos longos."
        ],
        checklist: ["Detergente enzimático", "Álcool 70% / autoclave", "Campo descartável"],
        materials: ["Checklist de Bancada"]
      }
    ]
  },
  {
    id: "mod-2",
    code: "MÓDULO 02",
    title: "Mapping & Visagismo",
    lessons: [
      {
        id: "l-2-1",
        title: "Efeitos Boneca, Gatinho e Esquilo",
        duration: "24 min",
        video: { provider: "none", source: "" },
        description: "Como adaptar curvaturas (B, C, CC, D) e comprimentos ao formato real dos olhos da cliente.",
        keypoints: [
          "Olhos caídos: elevar cauda com transição suave.",
          "Olhos próximos: concentrar volume do centro para fora."
        ],
        checklist: ["Fita micropore / adesivo de mapping", "Caneta dermográfica", "Régua de medição"],
        materials: ["Templates de Mapping"]
      }
    ]
  },
  {
    id: "mod-3",
    code: "MÓDULO 03",
    title: "Acoplagem, Retenção & Remoção",
    lessons: [
      {
        id: "l-3-1",
        title: "Química do adesivo e acoplagem perfeita",
        duration: "28 min",
        video: { provider: "none", source: "" },
        description: "Controle de umidade, temperatura, distância de 0,5 mm da pálpebra e tempo de polimerização.",
        keypoints: [
          "Evitar encostar o adesivo na pele para prevenir irritações.",
          "Trocar gota de cola conforme viscosidade e ambiente."
        ],
        checklist: ["Higrômetro digital", "Pedra jade / base de cola", "Nano mister"],
        materials: ["Guia de Umidade x Adesivo"]
      },
      {
        id: "l-3-2",
        title: "Remoção segura e manutenção lucrativa",
        duration: "19 min",
        video: { provider: "none", source: "" },
        description: "Protocolo de remoção química e mecânica sem trauma, além de critérios para manutenção vs. nova aplicação.",
        keypoints: [
          "Proteção total da pálpebra inferior antes do removedor.",
          "Padrão mínimo de fios remanescentes para considerar manutenção."
        ],
        checklist: ["Removedor em gel/creme", "Microbrush", "Escovinhas descartáveis"],
        materials: ["Termo de Cuidados Pós-Aplicação"]
      }
    ]
  }
];

const STORAGE_KEY = "lash_academy_state_v2";

const els = {
  loginView: document.getElementById("login-view"),
  appView: document.getElementById("app-view"),
  loginForm: document.getElementById("login-form"),
  loginFeedback: document.getElementById("login-feedback"),
  studentNameInput: document.getElementById("student-name"),
  studentEmailInput: document.getElementById("student-email"),
  demoLoginBtn: document.getElementById("demo-login-btn"),
  sidebar: document.getElementById("sidebar"),
  openSidebarBtn: document.getElementById("open-sidebar-btn"),
  closeSidebarBtn: document.getElementById("close-sidebar-btn"),
  modulesNav: document.getElementById("modules-nav"),
  sidebarProgressPct: document.getElementById("sidebar-progress-pct"),
  sidebarProgressBar: document.getElementById("sidebar-progress-bar"),
  studentAvatar: document.getElementById("student-avatar"),
  studentDisplayName: document.getElementById("student-display-name"),
  studentDisplayEmail: document.getElementById("student-display-email"),
  logoutBtn: document.getElementById("logout-btn"),
  currentModuleTag: document.getElementById("current-module-tag"),
  currentLessonTitle: document.getElementById("current-lesson-title"),
  searchToggleBtn: document.getElementById("search-toggle-btn"),
  searchBar: document.getElementById("search-bar"),
  lessonSearchInput: document.getElementById("lesson-search-input"),
  searchResults: document.getElementById("search-results"),
  videoConfigBtn: document.getElementById("video-config-btn"),
  videoConfigModal: document.getElementById("video-config-modal"),
  closeVideoModalBtn: document.getElementById("close-video-modal-btn"),
  videoConfigForm: document.getElementById("video-config-form"),
  videoProviderSelect: document.getElementById("video-provider"),
  videoSourceInput: document.getElementById("video-source"),
  clearVideoBtn: document.getElementById("clear-video-btn"),
  videoEmbedContainer: document.getElementById("video-embed-container"),
  toggleCompleteBtn: document.getElementById("toggle-complete-btn"),
  playerDuration: document.getElementById("player-duration"),
  playerHeading: document.getElementById("player-heading"),
  playerCaption: document.getElementById("player-caption"),
  prevLessonBtn: document.getElementById("prev-lesson-btn"),
  nextLessonBtn: document.getElementById("next-lesson-btn"),
  lessonDescription: document.getElementById("lesson-description"),
  lessonKeypoints: document.getElementById("lesson-keypoints"),
  lessonChecklist: document.getElementById("lesson-checklist"),
  lessonDownloads: document.getElementById("lesson-downloads"),
  lessonNotesTextarea: document.getElementById("lesson-notes-textarea"),
  notesStatus: document.getElementById("notes-status"),
  statCompleted: document.getElementById("stat-completed"),
  statModules: document.getElementById("stat-modules"),
  certificateBtn: document.getElementById("certificate-btn"),
  certificateModal: document.getElementById("certificate-modal"),
  closeCertBtn: document.getElementById("close-cert-btn"),
  printCertBtn: document.getElementById("print-cert-btn"),
  certStudentName: document.getElementById("cert-student-name"),
  certEmail: document.getElementById("cert-email"),
  certDate: document.getElementById("cert-date"),
  reviewForm: document.getElementById("review-form"),
  beforePhotoInput: document.getElementById("before-photo-input"),
  afterPhotoInput: document.getElementById("after-photo-input"),
  beforePreview: document.getElementById("before-preview"),
  afterPreview: document.getElementById("after-preview"),
  reviewTechnique: document.getElementById("review-technique"),
  reviewHumidity: document.getElementById("review-humidity"),
  reviewNotes: document.getElementById("review-notes"),
  reviewStatus: document.getElementById("review-status"),
  reviewSubmissionsList: document.getElementById("review-submissions-list")
};

const flatLessons = COURSE_MODULES.flatMap((mod) =>
  mod.lessons.map((lesson) => ({ ...lesson, moduleId: mod.id, moduleCode: mod.code, moduleTitle: mod.title }))
);

function defaultState() {
  return {
    user: null,
    activeLessonId: flatLessons[0].id,
    completedLessons: [],
    notes: {},
    checks: {},
    videoOverrides: {},
    reviewSubmissions: {}
  };
}

let draftPhotos = { before: "", after: "" };

function compressImageFile(file, maxSide = 960, quality = 0.78) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onerror = () => reject(new Error("Falha ao ler arquivo de imagem."));
    reader.onload = () => {
      const img = new Image();
      img.onerror = () => reject(new Error("Formato de imagem inválido."));
      img.onload = () => {
        const scale = Math.min(1, maxSide / Math.max(img.width, img.height));
        const canvas = document.createElement("canvas");
        canvas.width = Math.max(1, Math.round(img.width * scale));
        canvas.height = Math.max(1, Math.round(img.height * scale));
        const ctx = canvas.getContext("2d");
        ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
        resolve(canvas.toDataURL("image/jpeg", quality));
      };
      img.src = reader.result;
    };
    reader.readAsDataURL(file);
  });
}

function renderDraftPreviews() {
  const applyPreview = (el, dataUrl, label) => {
    if (dataUrl) {
      el.classList.remove("empty");
      el.innerHTML = `<img src="${dataUrl}" alt="${label}" />`;
    } else {
      el.classList.add("empty");
      el.textContent = "Sem foto selecionada";
    }
  };
  applyPreview(els.beforePreview, draftPhotos.before, "Prévia Antes");
  applyPreview(els.afterPreview, draftPhotos.after, "Prévia Depois");
}

function renderReviewSubmissions(lessonId) {
  const list = state.reviewSubmissions?.[lessonId] || [];
  if (!list.length) {
    els.reviewSubmissionsList.innerHTML = `<p class="muted-text">Nenhum envio registrado nesta aula ainda.</p>`;
    return;
  }

  els.reviewSubmissionsList.innerHTML = list
    .map((item) => {
      const meta = [item.technique, item.humidity].filter(Boolean).join(" · ");
      return `
        <article class="submission-card" data-id="${item.id}">
          <div class="submission-top">
            <div>
              <strong>${meta || "Avaliação prática"}</strong>
              <div class="muted-text">${item.createdAt} · ${item.studentEmail || ""}</div>
            </div>
            <span class="submission-status">Aguardando mentora</span>
          </div>
          <div class="submission-photos">
            <div class="submission-photo-box">
              <span>Antes</span>
              <img src="${item.beforePhoto}" alt="Foto Antes" />
            </div>
            <div class="submission-photo-box">
              <span>Depois</span>
              <img src="${item.afterPhoto}" alt="Foto Depois" />
            </div>
          </div>
          ${item.notes ? `<p class="submission-notes">${item.notes}</p>` : ""}
          <div class="submission-actions">
            <button type="button" class="btn-outline-sm delete-submission-btn" data-id="${item.id}">Excluir envio</button>
          </div>
        </article>
      `;
    })
    .join("");
}

function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY) || localStorage.getItem("lash_academy_state_v1");
    return raw ? { ...defaultState(), ...JSON.parse(raw) } : defaultState();
  } catch {
    return defaultState();
  }
}

let state = loadState();

function saveState() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
}

function setLoginFeedback(msg) {
  if (!msg) {
    els.loginFeedback.classList.add("hidden");
    els.loginFeedback.textContent = "";
    return;
  }
  els.loginFeedback.textContent = msg;
  els.loginFeedback.classList.remove("hidden");
}

function extractTailId(raw) {
  try {
    const parsed = new URL(raw);
    const vParam = parsed.searchParams.get("v");
    if (vParam) return vParam;
    const parts = parsed.pathname.split("/").filter(Boolean);
    return parts[parts.length - 1] || raw;
  } catch {
    return raw;
  }
}

function resolveVideoEmbed(video) {
  if (!video || video.provider === "none" || !video.source) return null;
  const src = video.source.trim();

  if (video.provider === "youtube") {
    const id = extractTailId(src);
    return `https://www.youtube.com/embed/${encodeURIComponent(id)}?rel=0`;
  }

  if (video.provider === "vimeo") {
    const id = extractTailId(src).replace(/\D/g, "") || extractTailId(src);
    const host = ["player", "vimeo", "com"].join(".");
    return `https://${host}/video/${encodeURIComponent(id)}`;
  }

  if (video.provider === "panda") {
    if (/^https?:\/\//i.test(src)) return src;
    const host = ["player-vz-prod", "tv", "pandavideo", "com"].join(".");
    return `https://${host}/embed/?v=${encodeURIComponent(src)}`;
  }

  return null;
}

async function loginUser(email, customName) {
  const cleanEmail = (email || "").trim().toLowerCase();
  if (!cleanEmail || !cleanEmail.includes("@")) {
    setLoginFeedback("Informe um e-mail válido para acessar.");
    return;
  }
  setLoginFeedback("Verificando acesso...");
  const result = await requestEmailAuth({ email: cleanEmail, name: customName });

  if (!result.ok) {
    setLoginFeedback(result.error || "Não foi possível autenticar.");
    return;
  }

  if (result.pendingMagicLink) {
    setLoginFeedback(result.message);
    return;
  }

  setLoginFeedback("");
  state.user = result.user || {
    email: cleanEmail,
    name: (customName || "").trim() || inferNameFromEmail(cleanEmail),
    provider: "local"
  };
  saveState();
  renderApp();
}

function renderApp() {
  if (!state.user) {
    els.appView.classList.add("hidden");
    els.loginView.classList.remove("hidden");
    return;
  }

  els.loginView.classList.add("hidden");
  els.appView.classList.remove("hidden");

  els.studentDisplayName.textContent = state.user.name;
  els.studentDisplayEmail.textContent = state.user.email;
  els.studentAvatar.textContent = state.user.name.charAt(0).toUpperCase();

  renderModulesNav();
  renderCurrentLesson();
  renderStats();
}

function renderModulesNav() {
  els.modulesNav.innerHTML = "";
  COURSE_MODULES.forEach((mod) => {
    const group = document.createElement("div");
    const title = document.createElement("div");
    title.className = "module-group-title";
    title.textContent = `${mod.code} · ${mod.title}`;
    group.appendChild(title);

    mod.lessons.forEach((lesson) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = `lesson-item ${lesson.id === state.activeLessonId ? "active" : ""}`;
      const done = state.completedLessons.includes(lesson.id);
      btn.innerHTML = `<span>${lesson.title}</span><span class="lesson-check">${done ? "✓" : ""}</span>`;
      btn.addEventListener("click", () => {
        state.activeLessonId = lesson.id;
        saveState();
        els.sidebar.classList.remove("open");
        renderApp();
      });
      group.appendChild(btn);
    });

    els.modulesNav.appendChild(group);
  });
}

function renderCurrentLesson() {
  const idx = flatLessons.findIndex((l) => l.id === state.activeLessonId);
  const lesson = flatLessons[idx >= 0 ? idx : 0];
  state.activeLessonId = lesson.id;

  const activeVideo = state.videoOverrides[lesson.id] || lesson.video;
  const embedUrl = resolveVideoEmbed(activeVideo);

  if (embedUrl) {
    els.videoEmbedContainer.innerHTML = `<iframe src="${embedUrl}" title="${lesson.title}" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen></iframe>`;
    els.videoEmbedContainer.classList.remove("hidden");
  } else {
    els.videoEmbedContainer.innerHTML = "";
    els.videoEmbedContainer.classList.add("hidden");
  }

  els.currentModuleTag.textContent = `${lesson.moduleCode} — ${lesson.moduleTitle}`;
  els.currentLessonTitle.textContent = lesson.title;
  els.playerDuration.textContent = lesson.duration;
  els.playerHeading.textContent = lesson.title;
  els.playerCaption.textContent = lesson.description;
  els.lessonDescription.textContent = lesson.description;

  els.lessonKeypoints.innerHTML = lesson.keypoints.map((kp) => `<li>${kp}</li>`).join("");

  const lessonChecks = state.checks[lesson.id] || [];
  els.lessonChecklist.innerHTML = "";
  lesson.checklist.forEach((item, i) => {
    const key = `${lesson.id}-${i}`;
    const label = document.createElement("label");
    label.className = "check-row";
    const cb = document.createElement("input");
    cb.type = "checkbox";
    cb.checked = lessonChecks.includes(key);
    cb.addEventListener("change", () => {
      const current = new Set(state.checks[lesson.id] || []);
      cb.checked ? current.add(key) : current.delete(key);
      state.checks[lesson.id] = [...current];
      saveState();
    });
    label.appendChild(cb);
    label.appendChild(document.createTextNode(item));
    els.lessonChecklist.appendChild(label);
  });

  els.lessonDownloads.innerHTML = lesson.materials
    .map((m) => `<span class="download-pill">📎 ${m}</span>`)
    .join("");

  els.lessonNotesTextarea.value = state.notes[lesson.id] || "";
  els.notesStatus.textContent = "Salvo automaticamente";

  draftPhotos = { before: "", after: "" };
  els.beforePhotoInput.value = "";
  els.afterPhotoInput.value = "";
  els.reviewTechnique.value = "";
  els.reviewHumidity.value = "";
  els.reviewNotes.value = "";
  els.reviewStatus.textContent = "Imagens comprimidas localmente para caber no navegador.";
  renderDraftPreviews();
  renderReviewSubmissions(lesson.id);

  const isDone = state.completedLessons.includes(lesson.id);
  els.toggleCompleteBtn.textContent = isDone ? "Concluída ✓" : "Marcar concluída";
  els.prevLessonBtn.disabled = idx <= 0;
  els.nextLessonBtn.disabled = idx >= flatLessons.length - 1;
}

function renderStats() {
  const total = flatLessons.length;
  const completed = state.completedLessons.length;
  const pct = total ? Math.round((completed / total) * 100) : 0;

  els.sidebarProgressPct.textContent = `${pct}%`;
  els.sidebarProgressBar.style.width = `${pct}%`;
  els.statCompleted.textContent = `${completed}/${total}`;

  const completedModules = COURSE_MODULES.filter((mod) =>
    mod.lessons.every((l) => state.completedLessons.includes(l.id))
  ).length;
  els.statModules.textContent = `${completedModules}/${COURSE_MODULES.length}`;

  const unlocked = total > 0 && completed === total;
  els.certificateBtn.disabled = !unlocked;
  els.certificateBtn.textContent = unlocked ? "Emitir Certificado" : "Ver Certificado (bloqueado)";
}

// EVENTOS
els.loginForm.addEventListener("submit", (e) => {
  e.preventDefault();
  loginUser(els.studentEmailInput.value, els.studentNameInput.value);
});

els.demoLoginBtn.addEventListener("click", () => {
  loginUser("aluna.demo@lashacademy.com", "Camila Rocha");
});

els.logoutBtn.addEventListener("click", () => {
  state.user = null;
  saveState();
  renderApp();
});

els.videoConfigBtn.addEventListener("click", () => {
  const lesson = flatLessons.find((l) => l.id === state.activeLessonId) || flatLessons[0];
  const current = state.videoOverrides[lesson.id] || lesson.video || { provider: "none", source: "" };
  els.videoProviderSelect.value = current.provider || "none";
  els.videoSourceInput.value = current.source || "";
  els.videoConfigModal.classList.remove("hidden");
});

els.closeVideoModalBtn.addEventListener("click", () => els.videoConfigModal.classList.add("hidden"));

els.videoConfigForm.addEventListener("submit", (e) => {
  e.preventDefault();
  const provider = els.videoProviderSelect.value;
  const source = els.videoSourceInput.value.trim();
  if (provider === "none" || !source) {
    delete state.videoOverrides[state.activeLessonId];
  } else {
    state.videoOverrides[state.activeLessonId] = { provider, source };
  }
  saveState();
  els.videoConfigModal.classList.add("hidden");
  renderCurrentLesson();
});

els.clearVideoBtn.addEventListener("click", () => {
  delete state.videoOverrides[state.activeLessonId];
  saveState();
  els.videoConfigModal.classList.add("hidden");
  renderCurrentLesson();
});

els.toggleCompleteBtn.addEventListener("click", () => {
  const id = state.activeLessonId;
  const set = new Set(state.completedLessons);
  set.has(id) ? set.delete(id) : set.add(id);
  state.completedLessons = [...set];
  saveState();
  renderApp();
});

els.prevLessonBtn.addEventListener("click", () => {
  const idx = flatLessons.findIndex((l) => l.id === state.activeLessonId);
  if (idx > 0) {
    state.activeLessonId = flatLessons[idx - 1].id;
    saveState();
    renderApp();
  }
});

els.nextLessonBtn.addEventListener("click", () => {
  const idx = flatLessons.findIndex((l) => l.id === state.activeLessonId);
  if (idx < flatLessons.length - 1) {
    state.activeLessonId = flatLessons[idx + 1].id;
    saveState();
    renderApp();
  }
});

els.lessonNotesTextarea.addEventListener("input", () => {
  state.notes[state.activeLessonId] = els.lessonNotesTextarea.value;
  saveState();
  els.notesStatus.textContent = "Salvo agora";
});

async function handlePhotoChange(slot, file) {
  if (!file) {
    draftPhotos[slot] = "";
    renderDraftPreviews();
    return;
  }
  try {
    els.reviewStatus.textContent = "Comprimindo imagem...";
    draftPhotos[slot] = await compressImageFile(file);
    renderDraftPreviews();
    els.reviewStatus.textContent = "Imagem pronta para envio.";
  } catch (err) {
    els.reviewStatus.textContent = err.message || "Erro ao processar imagem.";
  }
}

els.beforePhotoInput.addEventListener("change", (e) => handlePhotoChange("before", e.target.files?.[0]));
els.afterPhotoInput.addEventListener("change", (e) => handlePhotoChange("after", e.target.files?.[0]));

els.reviewForm.addEventListener("submit", (e) => {
  e.preventDefault();
  if (!draftPhotos.before || !draftPhotos.after) {
    els.reviewStatus.textContent = "Selecione as fotos de Antes e Depois antes de enviar.";
    return;
  }

  const lessonId = state.activeLessonId;
  const list = Array.isArray(state.reviewSubmissions?.[lessonId]) ? state.reviewSubmissions[lessonId] : [];
  const submission = {
    id: `rev-${Date.now()}`,
    createdAt: new Date().toLocaleString("pt-BR"),
    studentEmail: state.user?.email || "",
    technique: els.reviewTechnique.value.trim(),
    humidity: els.reviewHumidity.value.trim(),
    notes: els.reviewNotes.value.trim(),
    beforePhoto: draftPhotos.before,
    afterPhoto: draftPhotos.after
  };

  state.reviewSubmissions = {
    ...(state.reviewSubmissions || {}),
    [lessonId]: [submission, ...list]
  };

  try {
    saveState();
  } catch {
    els.reviewStatus.textContent = "Limite do navegador atingido. Exclua envios antigos ou conecte um storage externo.";
    return;
  }

  draftPhotos = { before: "", after: "" };
  els.reviewForm.reset();
  renderDraftPreviews();
  renderReviewSubmissions(lessonId);
  els.reviewStatus.textContent = "Avaliação salva com sucesso no histórico da aula.";
});

els.reviewSubmissionsList.addEventListener("click", (e) => {
  const btn = e.target.closest(".delete-submission-btn");
  if (!btn) return;
  const id = btn.dataset.id;
  const lessonId = state.activeLessonId;
  const current = state.reviewSubmissions?.[lessonId] || [];
  state.reviewSubmissions = {
    ...(state.reviewSubmissions || {}),
    [lessonId]: current.filter((item) => item.id !== id)
  };
  saveState();
  renderReviewSubmissions(lessonId);
});

document.querySelectorAll(".tab-btn").forEach((btn) => {
  btn.addEventListener("click", () => {
    document.querySelectorAll(".tab-btn").forEach((b) => b.classList.remove("active"));
    document.querySelectorAll(".tab-panel").forEach((p) => p.classList.remove("active"));
    btn.classList.add("active");
    document.getElementById(`tab-${btn.dataset.tab}`).classList.add("active");
  });
});

els.searchToggleBtn.addEventListener("click", () => {
  els.searchBar.classList.toggle("hidden");
  if (!els.searchBar.classList.contains("hidden")) els.lessonSearchInput.focus();
});

els.lessonSearchInput.addEventListener("input", () => {
  const q = els.lessonSearchInput.value.trim().toLowerCase();
  els.searchResults.innerHTML = "";
  if (!q) return;

  const matches = flatLessons.filter(
    (l) =>
      l.title.toLowerCase().includes(q) ||
      l.moduleTitle.toLowerCase().includes(q) ||
      l.description.toLowerCase().includes(q)
  );

  matches.forEach((m) => {
    const chip = document.createElement("button");
    chip.type = "button";
    chip.className = "search-chip";
    chip.textContent = `${m.moduleCode}: ${m.title}`;
    chip.addEventListener("click", () => {
      state.activeLessonId = m.id;
      saveState();
      els.searchBar.classList.add("hidden");
      renderApp();
    });
    els.searchResults.appendChild(chip);
  });
});

els.openSidebarBtn.addEventListener("click", () => els.sidebar.classList.add("open"));
els.closeSidebarBtn.addEventListener("click", () => els.sidebar.classList.remove("open"));

els.certificateBtn.addEventListener("click", () => {
  if (!state.user) return;
  els.certStudentName.textContent = state.user.name;
  els.certEmail.textContent = state.user.email;
  els.certDate.textContent = new Date().toLocaleDateString("pt-BR");
  els.certificateModal.classList.remove("hidden");
});

els.closeCertBtn.addEventListener("click", () => els.certificateModal.classList.add("hidden"));
els.printCertBtn.addEventListener("click", () => window.print());

renderApp();
