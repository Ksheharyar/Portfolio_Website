(function () {
  const STORAGE_KEY = 'sheharyar_portfolio_data_v2';
  const THEME_KEY = 'sheharyar_portfolio_theme';

  let portfolioData = loadData();
  let activeCategory = 'All';

  // =========================================================================
  // DATA PERSISTENCE
  // =========================================================================
  function loadData() {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (!parsed.experience) {
          parsed.experience = JSON.parse(JSON.stringify(window.DEFAULT_PORTFOLIO_DATA.experience || []));
        } else {
          // Backfill any new default experience entries that may be missing
          const existingIds = parsed.experience.map(e => e.id);
          const defaultExp = window.DEFAULT_PORTFOLIO_DATA.experience || [];
          defaultExp.forEach(def => {
            if (!existingIds.includes(def.id)) {
              parsed.experience.push(JSON.parse(JSON.stringify(def)));
            }
          });
        }
        if (parsed.contact && !parsed.contact.phone) {
          parsed.contact.phone = window.DEFAULT_PORTFOLIO_DATA.contact.phone;
        }
        return parsed;
      }
    } catch (e) {
      console.warn('Could not load saved portfolio data from localStorage:', e);
    }
    return JSON.parse(JSON.stringify(window.DEFAULT_PORTFOLIO_DATA));
  }

  function saveData() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(portfolioData));
    } catch (e) {
      console.warn('Could not save to localStorage (maybe image too large):', e);
      showToast('Saved in session (localStorage quota exceeded for large inline image).');
    }
  }

  // =========================================================================
  // YOUTUBE URL HELPER
  // =========================================================================
  function getYouTubeEmbedUrl(url) {
    if (!url) return '';
    try {
      const u = new URL(url);
      let videoId = '';
      if (u.hostname.includes('youtu.be')) {
        videoId = u.pathname.replace('/', '');
      } else if (u.pathname.includes('/shorts/')) {
        videoId = u.pathname.split('/shorts/')[1].split('/')[0];
      } else if (u.pathname.includes('/embed/')) {
        videoId = u.pathname.split('/embed/')[1].split('/')[0];
      } else {
        videoId = u.searchParams.get('v') || '';
      }
      return videoId ? `https://www.youtube.com/embed/${videoId}?rel=0` : url;
    } catch {
      return url;
    }
  }

  // =========================================================================
  // RENDERING
  // =========================================================================
  function renderAll() {
    renderProfile();
    renderSkills();
    renderExperience();
    renderFilters();
    renderProjects();
    renderPlayStoreGames();
    renderItchGames();
    renderContact();
  }

  function renderProfile() {
    const p = portfolioData.profile;
    document.getElementById('nav-name').textContent = p.name;
    document.getElementById('hero-name').textContent = p.name;
    document.getElementById('hero-subtitle').textContent = p.subtitle;
    const heroImg = document.getElementById('hero-img');
    if (heroImg && p.heroImage) {
      heroImg.src = p.heroImage;
    }
    document.getElementById('about-text').textContent = p.about;
    document.getElementById('about-closing').textContent = p.aboutClosing || '';
    document.getElementById('footer-credits').textContent = p.credits || p.name;
  }

  function renderSkills() {
    const grid = document.getElementById('skills-grid');
    grid.innerHTML = '';
    portfolioData.skills.forEach((skill) => {
      const div = document.createElement('div');
      div.className = 'skill-item';
      div.innerHTML = `<span class="skill-bullet">▸</span><span>${escapeHtml(skill)}</span>`;
      grid.appendChild(div);
    });
  }

  function renderExperience() {
    const list = document.getElementById('experience-list');
    if (!list) return;
    list.innerHTML = '';
    (portfolioData.experience || []).forEach((exp) => {
      const card = document.createElement('article');
      card.className = 'experience-card';
      const highlightsHtml = (exp.highlights || [])
        .map((h) => `<li>${escapeHtml(h)}</li>`)
        .join('');
      card.innerHTML = `
        <div class="experience-header">
          <div>
            <h3 class="experience-role">${escapeHtml(exp.role)}</h3>
            <div class="experience-company">${escapeHtml(exp.company)}</div>
          </div>
          ${exp.period ? `<span class="experience-period">${escapeHtml(exp.period)}</span>` : ''}
        </div>
        ${highlightsHtml ? `<ul class="experience-highlights">${highlightsHtml}</ul>` : ''}
      `;
      list.appendChild(card);
    });
  }

  function renderFilters() {
    const bar = document.getElementById('project-filters');
    const categories = ['All', ...new Set(portfolioData.videoProjects.map((v) => v.category || 'Other'))];
    bar.innerHTML = '';
    categories.forEach((cat) => {
      const btn = document.createElement('button');
      btn.className = `filter-btn ${cat === activeCategory ? 'active' : ''}`;
      btn.textContent = cat;
      btn.addEventListener('click', () => {
        activeCategory = cat;
        renderFilters();
        renderProjects();
      });
      bar.appendChild(btn);
    });
  }

  function renderProjects() {
    const grid = document.getElementById('projects-grid');
    grid.innerHTML = '';
    const filtered =
      activeCategory === 'All'
        ? portfolioData.videoProjects
        : portfolioData.videoProjects.filter((v) => (v.category || 'Other') === activeCategory);

    filtered.forEach((proj) => {
      const card = document.createElement('article');
      card.className = 'project-card';
      const embedUrl = getYouTubeEmbedUrl(proj.youtubeUrl);
      card.innerHTML = `
        <div class="video-wrapper">
          <iframe src="${escapeAttr(embedUrl)}" title="${escapeAttr(proj.title)}" loading="lazy" allowfullscreen></iframe>
        </div>
        <div class="project-body">
          <span class="project-cat">${escapeHtml(proj.category || 'Project')}</span>
          <h3 class="project-title">${escapeHtml(proj.title)}</h3>
          <p class="project-desc">${escapeHtml(proj.description || '')}</p>
          <a href="${escapeAttr(proj.youtubeUrl)}" target="_blank" rel="noopener noreferrer" class="project-link">
            Watch on YouTube &rarr;
          </a>
        </div>
      `;
      grid.appendChild(card);
    });
  }

  function renderPlayStoreGames() {
    const grid = document.getElementById('playstore-grid');
    grid.innerHTML = '';
    portfolioData.playStoreGames.forEach((game) => {
      const card = document.createElement('article');
      card.className = 'game-card';
      const imgSrc = (game.images && game.images[0]) || '';
      card.innerHTML = `
        ${imgSrc ? `<img src="${escapeAttr(imgSrc)}" alt="${escapeAttr(game.title)}" class="game-card-img" loading="lazy" />` : ''}
        <h3>${escapeHtml(game.title)}</h3>
        <a href="${escapeAttr(game.url)}" target="_blank" rel="noopener noreferrer" class="btn btn-primary btn-sm">
          ${escapeHtml(game.buttonText || 'Play on Google Play')}
        </a>
      `;
      const imgEl = card.querySelector('img');
      if (imgEl) {
        imgEl.addEventListener('click', () => openLightbox(imgSrc, game.title));
      }
      grid.appendChild(card);
    });
  }

  function renderItchGames() {
    const list = document.getElementById('itch-list');
    list.innerHTML = '';
    portfolioData.itchGames.forEach((game) => {
      const card = document.createElement('article');
      card.className = 'itch-card';
      const galleryHtml = (game.images || [])
        .map((src) => `<img src="${escapeAttr(src)}" alt="${escapeAttr(game.title)} screenshot" loading="lazy" />`)
        .join('');

      card.innerHTML = `
        <div class="itch-header">
          <h3>${escapeHtml(game.title)}</h3>
          <a href="${escapeAttr(game.url)}" target="_blank" rel="noopener noreferrer" class="btn btn-primary btn-sm">
            ${escapeHtml(game.buttonText || 'Play on Itch.io')} &rarr;
          </a>
        </div>
        ${galleryHtml ? `<div class="itch-gallery">${galleryHtml}</div>` : ''}
      `;
      card.querySelectorAll('.itch-gallery img').forEach((imgEl) => {
        imgEl.addEventListener('click', () => openLightbox(imgEl.src, game.title));
      });
      list.appendChild(card);
    });
  }

  function formatDisplayUrl(url) {
    return (url || '').replace(/^https?:\/\/(www\.)?/, '').replace(/\/$/, '');
  }

  function getGmailComposeUrl(email) {
    return `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(email)}&su=${encodeURIComponent('Portfolio Inquiry')}`;
  }

  function copyText(text, label) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(() => showToast(`Copied ${label}: ${text}`));
    } else {
      showToast(`${label}: ${text}`);
    }
  }

  function renderContact() {
    const c = portfolioData.contact;
    document.getElementById('contact-bg').style.backgroundImage = `url('${c.backgroundImage}')`;
    const grid = document.getElementById('contact-grid');
    const phoneHtml = c.phone
      ? `<div class="contact-card">
          <h4>Phone</h4>
          <span class="contact-card-sub">Call directly</span>
          <a href="tel:${escapeAttr(c.phone)}">${escapeHtml(c.phone)}</a>
        </div>`
      : '';

    grid.innerHTML = `
      <div class="contact-card">
        <h4>Mail</h4>
        <span class="contact-card-sub">Write via Gmail</span>
        <a href="${escapeAttr(getGmailComposeUrl(c.email))}" target="_blank" rel="noopener noreferrer">${escapeHtml(c.email)}</a>
      </div>
      ${phoneHtml}
      <div class="contact-card">
        <h4>LinkedIn</h4>
        <span class="contact-card-sub">Connect professionally</span>
        <a href="${escapeAttr(c.linkedin)}" target="_blank" rel="noopener noreferrer">${escapeHtml(formatDisplayUrl(c.linkedin))}</a>
      </div>
      <div class="contact-card">
        <h4>Play Games On</h4>
        <span class="contact-card-sub">Itch.io Profile</span>
        <a href="${escapeAttr(c.itchProfile)}" target="_blank" rel="noopener noreferrer">${escapeHtml(formatDisplayUrl(c.itchProfile))}</a>
      </div>
    `;
  }

  // =========================================================================
  // GET IN TOUCH MODAL
  // =========================================================================
  const contactModal = document.getElementById('contact-modal');
  const contactModalBody = document.getElementById('contact-modal-body');

  function openContactModal() {
    const c = portfolioData.contact;
    const gmailUrl = getGmailComposeUrl(c.email);
    contactModalBody.innerHTML = `
      <a class="contact-option-btn" href="${escapeAttr(gmailUrl)}" target="_blank" rel="noopener noreferrer">
        <div>
          <div class="contact-option-title">Write to Sheharyar on Gmail</div>
          <div class="contact-option-sub">${escapeHtml(c.email)} (Opens Gmail Compose)</div>
        </div>
        <span class="contact-option-arrow">&rarr;</span>
      </a>
      <div style="display:flex; gap:10px;">
        <a class="btn btn-outline btn-sm" style="flex:1;" href="mailto:${escapeAttr(c.email)}?subject=${encodeURIComponent('Portfolio Inquiry')}">
          Open Mail App
        </a>
        <button type="button" class="btn btn-outline btn-sm" style="flex:1;" id="copy-email-btn">
          Copy Email
        </button>
      </div>
      ${c.phone ? `
      <a class="contact-option-btn" href="tel:${escapeAttr(c.phone)}">
        <div>
          <div class="contact-option-title">Give a Call</div>
          <div class="contact-option-sub">${escapeHtml(c.phone)} (Opens Phone Dialer)</div>
        </div>
        <span class="contact-option-arrow">&rarr;</span>
      </a>
      <button type="button" class="btn btn-outline btn-sm" id="copy-phone-btn">
        Copy Phone Number (${escapeHtml(c.phone)})
      </button>` : ''}
      <a class="contact-option-btn" href="${escapeAttr(c.linkedin)}" target="_blank" rel="noopener noreferrer">
        <div>
          <div class="contact-option-title">Connect on LinkedIn</div>
          <div class="contact-option-sub">${escapeHtml(formatDisplayUrl(c.linkedin))}</div>
        </div>
        <span class="contact-option-arrow">&rarr;</span>
      </a>
      <a class="contact-option-btn" href="${escapeAttr(c.itchProfile)}" target="_blank" rel="noopener noreferrer">
        <div>
          <div class="contact-option-title">Play Games on Itch.io</div>
          <div class="contact-option-sub">${escapeHtml(formatDisplayUrl(c.itchProfile))}</div>
        </div>
        <span class="contact-option-arrow">&rarr;</span>
      </a>
    `;

    const copyEmailBtn = document.getElementById('copy-email-btn');
    if (copyEmailBtn) {
      copyEmailBtn.addEventListener('click', () => copyText(c.email, 'Email'));
    }
    const copyPhoneBtn = document.getElementById('copy-phone-btn');
    if (copyPhoneBtn) {
      copyPhoneBtn.addEventListener('click', () => copyText(c.phone, 'Phone'));
    }

    contactModal.classList.add('open');
    contactModal.setAttribute('aria-hidden', 'false');
  }

  function closeContactModal() {
    contactModal.classList.remove('open');
    contactModal.setAttribute('aria-hidden', 'true');
  }

  document.getElementById('open-contact-modal-btn').addEventListener('click', openContactModal);
  document.getElementById('contact-modal-close').addEventListener('click', closeContactModal);
  contactModal.addEventListener('click', (e) => {
    if (e.target === contactModal) closeContactModal();
  });

  // =========================================================================
  // THEME & NAVIGATION
  // =========================================================================
  const savedTheme = localStorage.getItem(THEME_KEY) || 'dark';
  document.documentElement.setAttribute('data-theme', savedTheme);

  document.getElementById('theme-toggle').addEventListener('click', () => {
    const current = document.documentElement.getAttribute('data-theme');
    const next = current === 'dark' ? 'cream' : 'dark';
    document.documentElement.setAttribute('data-theme', next);
    localStorage.setItem(THEME_KEY, next);
    showToast(`Switched to ${next === 'dark' ? 'Dark Game-Dev' : 'Warm Cream'} theme`);
  });

  const mobileBtn = document.getElementById('mobile-menu-btn');
  const navLinks = document.getElementById('nav-links');
  mobileBtn.addEventListener('click', () => {
    navLinks.classList.toggle('open');
  });
  navLinks.querySelectorAll('a').forEach((a) => {
    a.addEventListener('click', () => navLinks.classList.remove('open'));
  });

  // =========================================================================
  // LIGHTBOX
  // =========================================================================
  const lightboxModal = document.getElementById('lightbox-modal');
  const lightboxImg = document.getElementById('lightbox-img');
  const lightboxCaption = document.getElementById('lightbox-caption');

  function openLightbox(src, caption) {
    lightboxImg.src = src;
    lightboxCaption.textContent = caption || '';
    lightboxModal.classList.add('open');
    lightboxModal.setAttribute('aria-hidden', 'false');
  }

  function closeLightbox() {
    lightboxModal.classList.remove('open');
    lightboxModal.setAttribute('aria-hidden', 'true');
  }

  document.getElementById('lightbox-close').addEventListener('click', closeLightbox);
  lightboxModal.addEventListener('click', (e) => {
    if (e.target === lightboxModal) closeLightbox();
  });

  // =========================================================================
  // CONTENT MANAGER (ADD / EDIT / DELETE / EXPORT)
  // =========================================================================
  const editorModal = document.getElementById('editor-modal');

  function openEditor() {
    populateProfileForm();
    renderManageLists();
    editorModal.classList.add('open');
    editorModal.setAttribute('aria-hidden', 'false');
  }

  function closeEditor() {
    editorModal.classList.remove('open');
    editorModal.setAttribute('aria-hidden', 'true');
  }

  document.getElementById('open-editor-btn').addEventListener('click', openEditor);
  document.getElementById('footer-manage-btn').addEventListener('click', openEditor);
  document.getElementById('editor-close').addEventListener('click', closeEditor);
  editorModal.addEventListener('click', (e) => {
    if (e.target === editorModal) closeEditor();
  });

  // Tabs
  document.querySelectorAll('.tab-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.tab-btn').forEach((b) => b.classList.remove('active'));
      document.querySelectorAll('.tab-pane').forEach((p) => p.classList.remove('active'));
      btn.classList.add('active');
      document.getElementById(`tab-${btn.dataset.tab}`).classList.add('active');
    });
  });

  // Add Video Project
  document.getElementById('form-add-video').addEventListener('submit', (e) => {
    e.preventDefault();
    const title = document.getElementById('vid-title').value.trim();
    const youtubeUrl = document.getElementById('vid-url').value.trim();
    const category = document.getElementById('vid-category').value;
    const description = document.getElementById('vid-desc').value.trim();

    portfolioData.videoProjects.unshift({
      id: 'vid-' + Date.now(),
      title,
      youtubeUrl,
      category,
      description
    });

    saveData();
    renderAll();
    renderManageLists();
    e.target.reset();
    showToast(`Added "${title}" to Projects!`);
  });

  // Add Game (Play Store or Itch.io)
  let pendingImageBase64 = '';
  document.getElementById('game-img-file').addEventListener('change', (e) => {
    const file = e.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      pendingImageBase64 = reader.result;
      showToast('Image loaded for preview!');
    };
    reader.readAsDataURL(file);
  });

  document.getElementById('form-add-game').addEventListener('submit', (e) => {
    e.preventDefault();
    const platform = document.getElementById('game-platform').value;
    const title = document.getElementById('game-title').value.trim();
    const url = document.getElementById('game-url').value.trim();
    const imgUrl = document.getElementById('game-img-url').value.trim();
    const finalImg = imgUrl || pendingImageBase64;

    const newGame = {
      id: 'game-' + Date.now(),
      title,
      url,
      buttonText: platform === 'playstore' ? 'Play on Google Play' : 'Play on Itch.io',
      images: finalImg ? [finalImg] : []
    };

    if (platform === 'playstore') {
      portfolioData.playStoreGames.unshift(newGame);
    } else {
      portfolioData.itchGames.unshift(newGame);
    }

    pendingImageBase64 = '';
    saveData();
    renderAll();
    renderManageLists();
    e.target.reset();
    showToast(`Added "${title}" to ${platform === 'playstore' ? 'Play Store' : 'Itch.io'}!`);
  });

  // Add Experience
  document.getElementById('form-add-experience').addEventListener('submit', (e) => {
    e.preventDefault();
    const role = document.getElementById('exp-role').value.trim();
    const company = document.getElementById('exp-company').value.trim();
    const period = document.getElementById('exp-period').value.trim();
    const highlights = document
      .getElementById('exp-highlights')
      .value.split('\n')
      .map((line) => line.trim())
      .filter(Boolean);

    portfolioData.experience = portfolioData.experience || [];
    portfolioData.experience.unshift({
      id: 'exp-' + Date.now(),
      role,
      company,
      period,
      highlights
    });

    saveData();
    renderAll();
    renderManageLists();
    e.target.reset();
    showToast(`Added "${role} at ${company}"!`);
  });

  // Manage Existing Items
  function renderManageLists() {
    const container = document.getElementById('manage-lists');
    container.innerHTML = '';

    const sections = [
      { key: 'experience', label: 'Experience', getLabel: (item) => `${item.role} @ ${item.company}` },
      { key: 'videoProjects', label: 'Video Projects', getLabel: (item) => item.title },
      { key: 'playStoreGames', label: 'Play Store Games', getLabel: (item) => item.title },
      { key: 'itchGames', label: 'Itch.io Games', getLabel: (item) => item.title }
    ];

    sections.forEach(({ key, label, getLabel }) => {
      const items = portfolioData[key] || [];
      const group = document.createElement('div');
      group.className = 'manage-group';
      group.innerHTML = `<h4>${label} (${items.length})</h4>`;

      items.forEach((item, index) => {
        const itemLabel = getLabel(item);
        const row = document.createElement('div');
        row.className = 'manage-item';
        row.innerHTML = `
          <span class="manage-item-title">${escapeHtml(itemLabel)}</span>
          <button class="btn btn-danger-outline btn-sm" type="button">Delete</button>
        `;
        row.querySelector('button').addEventListener('click', () => {
          portfolioData[key].splice(index, 1);
          saveData();
          renderAll();
          renderManageLists();
          showToast(`Removed "${itemLabel}"`);
        });
        group.appendChild(row);
      });

      container.appendChild(group);
    });
  }

  // Profile & Skills Editor
  function populateProfileForm() {
    document.getElementById('prof-name').value = portfolioData.profile.name || '';
    document.getElementById('prof-subtitle').value = portfolioData.profile.subtitle || '';
    document.getElementById('prof-about').value = portfolioData.profile.about || '';
    document.getElementById('prof-skills').value = (portfolioData.skills || []).join('\n');
    document.getElementById('prof-email').value = portfolioData.contact.email || '';
    document.getElementById('prof-phone').value = portfolioData.contact.phone || '';
    document.getElementById('prof-linkedin').value = portfolioData.contact.linkedin || '';
  }

  document.getElementById('form-edit-profile').addEventListener('submit', (e) => {
    e.preventDefault();
    portfolioData.profile.name = document.getElementById('prof-name').value.trim();
    portfolioData.profile.subtitle = document.getElementById('prof-subtitle').value.trim();
    portfolioData.profile.about = document.getElementById('prof-about').value.trim();
    portfolioData.skills = document
      .getElementById('prof-skills')
      .value.split('\n')
      .map((s) => s.trim())
      .filter(Boolean);
    portfolioData.contact.email = document.getElementById('prof-email').value.trim();
    portfolioData.contact.phone = document.getElementById('prof-phone').value.trim();
    portfolioData.contact.linkedin = document.getElementById('prof-linkedin').value.trim();

    saveData();
    renderAll();
    showToast('Profile & Skills updated!');
  });

  // Reset to Default
  document.getElementById('reset-data-btn').addEventListener('click', () => {
    if (!confirm('Reset all local edits back to the original portfolio data?')) return;
    localStorage.removeItem(STORAGE_KEY);
    portfolioData = JSON.parse(JSON.stringify(window.DEFAULT_PORTFOLIO_DATA));
    renderAll();
    populateProfileForm();
    renderManageLists();
    showToast('Reset to original portfolio data.');
  });

  // Download portfolio-data.js
  document.getElementById('download-data-btn').addEventListener('click', () => {
    const fileContent =
      `/**\n * Updated Portfolio Data\n * Replace js/portfolio-data.js with this file to publish your changes permanently.\n */\n\n` +
      `window.DEFAULT_PORTFOLIO_DATA = ${JSON.stringify(portfolioData, null, 2)};\n`;

    const blob = new Blob([fileContent], { type: 'application/javascript' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'portfolio-data.js';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
    showToast('Downloaded portfolio-data.js!');
  });

  // =========================================================================
  // UTILITIES
  // =========================================================================
  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function escapeAttr(str) {
    return escapeHtml(str);
  }

  let toastTimer;
  function showToast(msg) {
    const toast = document.getElementById('toast');
    toast.textContent = msg;
    toast.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove('show'), 3200);
  }

  // Initial render
  renderAll();

  // =========================================================================
  // NAVBAR HEIGHT → CSS VARIABLE (removes top gap)
  // =========================================================================
  function setNavHeight() {
    const nav = document.getElementById('navbar');
    if (nav) {
      document.documentElement.style.setProperty('--nav-h', nav.offsetHeight + 'px');
    }
  }
  setNavHeight();
  window.addEventListener('resize', setNavHeight);

})();
