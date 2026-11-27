document.addEventListener('DOMContentLoaded', () => {
  /* =========================================================
     1. THEME SWITCHER (DARK / LIGHT MODE)
  ========================================================= */
  const htmlEl = document.documentElement;
  const themeToggle = document.getElementById('themeToggle');
  const themeIcon = document.getElementById('themeIcon');

  const savedTheme = localStorage.getItem('septio-portfolio-theme') || 'dark';
  applyTheme(savedTheme);

  function applyTheme(theme) {
    htmlEl.setAttribute('data-theme', theme);
    localStorage.setItem('septio-portfolio-theme', theme);
    if (themeIcon) {
      themeIcon.className = theme === 'dark' ? 'fa-solid fa-sun' : 'fa-solid fa-moon';
    }
  }

  themeToggle?.addEventListener('click', () => {
    const nextTheme = htmlEl.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
    applyTheme(nextTheme);
  });

  /* =========================================================
     2. MOBILE NAVIGATION & SCROLL SPY
  ========================================================= */
  const navToggle = document.getElementById('navToggle');
  const navToggleIcon = document.getElementById('navToggleIcon');
  const navMenu = document.getElementById('navMenu');
  const navLinks = document.querySelectorAll('.nav-link');

  navToggle?.addEventListener('click', () => {
    const isOpen = navMenu.classList.toggle('open');
    navToggle.setAttribute('aria-expanded', String(isOpen));
    navToggleIcon.className = isOpen ? 'fa-solid fa-xmark' : 'fa-solid fa-bars';
  });

  navLinks.forEach(link => {
    link.addEventListener('click', () => {
      navMenu.classList.remove('open');
      navToggle?.setAttribute('aria-expanded', 'false');
      if (navToggleIcon) navToggleIcon.className = 'fa-solid fa-bars';
    });
  });

  const sections = document.querySelectorAll('section[id]');
  window.addEventListener('scroll', () => {
    const scrollPos = window.scrollY + 120;
    sections.forEach(sec => {
      const top = sec.offsetTop;
      const height = sec.offsetHeight;
      const id = sec.getAttribute('id');
      if (scrollPos >= top && scrollPos < top + height) {
        navLinks.forEach(l => l.classList.toggle('active', l.getAttribute('href') === `#${id}`));
      }
    });
  }, { passive: true });

  /* =========================================================
     3. PROJECT CATEGORY FILTER
  ========================================================= */
  const filterBtns = document.querySelectorAll('.filter-btn');
  const projectCards = document.querySelectorAll('.project-card');

  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      const filter = btn.dataset.filter;

      projectCards.forEach(card => {
        const match = filter === 'all' || card.dataset.category === filter;
        card.classList.toggle('hidden', !match);
      });
    });
  });

  /* =========================================================
     4. DERMATECH AI 5-SCREEN UI & FEATURE EXPLORER DATA
  ========================================================= */
  const dermaScreens = {
    dashboard: `
      <div class="dt-screen-head">
        <h4><i class="fa-solid fa-gauge-high"></i> Layar 1: Dashboard Riset & Ringkasan Model</h4>
        <span class="dt-badge">● Sistem Aktif (Edge AI)</span>
      </div>
      <p style="font-size:0.85rem;color:var(--text-secondary);">Menyajikan metrik evaluasi model CNN (EfficientNetV2-S + CBAM) yang dilatih pada 14.571 citra ISIC 2019 dan diuji pada 5.067 citra validasi murni.</p>
      <div class="dt-grid-cards">
        <div class="dt-mini-card"><strong>83,15% Akurasi Validasi</strong><span>4.213 / 5.067 sampel terklasifikasi tepat (Epoch ke-27)</span></div>
        <div class="dt-mini-card"><strong>0,9802 Skor ROC-AUC</strong><span>VASC mencapai 0,9985 & Dermatofibroma 0,9935</span></div>
        <div class="dt-mini-card"><strong>EfficientNetV2-S + CBAM</strong><span>Channel & Spatial Attention mengisolasi batas tepi lesi</span></div>
        <div class="dt-mini-card"><strong>Focal Loss (γ=2.0, α=0.25)</strong><span>Mengatasi ekstrem class imbalance bersama Smart Sampling</span></div>
      </div>
    `,
    diagnosis: `
      <div class="dt-screen-head">
        <h4><i class="fa-solid fa-microscope"></i> Layar 2: Diagnosis Citra Medis (100% Client-Side)</h4>
        <span class="dt-badge">TensorFlow.js + WebGL (~180ms)</span>
      </div>
      <p style="font-size:0.85rem;color:var(--text-secondary);">Dilengkapi <strong>Input Constraint & Medical Disclaimer Checklist</strong> sebelum pengguna mengunggah citra dermoskopi (.jpg/.png &lt;5MB). Inferensi matriks tensor berjalan langsung di browser tanpa mengirim foto ke server eksternal.</p>
      <div class="dt-grid-cards">
        <div class="dt-mini-card"><strong>1. Standardisasi 384×384 px</strong><span>Menjaga detail tekstur mikro lesi & normalisasi ImageNet</span></div>
        <div class="dt-mini-card"><strong>2. Bobot Biner 32 MB</strong><span>Initial load 1,2–1,5 detik; inferensi murni 180–350 ms</span></div>
        <div class="dt-mini-card"><strong>3. Softmax Confidence & Alert</strong><span>Menampilkan label, % keyakinan, & rekomendasi rujukan Sp.D.V.E.</span></div>
      </div>
    `,
    history: `
      <div class="dt-screen-head">
        <h4><i class="fa-solid fa-clock-rotate-left"></i> Layar 3: Riwayat Hasil Klasifikasi & Validasi Pakar</h4>
        <span class="dt-badge">Vanilla Node.js + MySQL</span>
      </div>
      <p style="font-size:0.85rem;color:var(--text-secondary);">Setiap hasil diagnosis otomatis tersimpan via HTTP POST ke tabel <code>riwayat_klasifikasi</code> di MySQL dan menyediakan dropdown interaktif bagi dokter untuk uji buta (blind test).</p>
      <table class="dt-table">
        <thead>
          <tr><th>Sampel Uji</th><th>Prediksi AI</th><th>Confidence</th><th>Validasi Pakar (dr. Atika Damayanti, Sp.D.V.E.)</th></tr>
        </thead>
        <tbody>
          <tr><td>Sampel I (ISIC)</td><td><strong>VASC</strong></td><td>99,89%</td><td>Sesuai Diagnosis Pakar</td></tr>
          <tr><td>Sampel C (ISIC)</td><td><strong>DF</strong></td><td>99,98%</td><td>Sesuai Diagnosis Pakar</td></tr>
          <tr><td>Sampel H (ISIC)</td><td><strong>SCC</strong></td><td>91,47%</td><td>Sesuai Diagnosis Pakar</td></tr>
          <tr><td>Sampel D (Mimicking)</td><td><strong>BKL</strong></td><td>61,36%</td><td>Ada Koreksi Medis (Melanoma — Katup Pengaman &lt;70%)</td></tr>
        </tbody>
      </table>
    `,
    dictionary: `
      <div class="dt-screen-head">
        <h4><i class="fa-solid fa-book-medical"></i> Layar 4: Kamus & Jenis Lesi Kulit (8 Kelas ISIC 2019)</h4>
        <span class="dt-badge">Modul Edukasi Klinis</span>
      </div>
      <div class="lesion-pill-grid">
        <div class="lesion-pill"><strong>MEL</strong><span class="risk risk-high">Ganas</span><br><small>Melanoma Maligna</small></div>
        <div class="lesion-pill"><strong>BCC</strong><span class="risk risk-high">Ganas</span><br><small>Basal Cell Carcinoma</small></div>
        <div class="lesion-pill"><strong>SCC</strong><span class="risk risk-high">Ganas</span><br><small>Squamous Cell Carcinoma</small></div>
        <div class="lesion-pill"><strong>AK</strong><span class="risk risk-pre">Pra-Kanker</span><br><small>Actinic Keratosis</small></div>
        <div class="lesion-pill"><strong>NV</strong><span class="risk risk-benign">Jinak</span><br><small>Melanocytic Nevi</small></div>
        <div class="lesion-pill"><strong>BKL</strong><span class="risk risk-benign">Jinak</span><br><small>Benign Keratosis</small></div>
        <div class="lesion-pill"><strong>DF</strong><span class="risk risk-benign">Jinak</span><br><small>Dermatofibroma</small></div>
        <div class="lesion-pill"><strong>VASC</strong><span class="risk risk-benign">Jinak</span><br><small>Vascular Lesions</small></div>
      </div>
    `,
    about: `
      <div class="dt-screen-head">
        <h4><i class="fa-solid fa-shield-halved"></i> Layar 5: Arsitektur Sistem & Validasi Dua Lapis</h4>
        <span class="dt-badge">Two-Layer Validation</span>
      </div>
      <div class="dt-grid-cards">
        <div class="dt-mini-card"><strong>UML & Arsitektur OOP</strong><span>Use Case, Activity, Sequence, & Class Diagram (PredictionController, HistoryService)</span></div>
        <div class="dt-mini-card"><strong>Black Box Testing</strong><span>6/6 skenario fungsional (validasi input, resize, inferensi TF.js, CRUD MySQL) sukses</span></div>
        <div class="dt-mini-card"><strong>Expert Review Klinis</strong><span>Diuji langsung bersama dr. Atika Damayanti, Sp.D.V.E., M.Kes. (Klinik AtikaMD)</span></div>
      </div>
    `
  };

  const dermatechShowcase = document.getElementById('dermatechShowcase');
  const dtScreenStage = document.getElementById('dtScreenStage');
  const dtTabs = document.querySelectorAll('.dt-tab');

  function renderDermaScreen(key) {
    if (!dtScreenStage) return;
    dtScreenStage.innerHTML = dermaScreens[key] || dermaScreens.dashboard;
    dtTabs.forEach(t => t.classList.toggle('active', t.dataset.screen === key));
  }

  dtTabs.forEach(tab => {
    tab.addEventListener('click', () => renderDermaScreen(tab.dataset.screen));
  });

  /* =========================================================
     5. CASE STUDY & GALLERY LIGHTBOX MODAL
  ========================================================= */
  const modal = document.getElementById('detailModal');
  const modalClose = document.getElementById('modalClose');
  const modalTitle = document.getElementById('modalTitle');
  const modalSubtitle = document.getElementById('modalSubtitle');
  const modalGallery = document.getElementById('modalGallery');
  const galleryMainImg = document.getElementById('galleryMainImg');
  const galleryCaption = document.getElementById('galleryCaption');
  const galleryThumbs = document.getElementById('galleryThumbs');
  const galleryPrev = document.getElementById('galleryPrev');
  const galleryNext = document.getElementById('galleryNext');
  const modalCaseBody = document.getElementById('modalCaseBody');
  const modalProblem = document.getElementById('modalProblem');
  const modalSolution = document.getElementById('modalSolution');
  const modalImpact = document.getElementById('modalImpact');

  let currentSlides = [];
  let currentIndex = 0;

  function renderSlide(index) {
    if (!currentSlides.length) return;
    currentIndex = (index + currentSlides.length) % currentSlides.length;
    const slide = currentSlides[currentIndex];
    galleryMainImg.src = slide.src;
    galleryMainImg.alt = slide.caption;
    galleryCaption.textContent = `${slide.caption} (${currentIndex + 1} / ${currentSlides.length})`;

    galleryThumbs.querySelectorAll('img').forEach((thumb, idx) => {
      thumb.classList.toggle('active', idx === currentIndex);
    });
  }

  function openCaseModal(btn) {
    modalTitle.textContent = btn.dataset.title || '';
    modalSubtitle.textContent = btn.dataset.subtitle || '';
    modalProblem.textContent = btn.dataset.problem || '';
    modalSolution.textContent = btn.dataset.solution || '';
    modalImpact.textContent = btn.dataset.impact || '';
    modalCaseBody.hidden = false;

    if (btn.dataset.mode === 'dermatech') {
      dermatechShowcase.hidden = false;
      modalGallery.hidden = true;
      currentSlides = [];
      renderDermaScreen('dashboard');
    } else {
      dermatechShowcase.hidden = true;
      const rawImages = (btn.dataset.images || '').trim();
      if (rawImages) {
        currentSlides = rawImages.split(',').map(item => {
          const [src, caption] = item.split('|');
          return { src: src.trim(), caption: (caption || btn.dataset.title).trim() };
        });

        galleryThumbs.innerHTML = '';
        currentSlides.forEach((s, idx) => {
          const t = document.createElement('img');
          t.src = s.src;
          t.alt = s.caption;
          t.addEventListener('click', () => renderSlide(idx));
          galleryThumbs.appendChild(t);
        });

        const showNav = currentSlides.length > 1;
        galleryPrev.style.display = showNav ? 'block' : 'none';
        galleryNext.style.display = showNav ? 'block' : 'none';
        modalGallery.hidden = false;
        renderSlide(0);
      } else {
        currentSlides = [];
        modalGallery.hidden = true;
      }
    }

    modal.classList.add('open');
    document.body.style.overflow = 'hidden';
  }

  function openCertificateModal(card) {
    const src = card.dataset.cert;
    const caption = card.dataset.caption || 'Certificate Preview';
    modalTitle.textContent = caption;
    modalSubtitle.textContent = 'Verified Credential';
    modalCaseBody.hidden = true;
    dermatechShowcase.hidden = true;

    currentSlides = [{ src, caption }];
    galleryThumbs.innerHTML = '';
    galleryPrev.style.display = 'none';
    galleryNext.style.display = 'none';
    modalGallery.hidden = false;
    renderSlide(0);

    modal.classList.add('open');
    document.body.style.overflow = 'hidden';
  }

  function closeModal() {
    modal.classList.remove('open');
    document.body.style.overflow = '';
  }

  document.querySelectorAll('.open-modal-btn').forEach(btn => {
    btn.addEventListener('click', () => openCaseModal(btn));
  });

  document.querySelectorAll('.cert-card').forEach(card => {
    card.addEventListener('click', () => openCertificateModal(card));
  });

  galleryPrev?.addEventListener('click', () => renderSlide(currentIndex - 1));
  galleryNext?.addEventListener('click', () => renderSlide(currentIndex + 1));
  modalClose?.addEventListener('click', closeModal);

  modal?.addEventListener('click', e => {
    if (e.target === modal) closeModal();
  });

  document.addEventListener('keydown', e => {
    if (!modal.classList.contains('open')) return;
    if (e.key === 'Escape') closeModal();
    if (e.key === 'ArrowLeft' && currentSlides.length > 1) renderSlide(currentIndex - 1);
    if (e.key === 'ArrowRight' && currentSlides.length > 1) renderSlide(currentIndex + 1);
  });

  /* =========================================================
     6. ONE-CLICK COPY EMAIL & TOAST
  ========================================================= */
  const copyEmailBtn = document.getElementById('copyEmailBtn');
  const toast = document.getElementById('toast');
  let toastTimer;

  function showToast(message) {
    if (!toast) return;
    toast.textContent = message;
    toast.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove('show'), 2800);
  }

  copyEmailBtn?.addEventListener('click', async () => {
    const email = copyEmailBtn.dataset.email;
    try {
      await navigator.clipboard.writeText(email);
      showToast(`Email disalin: ${email}`);
    } catch {
      window.location.href = `mailto:${email}`;
    }
  });

  /* =========================================================
     7. SCROLL REVEAL ANIMATION
  ========================================================= */
  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });

  document.querySelectorAll('.reveal').forEach(el => revealObserver.observe(el));
});
