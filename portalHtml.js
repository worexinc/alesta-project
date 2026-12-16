// ALESTA SYSTEM — Kökten Yenilenmiş Split-Screen Dashboard & Slide-Over Test Arayüzü

export function renderPortalHtml({ API_TITLE, BASE_URL, DISCORD_URL, ENDPOINTS }) {
  const categories = [...new Set(ENDPOINTS.map((e) => e.kategori))];
  const catCounts = categories.reduce((acc, c) => {
    acc[c] = ENDPOINTS.filter((e) => e.kategori === c).length;
    return acc;
  }, {});

  const escapeHtml = (str = '') =>
    String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');

  const endpointsMetaJson = JSON.stringify(
    ENDPOINTS.map((ep) => ({
      method: ep.method,
      path: ep.path,
      kategori: ep.kategori,
      description: ep.description,
      params: ep.params || '',
      example: ep.example,
      type: ep.type,
      yeni: Boolean(ep.yeni),
    }))
  ).replace(/</g, '\\u003c');

  return `<!DOCTYPE html>
<html lang="tr">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0, viewport-fit=cover" />
  <title>${escapeHtml(API_TITLE || 'ALESTA SYSTEM')} — Developer Dashboard</title>
  <meta name="description" content="Discord botları ve web projeleri için ${ENDPOINTS.length} ücretsiz Türkçe JSON ve PNG görsel API servisi." />
  <link rel="icon" type="image/png" href="logo.png" />
  <link rel="apple-touch-icon" href="logo.png" />
  <meta property="og:title" content="${escapeHtml(API_TITLE || 'ALESTA SYSTEM')} — Developer Dashboard" />
  <meta property="og:description" content="Modern JSON ve PNG API servisleri." />
  <meta property="og:image" content="${BASE_URL}/banner.jpg" />
  <meta name="twitter:card" content="summary_large_image" />
  <link rel="preconnect" href="https://fonts.googleapis.com" />
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
  <link href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800&family=JetBrains+Mono:wght@400;500;600&display=swap" rel="stylesheet" />
  <style>
    :root {
      --bg: #040508;
      --sidebar: #090b12;
      --card: rgba(14, 17, 26, 0.82);
      --border: rgba(255, 255, 255, 0.08);
      --border-hover: rgba(99, 102, 241, 0.5);
      --text: #f8fafc;
      --muted: #94a3b8;
      --accent: #6366f1;
      --emerald: #10b981;
    }

    * { box-sizing: border-box; margin: 0; padding: 0; }

    body {
      font-family: 'Plus Jakarta Sans', -apple-system, BlinkMacSystemFont, sans-serif;
      background: var(--bg);
      color: var(--text);
      min-height: 100vh;
      display: flex;
      overflow-x: hidden;
    }

    /* Sol Sabit Sidebar */
    .sidebar {
      width: 272px;
      flex-shrink: 0;
      background: var(--sidebar);
      border-right: 1px solid var(--border);
      height: 100vh;
      position: sticky;
      top: 0;
      display: flex;
      flex-direction: column;
      padding: 20px 16px;
      overflow-y: auto;
      z-index: 1000;
      transition: transform 0.3s cubic-bezier(0.22, 1, 0.36, 1);
    }

    .brand {
      display: flex;
      align-items: center;
      gap: 12px;
      padding-bottom: 18px;
      margin-bottom: 16px;
      border-bottom: 1px solid var(--border);
    }
    .brand img {
      width: 42px;
      height: 42px;
      border-radius: 12px;
      object-fit: cover;
      border: 1px solid rgba(255, 255, 255, 0.14);
    }
    .brand-title { font-size: 1rem; font-weight: 800; letter-spacing: -0.02em; }
    .brand-sub { font-size: 0.72rem; color: var(--emerald); font-weight: 600; display: flex; align-items: center; gap: 5px; }
    .dot-live { width: 7px; height: 7px; border-radius: 50%; background: var(--emerald); box-shadow: 0 0 8px var(--emerald); }

    .nav-label {
      font-size: 0.7rem;
      font-weight: 700;
      text-transform: uppercase;
      letter-spacing: 0.08em;
      color: #64748b;
      margin: 12px 8px 8px;
    }

    .side-btn {
      display: flex;
      align-items: center;
      justify-content: space-between;
      width: 100%;
      padding: 10px 12px;
      border-radius: 10px;
      border: none;
      background: transparent;
      color: var(--muted);
      font-size: 0.86rem;
      font-weight: 600;
      cursor: pointer;
      text-decoration: none;
      margin-bottom: 3px;
      transition: background 0.18s ease, color 0.18s ease, transform 0.18s ease;
    }
    .side-btn-left { display: flex; align-items: center; gap: 10px; }
    .side-btn:hover { background: rgba(255, 255, 255, 0.04); color: #fff; transform: translateX(2px); }
    .side-btn.active { background: rgba(99, 102, 241, 0.18); color: #fff; border: 1px solid rgba(99, 102, 241, 0.35); }
    .side-count {
      font-family: 'JetBrains Mono', monospace;
      font-size: 0.72rem;
      background: rgba(255, 255, 255, 0.06);
      padding: 2px 7px;
      border-radius: 6px;
      color: #cbd5e1;
    }

    /* Sağ Ana Alan */
    .main {
      flex: 1;
      min-width: 0;
      display: flex;
      flex-direction: column;
    }

    .topbar {
      position: sticky;
      top: 0;
      z-index: 900;
      background: rgba(4, 5, 8, 0.82);
      backdrop-filter: blur(16px);
      border-bottom: 1px solid var(--border);
      padding: 14px 28px;
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 14px;
    }

    .mobile-menu-btn {
      display: none;
      width: 40px;
      height: 40px;
      border-radius: 10px;
      background: rgba(255, 255, 255, 0.05);
      border: 1px solid var(--border);
      flex-direction: column;
      align-items: center;
      justify-content: center;
      gap: 4px;
      cursor: pointer;
    }
    .mobile-menu-btn span { width: 18px; height: 2px; background: #fff; border-radius: 2px; }

    .search-box {
      flex: 1;
      max-width: 420px;
      position: relative;
    }
    .search-input {
      width: 100%;
      background: rgba(14, 17, 26, 0.9);
      border: 1px solid var(--border);
      border-radius: 10px;
      padding: 9px 14px;
      color: #fff;
      font-size: 0.86rem;
      outline: none;
      transition: border-color 0.2s ease;
    }
    .search-input:focus { border-color: var(--accent); }

    .base-pill {
      font-family: 'JetBrains Mono', monospace;
      font-size: 0.78rem;
      color: #c7d2fe;
      background: rgba(99, 102, 241, 0.14);
      border: 1px solid rgba(99, 102, 241, 0.35);
      padding: 8px 12px;
      border-radius: 10px;
      cursor: pointer;
      white-space: nowrap;
      transition: background 0.2s ease;
    }
    .base-pill:hover { background: rgba(99, 102, 241, 0.25); }

    .content {
      padding: 26px 28px 60px;
      max-width: 1200px;
      width: 100%;
    }

    /* Kompakt Banner */
    .hero-banner {
      border-radius: 20px;
      overflow: hidden;
      border: 1px solid var(--border);
      background: url('banner.jpg') center/cover no-repeat, linear-gradient(135deg, #1e1b4b, #0f172a);
      position: relative;
      padding: 30px 28px;
      margin-bottom: 24px;
    }
    .hero-banner::before {
      content: '';
      position: absolute;
      inset: 0;
      background: linear-gradient(90deg, rgba(4, 5, 8, 0.92) 0%, rgba(4, 5, 8, 0.65) 100%);
    }
    .hero-banner-inner { position: relative; z-index: 1; max-width: 640px; }
    .hero-banner h1 { font-size: 1.75rem; font-weight: 800; letter-spacing: -0.03em; margin-bottom: 6px; }
    .hero-banner p { font-size: 0.92rem; color: #cbd5e1; }

    @keyframes fadeUp {
      from { opacity: 0; transform: translateY(10px); }
      to { opacity: 1; transform: translateY(0); }
    }
    .view-anim { animation: fadeUp 0.3s cubic-bezier(0.22, 1, 0.36, 1) forwards; }

    /* 2 Sütunlu API Kartları Grid */
    .api-grid {
      display: grid;
      grid-template-columns: repeat(2, minmax(0, 1fr));
      gap: 14px;
    }

    .api-card {
      background: var(--card);
      border: 1px solid var(--border);
      border-radius: 16px;
      padding: 18px;
      display: flex;
      flex-direction: column;
      justify-content: space-between;
      gap: 14px;
      transition: transform 0.22s cubic-bezier(0.22, 1, 0.36, 1), border-color 0.22s ease, box-shadow 0.22s ease;
    }
    .api-card:hover {
      transform: translateY(-3px);
      border-color: var(--border-hover);
      box-shadow: 0 14px 30px rgba(0, 0, 0, 0.4);
    }

    .card-top { display: flex; align-items: center; justify-content: space-between; gap: 8px; flex-wrap: wrap; margin-bottom: 8px; }
    .card-path-wrap { display: flex; align-items: center; gap: 8px; }
    .method-badge {
      font-family: 'JetBrains Mono', monospace;
      font-size: 0.7rem;
      font-weight: 700;
      padding: 3px 7px;
      border-radius: 6px;
      background: rgba(16, 185, 129, 0.16);
      color: #34d399;
      border: 1px solid rgba(16, 185, 129, 0.3);
    }
    .card-path { font-family: 'JetBrains Mono', monospace; font-size: 0.92rem; font-weight: 700; color: #fff; }
    .type-badge { font-size: 0.68rem; font-weight: 700; padding: 3px 8px; border-radius: 6px; background: rgba(255, 255, 255, 0.06); color: var(--muted); }
    .type-badge.new { background: rgba(99, 102, 241, 0.22); color: #a5b4fc; border: 1px solid rgba(99, 102, 241, 0.35); }
    .card-desc { font-size: 0.84rem; color: var(--muted); line-height: 1.5; }
    .card-params { font-size: 0.76rem; color: #64748b; margin-top: 6px; font-family: 'JetBrains Mono', monospace; }

    .card-actions { display: flex; gap: 8px; padding-top: 10px; border-top: 1px solid var(--border); }
    .btn-test {
      flex: 1;
      background: linear-gradient(135deg, #6366f1, #4f46e5);
      color: #fff;
      border: none;
      padding: 8px 12px;
      border-radius: 9px;
      font-size: 0.8rem;
      font-weight: 600;
      cursor: pointer;
      transition: opacity 0.2s ease, transform 0.18s ease;
    }
    .btn-test:hover { opacity: 0.92; transform: translateY(-1px); }
    .btn-copy {
      background: rgba(255, 255, 255, 0.05);
      color: #cbd5e1;
      border: 1px solid var(--border);
      padding: 8px 12px;
      border-radius: 9px;
      font-size: 0.8rem;
      font-weight: 600;
      cursor: pointer;
    }
    .btn-copy:hover { background: rgba(255, 255, 255, 0.1); color: #fff; }

    /* Sağdan Kayan Test Çekmecesi (Slide-over Drawer) */
    .drawer-backdrop {
      position: fixed;
      inset: 0;
      background: rgba(0, 0, 0, 0.6);
      backdrop-filter: blur(4px);
      z-index: 1400;
      opacity: 0;
      visibility: hidden;
      transition: opacity 0.25s ease, visibility 0.25s ease;
    }
    .drawer-backdrop.open { opacity: 1; visibility: visible; }

    .test-drawer {
      position: fixed;
      top: 0;
      right: 0;
      width: 480px;
      max-width: 100vw;
      height: 100vh;
      background: #0b0e17;
      border-left: 1px solid var(--border);
      z-index: 1401;
      padding: 24px;
      display: flex;
      flex-direction: column;
      gap: 16px;
      overflow-y: auto;
      transform: translateX(100%);
      transition: transform 0.3s cubic-bezier(0.22, 1, 0.36, 1);
    }
    .test-drawer.open { transform: translateX(0); }

    .drawer-head { display: flex; align-items: center; justify-content: space-between; padding-bottom: 14px; border-bottom: 1px solid var(--border); }
    .drawer-close { background: rgba(255, 255, 255, 0.06); border: 1px solid var(--border); color: #fff; width: 34px; height: 34px; border-radius: 9px; cursor: pointer; font-size: 1rem; }
    .code-pre {
      font-family: 'JetBrains Mono', monospace;
      font-size: 0.78rem;
      color: #e2e8f0;
      background: #05070c;
      border: 1px solid var(--border);
      padding: 12px;
      border-radius: 10px;
      overflow-x: auto;
      white-space: pre-wrap;
      word-break: break-word;
      max-height: 300px;
    }

    /* Yönetim Ekibi */
    .team-section { display: none; }
    .team-section.active { display: block; animation: fadeUp 0.3s cubic-bezier(0.22, 1, 0.36, 1) forwards; }
    .team-grid { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 16px; }
    .team-card { background: var(--card); border: 1px solid var(--border); border-radius: 18px; overflow: hidden; }
    .team-banner { height: 96px; background: linear-gradient(135deg, #1e1b4b, #312e81); background-size: cover; background-position: center; }
    .team-body { padding: 0 20px 20px; }
    .team-top-row { display: flex; align-items: flex-end; justify-content: space-between; margin-top: -34px; margin-bottom: 10px; }
    .team-avatar-wrap { position: relative; width: 72px; height: 72px; }
    .team-avatar-img { width: 72px; height: 72px; border-radius: 50%; border: 4px solid #0e111a; object-fit: cover; background: #1e293b; }
    .team-status-dot { position: absolute; right: 2px; bottom: 2px; width: 16px; height: 16px; border-radius: 50%; border: 3px solid #0e111a; background: #80848e; }
    .team-status-dot.online { background: #23a55a; }
    .team-status-dot.idle { background: #f0b232; }
    .team-status-dot.dnd { background: #f23f43; }
    .team-badges { display: flex; gap: 6px; background: rgba(255, 255, 255, 0.05); border: 1px solid var(--border); padding: 4px 8px; border-radius: 8px; }
    .team-badge-icon { width: 18px; height: 18px; }
    .team-name { font-size: 1.08rem; font-weight: 700; }
    .team-handle { font-size: 0.8rem; color: var(--muted); margin-bottom: 4px; }
    .team-role { font-size: 0.84rem; color: #a5b4fc; font-weight: 600; margin-bottom: 8px; }
    .team-bio { font-size: 0.82rem; color: #cbd5e1; background: rgba(255, 255, 255, 0.03); border-radius: 8px; padding: 8px 10px; margin-bottom: 10px; white-space: pre-line; }
    .team-activity { font-size: 0.78rem; color: #e2e8f0; background: rgba(16, 185, 129, 0.1); border: 1px solid rgba(16, 185, 129, 0.25); border-radius: 8px; padding: 7px 10px; margin-bottom: 10px; }
    .team-connections { display: flex; flex-wrap: wrap; gap: 6px; margin-bottom: 10px; }
    .team-conn-pill { font-size: 0.74rem; color: #cbd5e1; background: rgba(255, 255, 255, 0.05); border: 1px solid var(--border); padding: 3px 8px; border-radius: 6px; }
    .team-id { font-family: 'JetBrains Mono', monospace; font-size: 0.74rem; color: #a5b4fc; background: rgba(99, 102, 241, 0.12); border: 1px solid rgba(99, 102, 241, 0.25); padding: 3px 9px; border-radius: 6px; display: inline-block; }

    .toast {
      position: fixed;
      bottom: 20px;
      right: 20px;
      z-index: 1600;
      background: #111625;
      border: 1px solid var(--border-hover);
      color: #fff;
      padding: 10px 16px;
      border-radius: 10px;
      font-size: 0.84rem;
      font-weight: 600;
      opacity: 0;
      transform: translateY(10px);
      pointer-events: none;
      transition: all 0.22s ease;
    }
    .toast.show { opacity: 1; transform: translateY(0); }

    @media (max-width: 920px) {
      .sidebar { position: fixed; left: 0; top: 0; transform: translateX(-100%); }
      .sidebar.open { transform: translateX(0); }
      .mobile-menu-btn { display: flex; }
      .api-grid, .team-grid { grid-template-columns: 1fr; }
      .topbar { padding: 12px 16px; }
      .content { padding: 18px 16px 50px; }
      .base-pill { display: none; }
    }
  </style>
</head>
<body>
  <aside class="sidebar" id="sidebar">
    <div class="brand">
      <img src="logo.png" alt="ALESTA SYSTEM" />
      <div>
        <div class="brand-title">${escapeHtml(API_TITLE || 'ALESTA SYSTEM')}</div>
        <div class="brand-sub"><span class="dot-live"></span> ${ENDPOINTS.length} Aktif API</div>
      </div>
    </div>

    <div class="nav-label">Menü</div>
    <button type="button" class="side-btn active" id="navHome" onclick="switchView('home')">
      <span class="side-btn-left">
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/></svg>
        Ana Sayfa
      </span>
    </button>
    <button type="button" class="side-btn" id="navApis" onclick="switchView('apiler')">
      <span class="side-btn-left">
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="16 18 22 12 16 6"/><polyline points="8 6 2 12 8 18"/></svg>
        API'ler
      </span>
      <span class="side-count">${ENDPOINTS.length}</span>
    </button>
    <button type="button" class="side-btn" id="navTeam" onclick="switchView('ekip')">
      <span class="side-btn-left">
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>
        Yönetim Ekibi
      </span>
      <span class="side-count">2</span>
    </button>
    <a class="side-btn" href="${escapeHtml(DISCORD_URL)}" target="_blank" rel="noopener noreferrer">
      <span class="side-btn-left">
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"/></svg>
        Discord Sunucumuz
      </span>
    </a>

    <div class="nav-label">Kategoriler</div>
    <button type="button" class="side-btn cat-btn active" data-cat="hepsi" onclick="selectCat('hepsi', this)">
      <span>Tümü</span><span class="side-count">${ENDPOINTS.length}</span>
    </button>
    ${categories.map((c) => `
    <button type="button" class="side-btn cat-btn" data-cat="${escapeHtml(c)}" onclick="selectCat('${escapeHtml(c)}', this)">
      <span>${escapeHtml(c)}</span><span class="side-count">${catCounts[c]}</span>
    </button>`).join('')}
  </aside>

  <div class="main">
    <header class="topbar">
      <button type="button" class="mobile-menu-btn" aria-label="Menü" onclick="document.getElementById('sidebar').classList.toggle('open')">
        <span></span><span></span><span></span>
      </button>
      <div class="search-box">
        <input type="search" id="searchInput" class="search-input" placeholder="API ara (ör. deprem, spotify, qr, ekip)..." />
      </div>
      <button type="button" class="base-pill" onclick="navigator.clipboard.writeText('${BASE_URL}');showToast('Base URL kopyalandı!')">${BASE_URL}</button>
    </header>

    <div class="content">
      <section id="homeView" class="view-anim">
        <div class="hero-banner" style="padding:42px 32px;margin-bottom:22px;">
          <div class="hero-banner-inner">
            <div style="display:inline-flex;align-items:center;gap:8px;font-size:0.76rem;font-weight:700;color:#34d399;background:rgba(16,185,129,0.14);border:1px solid rgba(16,185,129,0.3);padding:4px 12px;border-radius:999px;margin-bottom:12px;">
              <span class="dot-live"></span> SİSTEM ÇEVRİMİÇİ · ${ENDPOINTS.length} AKTİF SERVİS
            </div>
            <h1 style="font-size:2.1rem;margin-bottom:10px;">${escapeHtml(API_TITLE || 'ALESTA SYSTEM')}</h1>
            <p style="margin-bottom:20px;">Discord botları, web uygulamaları ve otomasyon sistemleri için yüksek hızlı, ücretsiz Türkçe JSON &amp; PNG görsel API platformu.</p>
            <div style="display:flex;gap:10px;flex-wrap:wrap;">
              <button type="button" class="btn-test" style="flex:0;padding:11px 20px;font-size:0.88rem;" onclick="switchView('apiler')">API'leri Keşfet (${ENDPOINTS.length})</button>
              <button type="button" class="btn-copy" style="padding:11px 18px;font-size:0.88rem;" onclick="switchView('ekip')">Yönetim Ekibi</button>
            </div>
          </div>
        </div>

        <div style="display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:14px;margin-bottom:22px;">
          <div class="api-card" style="gap:6px;">
            <div style="font-size:0.78rem;color:var(--muted);">Aktif Endpoint</div>
            <div style="font-size:1.45rem;font-weight:800;color:#fff;">${ENDPOINTS.length} Servis</div>
            <div style="font-size:0.78rem;color:#a5b4fc;">JSON &amp; PNG Görsel</div>
          </div>
          <div class="api-card" style="gap:6px;">
            <div style="font-size:0.78rem;color:var(--muted);">Erişim &amp; Hız</div>
            <div style="font-size:1.45rem;font-weight:800;color:#34d399;">Açık CORS</div>
            <div style="font-size:0.78rem;color:var(--muted);">Ücretsiz · Anahtarsız</div>
          </div>
          <div class="api-card" style="gap:6px;">
            <div style="font-size:0.78rem;color:var(--muted);">Canlı Adres</div>
            <div style="font-family:'JetBrains Mono',monospace;font-size:0.86rem;font-weight:700;color:#fff;word-break:break-all;">${BASE_URL}</div>
            <div style="font-size:0.78rem;color:var(--muted);">7/24 Aktif</div>
          </div>
        </div>
      </section>

      <section id="apisView" class="view-anim" style="display:none;">
        <div class="api-grid" id="apiGrid">
          ${ENDPOINTS.map((ep, i) => `
          <div class="api-card" data-cat="${escapeHtml(ep.kategori)}" data-search="${escapeHtml((ep.path + ' ' + ep.description + ' ' + (ep.params || '')).toLowerCase())}">
            <div>
              <div class="card-top">
                <div class="card-path-wrap">
                  <span class="method-badge">${escapeHtml(ep.method)}</span>
                  <span class="card-path">${escapeHtml(ep.path)}</span>
                </div>
                <span class="type-badge ${ep.yeni ? 'new' : ''}">${ep.type === 'image' ? 'PNG' : 'JSON'}${ep.yeni ? ' · YENİ' : ''}</span>
              </div>
              <div class="card-desc">${escapeHtml(ep.description)}</div>
              <div class="card-params">Parametre: ${escapeHtml(ep.params || 'Yok')}</div>
            </div>
            <div class="card-actions">
              <button type="button" class="btn-test" onclick="openTestDrawer(${i})">Canlı Test &amp; Kod</button>
              <button type="button" class="btn-copy" onclick="navigator.clipboard.writeText('${escapeHtml(ep.example)}');showToast('URL kopyalandı!')">URL Kopyala</button>
            </div>
          </div>`).join('')}
        </div>
      </section>

      <section id="teamView" class="team-section">
        <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:16px;flex-wrap:wrap;gap:10px;">
          <div>
            <h2 style="font-size:1.25rem;font-weight:700;">Geliştiriciler &amp; Yönetim Ekibi</h2>
            <p style="font-size:0.84rem;color:var(--muted);">Canlı Discord profil, durum, rozet ve aktivite widget'ı</p>
          </div>
          <span class="team-id" id="teamSyncState">Canlı senkronizasyon aktif</span>
        </div>
        <div class="team-grid" id="teamGrid"></div>
      </section>
    </div>
  </div>

  <div class="drawer-backdrop" id="drawerBackdrop" onclick="closeTestDrawer()"></div>
  <aside class="test-drawer" id="testDrawer">
    <div class="drawer-head">
      <div>
        <div style="font-family:'JetBrains Mono',monospace;font-weight:700;font-size:1rem;" id="drawerTitle">/endpoint</div>
        <div style="font-size:0.8rem;color:var(--muted);" id="drawerDesc">Açıklama</div>
      </div>
      <button type="button" class="drawer-close" onclick="closeTestDrawer()">✕</button>
    </div>
    <div>
      <div style="font-size:0.8rem;font-weight:700;color:#c7d2fe;margin-bottom:6px;">Discord.js Kullanım Örneği</div>
      <pre class="code-pre" id="drawerCode"></pre>
    </div>
    <div>
      <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:6px;">
        <span style="font-size:0.8rem;font-weight:700;color:#34d399;">Canlı Yanıt</span>
        <button type="button" class="btn-test" style="flex:0;padding:6px 12px;" id="drawerRunBtn">Yeniden Test Et</button>
      </div>
      <div class="code-pre" id="drawerResult">Yükleniyor...</div>
    </div>
  </aside>

  <div id="toast" class="toast"></div>

  <script>
    const LIVE_BASE = '${BASE_URL}';
    const ALL_ENDPOINTS = ${endpointsMetaJson};
    let activeCat = 'hepsi';
    let toastTimer = null;

    function showToast(msg) {
      const t = document.getElementById('toast');
      if (!t) return;
      t.textContent = msg;
      t.classList.add('show');
      clearTimeout(toastTimer);
      toastTimer = setTimeout(() => t.classList.remove('show'), 2200);
    }

    function esc(s) {
      return String(s || '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
    }

    window.switchView = function (view) {
      const home = document.getElementById('homeView');
      const apis = document.getElementById('apisView');
      const team = document.getElementById('teamView');
      document.getElementById('navHome')?.classList.toggle('active', view === 'home');
      document.getElementById('navApis')?.classList.toggle('active', view === 'apiler');
      document.getElementById('navTeam')?.classList.toggle('active', view === 'ekip');
      if (home) home.style.display = view === 'home' ? '' : 'none';
      if (apis) apis.style.display = view === 'apiler' ? '' : 'none';
      if (team) team.classList.toggle('active', view === 'ekip');
      document.getElementById('sidebar')?.classList.remove('open');
    };

    window.selectCat = function (cat, btn) {
      switchView('apiler');
      activeCat = cat;
      document.querySelectorAll('.cat-btn').forEach((b) => b.classList.remove('active'));
      if (btn) btn.classList.add('active');
      filterCards();
    };

    function filterCards() {
      const q = (document.getElementById('searchInput')?.value || '').trim().toLowerCase();
      document.querySelectorAll('.api-card').forEach((card) => {
        const catOk = activeCat === 'hepsi' || card.dataset.cat === activeCat;
        const qOk = !q || (card.dataset.search || '').includes(q);
        card.style.display = (catOk && qOk) ? 'flex' : 'none';
      });
    }
    document.getElementById('searchInput')?.addEventListener('input', filterCards);

    window.openTestDrawer = function (i) {
      const ep = ALL_ENDPOINTS[i];
      if (!ep) return;
      const relUrl = ep.example.replace(LIVE_BASE, '').replace(/^\\//, '');
      document.getElementById('drawerTitle').textContent = ep.method + ' ' + ep.path;
      document.getElementById('drawerDesc').textContent = ep.description;
      document.getElementById('drawerCode').textContent = "const res = await fetch('" + ep.example + "');\\nconst data = await res.json();\\nconsole.log(data);";
      document.getElementById('drawerBackdrop').classList.add('open');
      document.getElementById('testDrawer').classList.add('open');
      document.getElementById('drawerRunBtn').onclick = () => runDrawerTest(ep, relUrl);
      runDrawerTest(ep, relUrl);
    };

    window.closeTestDrawer = function () {
      document.getElementById('drawerBackdrop').classList.remove('open');
      document.getElementById('testDrawer').classList.remove('open');
    };

    async function runDrawerTest(ep, relUrl) {
      const box = document.getElementById('drawerResult');
      box.textContent = 'İstek gönderiliyor...';
      try {
        if (ep.type === 'image') {
          box.innerHTML = '<img src="' + esc(relUrl) + '" style="max-width:100%;border-radius:8px;" alt="Önizleme" />';
          return;
        }
        const res = await fetch(relUrl);
        const data = await res.json();
        box.textContent = JSON.stringify(data, null, 2);
      } catch (err) {
        box.textContent = 'Hata: ' + err.message;
      }
    }

    (function () {
      const grid = document.getElementById('teamGrid');
      const syncEl = document.getElementById('teamSyncState');
      if (!grid) return;
      const statusLabels = { online: 'Çevrimiçi', idle: 'Boşta', dnd: 'Rahatsız Etmeyin', offline: 'Çevrimdışı' };

      async function loadLiveTeam() {
        try {
          const res = await fetch('ekip/canli');
          const json = await res.json();
          if (!json.ok || !Array.isArray(json.data)) return;
          grid.innerHTML = json.data.map((m) => {
            const bannerStyle = m.banner_url ? 'background-image:url(' + esc(m.banner_url) + ')' : '';
            const badgesHtml = (m.badges || []).length
              ? '<div class="team-badges">' + m.badges.map((b) => '<img class="team-badge-icon" title="' + esc(b.description || b.id) + '" src="https://cdn.discordapp.com/badge-icons/' + esc(b.icon) + '.png" alt="' + esc(b.id) + '" />').join('') + '</div>'
              : '';
            const bioHtml = m.bio ? '<div class="team-bio">' + esc(m.bio) + '</div>' : '';
            const actText = m.spotify
              ? 'Spotify: ' + m.spotify.song + ' — ' + m.spotify.artist
              : (m.activity ? m.activity.name + (m.activity.details ? ' · ' + m.activity.details : '') : (m.custom_status || ''));
            const actHtml = actText ? '<div class="team-activity">' + esc(actText) + '</div>' : '';
            const connHtml = (m.connected_accounts || []).length
              ? '<div class="team-connections">' + m.connected_accounts.map((c) => '<span class="team-conn-pill">' + esc(c.type) + ': ' + esc(c.name) + '</span>').join('') + '</div>'
              : '';

            return '<div class="team-card">'
              + '<div class="team-banner" style="' + bannerStyle + '"></div>'
              + '<div class="team-body">'
              + '<div class="team-top-row">'
              + '<div class="team-avatar-wrap">'
              + '<img class="team-avatar-img" src="' + esc(m.avatar_url) + '" onerror="this.onerror=null;this.src=\\'https://cdn.discordapp.com/embed/avatars/0.png\\'" alt="' + esc(m.name) + '" />'
              + '<span class="team-status-dot ' + esc(m.status) + '"></span>'
              + '</div>'
              + badgesHtml
              + '</div>'
              + '<div class="team-name">' + esc(m.name) + '</div>'
              + '<div class="team-handle">@' + esc(m.username) + ' · ' + esc(statusLabels[m.status] || 'Çevrimdışı') + '</div>'
              + '<div class="team-role">' + esc(m.role) + '</div>'
              + bioHtml + actHtml + connHtml
              + '<span class="team-id">ID: ' + esc(m.id) + '</span>'
              + '</div></div>';
          }).join('');
          if (syncEl) syncEl.textContent = 'Canlı · ' + new Date().toLocaleTimeString('tr-TR');
        } catch (_) {}
      }
      loadLiveTeam();
      setInterval(loadLiveTeam, 30000);
    })();
  </script>
</body>
</html>`;
}
