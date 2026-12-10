const ICONS = {
  "home": '<path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"></path><polyline points="9 22 9 12 15 12 15 22"></polyline>',
  "map": '<polygon points="1 6 1 22 8 18 16 22 23 18 23 2 16 6 8 2 1 6"></polygon><line x1="8" y1="2" x2="8" y2="18"></line><line x1="16" y1="6" x2="16" y2="22"></line>',
  "users": '<path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"></path><circle cx="9" cy="7" r="4"></circle><path d="M23 21v-2a4 4 0 0 0-3-3.87"></path><path d="M16 3.13a4 4 0 0 1 0 7.75"></path>',
  "chevrons-right": '<polyline points="13 17 18 12 13 7"></polyline><polyline points="6 17 11 12 6 7"></polyline>',
  "tool": '<path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z"></path>',
  "layers": '<polygon points="12 2 2 7 12 12 22 7 12 2"></polygon><polyline points="2 17 12 22 22 17"></polyline><polyline points="2 12 12 17 22 12"></polyline>',
  "check-circle": '<path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path><polyline points="22 4 12 14.01 9 11.01"></polyline>',
  "alert-circle": '<circle cx="12" cy="12" r="10"></circle><line x1="12" y1="8" x2="12" y2="12"></line><line x1="12" y1="16" x2="12.01" y2="16"></line>',
  "archive": '<polyline points="21 8 21 21 3 21 3 8"></polyline><rect x="1" y="3" width="22" height="5"></rect><line x1="10" y1="12" x2="14" y2="12"></line>',
  "monitor": '<rect x="2" y="3" width="20" height="14" rx="2" ry="2"></rect><line x1="8" y1="21" x2="16" y2="21"></line><line x1="12" y1="17" x2="12" y2="21"></line>',
  "list": '<line x1="8" y1="6" x2="21" y2="6"></line><line x1="8" y1="12" x2="21" y2="12"></line><line x1="8" y1="18" x2="21" y2="18"></line><line x1="3" y1="6" x2="3.01" y2="6"></line><line x1="3" y1="12" x2="3.01" y2="12"></line><line x1="3" y1="18" x2="3.01" y2="18"></line>',
  "settings": '<circle cx="12" cy="12" r="3"></circle><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1 0 2.83 2 2 0 0 1-2.83 0l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-2 2 2 2 0 0 1-2-2v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83 0 2 2 0 0 1 0-2.83l.06-.06A1.65 1.65 0 0 0 4.68 15a1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1-2-2 2 2 0 0 1 2-2h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 0-2.83 2 2 0 0 1 2.83 0l.06.06A1.65 1.65 0 0 0 9 4.68a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 2-2 2 2 0 0 1 2 2v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 0 2 2 0 0 1 0 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 2 2 2 2 0 0 1-2 2h-.09a1.65 1.65 0 0 0-1.51 1z"></path>',
  "activity": '<polyline points="22 12 18 12 15 21 9 3 6 12 2 12"></polyline>',
  "cpu": '<rect x="4" y="4" width="16" height="16" rx="2" ry="2"></rect><rect x="9" y="9" width="6" height="6"></rect><line x1="9" y1="1" x2="9" y2="4"></line><line x1="15" y1="1" x2="15" y2="4"></line><line x1="9" y1="20" x2="9" y2="23"></line><line x1="15" y1="20" x2="15" y2="23"></line><line x1="20" y1="9" x2="23" y2="9"></line><line x1="20" y1="14" x2="23" y2="14"></line><line x1="1" y1="9" x2="4" y2="9"></line><line x1="1" y1="14" x2="4" y2="14"></line>',
  "zap": '<polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"></polygon>',
  "box": '<path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"></path><polyline points="3.27 6.96 12 12.01 20.73 6.96"></polyline><line x1="12" y1="22.08" x2="12" y2="12"></line>',
  "star": '<polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"></polygon>',
  "bar-chart": '<line x1="18" y1="20" x2="18" y2="10"></line><line x1="12" y1="20" x2="12" y2="4"></line><line x1="6" y1="20" x2="6" y2="14"></line>',
  "trending-up": '<polyline points="23 6 13.5 15.5 8.5 10.5 1 18"></polyline><polyline points="17 6 23 6 23 12"></polyline>',
  "server": '<rect x="2" y="2" width="20" height="8" rx="2" ry="2"></rect><rect x="2" y="14" width="20" height="8" rx="2" ry="2"></rect><line x1="6" y1="6" x2="6.01" y2="6"></line><line x1="6" y1="18" x2="6.01" y2="18"></line>'
};

const MODULE_GROUPS = [
  {
    key: "sales",
    label: "Monitoring Sales",
    icon: "trending-up",
    href: "pages/sales/ringkasan-customer.html",
    tabs: [
      { key: "sales-ringkasan", label: "Ringkasan Customer", href: "pages/sales/ringkasan-customer.html", icon: "users" },
      { key: "sales-kohort", label: "Kohort & Pembayaran", href: "pages/sales/kohort-pembayaran.html", icon: "layers" },
      { key: "sales-pipeline", label: "Pipeline Penjualan", href: "pages/sales/pipeline-penjualan.html", icon: "bar-chart" },
      { key: "sales-performance-ae", label: "Performance CP AE", href: "pages/sales/performance-ae.html", icon: "activity" },
      { key: "sales-canvasing", label: "Pengawasan Canvasing", href: "pages/sales/pengawasan-canvasing.html", icon: "map" }
    ]
  },
  {
    key: "area",
    label: "Monitoring Area",
    icon: "map",
    href: "pages/area/analisa-area-branch.html",
    tabs: [
      { key: "area-coverage", label: "Coverage Area", href: "pages/area/analisa-area-branch.html", icon: "map" },
      { key: "area-milestones", label: "Milestone Area Branch", href: "pages/area/milestone-area.html", icon: "layers" }
    ]
  },
  {
    key: "teknisi",
    label: "Monitoring Teknisi",
    icon: "tool",
    href: "pages/operational/psb.html",
    tabs: [
      { key: "op-psb", label: "Monitoring Work Order", href: "pages/operational/psb.html", icon: "chevrons-right" },
      { key: "op-issue", label: "Issue & TSO", href: "pages/operational/issue-tso.html", icon: "alert-circle" },
      { key: "op-dismantle", label: "Monitoring Dismantle", href: "pages/operational/dismantle.html", icon: "archive" },
      { key: "op-dismantle-performance", label: "Dismantle Performance", href: "pages/operational/dismantle-performance.html", icon: "tool" },
      { key: "mpp-main", label: "Tim Teknisi & MPP", href: "pages/manpower/mpp.html", icon: "users" }
    ]
  },
  {
    key: "infrastruktur",
    label: "Monitoring Infrastruktur",
    icon: "server",
    href: "pages/infra-monitoring/monitor-odp.html",
    tabs: [
      { key: "infra-monitoring-odp", label: "Monitor ODP", href: "pages/infra-monitoring/monitor-odp.html", icon: "monitor" },
      { key: "infra-monitoring-splitter-area", label: "List Area Splitter", href: "pages/infra-monitoring/list-area-splitter.html", icon: "list" },
      { key: "infra-monitoring-splitter-noconfig", label: "Splitter No Config", href: "pages/infra-monitoring/splitter-no-config.html", icon: "settings" },
      { key: "infra-monitoring-progress", label: "Progress Konfigurasi", href: "pages/infra-monitoring/progress-konfigurasi.html", icon: "activity" },
      { key: "infra-monitoring-map-access", label: "Map Access", href: "pages/infra-monitoring/map-access.html", icon: "map" }
    ]
  },
  {
    key: "asset",
    label: "Monitoring Asset",
    icon: "cpu",
    href: "pages/asset-monitoring/perangkat.html",
    tabs: [
      { key: "asset-perangkat", label: "Monitoring Perangkat", href: "pages/asset-monitoring/perangkat.html", icon: "cpu" },
      { key: "asset-kabel", label: "Monitoring Kabel", href: "pages/asset-monitoring/kabel.html", icon: "zap" },
      { key: "asset-modem", label: "Monitoring Modem", href: "pages/asset-monitoring/modem.html", icon: "box" }
    ]
  }
];

function resolveActiveModule(activeKey) {
  return MODULE_GROUPS.find((mod) => mod.key === activeKey || mod.tabs.some((tab) => tab.key === activeKey)) || null;
}

function renderLayout() {
  const BASE = window.BASE || "";
  const ACTIVE = window.ACTIVE_MENU || "";
  const TIME_MODE = window.FILTER_TIME_MODE || "month";
  const activeModule = resolveActiveModule(ACTIVE);
  const isCollapsedSaved = localStorage.getItem("spvrSidebarCollapsed") === "1";

  const timeFilterControlHtml = TIME_MODE === "date"
    ? `
      <div class="moba-nav-filter-pill" title="Filter Tanggal Operasional">
        <span class="moba-nav-filter-icon" aria-hidden="true">
          <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect width="18" height="18" x="3" y="4" rx="2" ry="2"></rect><line x1="16" y1="2" x2="16" y2="6"></line><line x1="8" y1="2" x2="8" y2="6"></line><line x1="3" y1="10" x2="21" y2="10"></line></svg>
        </span>
        <input type="date" id="globalDateFilter" aria-label="Filter Tanggal" class="moba-nav-date">
      </div>`
    : `
      <div class="moba-nav-filter-group" role="group" aria-label="Filter Waktu Global" title="Filter Bulan dan Tahun">
        <span class="moba-nav-filter-icon" aria-hidden="true">
          <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect width="18" height="18" x="3" y="4" rx="2" ry="2"></rect><line x1="16" y1="2" x2="16" y2="6"></line><line x1="8" y1="2" x2="8" y2="6"></line><line x1="3" y1="10" x2="21" y2="10"></line></svg>
        </span>
        <select id="globalMonthFilter" aria-label="Filter Bulan Global" class="moba-nav-select moba-nav-select-month"></select>
        <span class="moba-nav-filter-divider" aria-hidden="true"></span>
        <select id="globalYearFilter" aria-label="Filter Tahun Global" class="moba-nav-select moba-nav-select-year"></select>
      </div>`;

  const navbarHtml = `
    <header class="moba-header">
      <div class="moba-header-left">
        <button type="button" id="mobileMenuToggle" aria-label="Toggle Menu" aria-expanded="false" aria-controls="sidebarMenu" class="moba-mobile-toggle d-md-none">
          <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
            <path d="M4 5h16"></path>
            <path d="M4 12h16"></path>
            <path d="M4 19h16"></path>
          </svg>
        </button>
        <a href="${BASE}index.html" class="moba-brand" aria-label="GriyaNet ERP Monitoring SPVR">
          <img src="${BASE}assets/img/griyanet-logo.png" alt="GriyaNet Internet Service Provider" class="moba-brand-logo">
          <span class="moba-brand-badge d-none d-sm-inline-flex">SPVR</span>
        </a>
      </div>
      <div class="moba-header-right">
        <div class="moba-nav-filters" role="region" aria-label="Filter Global Branch dan Waktu">
          <div class="moba-nav-filter-pill" title="Filter Branch Global">
            <span class="moba-nav-filter-icon" aria-hidden="true">
              <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"></path><circle cx="12" cy="10" r="3"></circle></svg>
            </span>
            <select id="globalBranchFilter" aria-label="Filter Branch Global" class="moba-nav-select moba-nav-select-branch"></select>
          </div>
          ${timeFilterControlHtml}
        </div>
      </div>
    </header>`;

  const sidebarItem = (href, isItemActive, icon, label) => `
    <li class="nav-item">
      <a href="${BASE}${href}" class="nav-link ${isItemActive ? "active" : ""}" ${isItemActive ? 'aria-current="page"' : ""} title="${label}">
        <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ICONS[icon] || ""}</svg>
        <span class="moba-nav-text">${label}</span>
      </a>
    </li>`;

  const moduleItemsHtml = MODULE_GROUPS.map((mod) =>
    sidebarItem(mod.href, activeModule && activeModule.key === mod.key, mod.icon, mod.label)
  ).join("");

  const spvrSidebar = `
    <nav id="sidebarMenu" class="moba-sidebar ${isCollapsedSaved ? "collapsed" : ""}" aria-label="Navigasi Utama">
      <div class="moba-sidebar-scroll">
        <div class="moba-sidebar-top">
          <span class="moba-sidebar-label">Menu Utama</span>
          <button type="button" id="sidebarCollapseBtn" class="moba-sidebar-collapse-btn d-none d-md-inline-flex" title="Ciutkan / lebarkan sidebar" aria-label="Ciutkan atau lebarkan sidebar">
            <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
              <path d="m15 18-6-6 6-6"></path>
            </svg>
          </button>
        </div>
        <ul class="nav flex-column">
          ${sidebarItem("index.html", ACTIVE === "dashboard", "home", "Dashboard")}
          ${moduleItemsHtml}
        </ul>
      </div>
      <div class="moba-sidebar-footer">
        <div class="moba-user-card">
          <div class="moba-user-avatar" aria-hidden="true">SP</div>
          <div class="moba-user-info">
            <div class="moba-user-name">Supervisor Regional</div>
            <div class="moba-user-role">
              <span class="moba-user-dot" aria-hidden="true"></span>
              <span class="moba-user-role-text">SPVR Monitoring</span>
            </div>
          </div>
          <button type="button" id="sidebarLogoutBtn" class="moba-user-logout" title="Informasi Sesi Prototype" aria-label="Informasi Sesi">
            <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
              <path d="m16 17 5-5-5-5"></path>
              <path d="M21 12H9"></path>
              <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"></path>
            </svg>
          </button>
        </div>
      </div>
    </nav>
    <div id="sidebarBackdrop" class="moba-sidebar-backdrop"></div>`;

  const navbarEl = document.getElementById("app-navbar");
  const sidebarEl = document.getElementById("app-sidebar");
  if (navbarEl) navbarEl.outerHTML = navbarHtml;
  if (sidebarEl) sidebarEl.outerHTML = spvrSidebar;

  const mainEl = document.querySelector("main");
  if (mainEl) {
    mainEl.className = "app-main";
    const rowEl = mainEl.parentElement;
    if (rowEl && rowEl.classList.contains("row")) {
      rowEl.classList.add("app-shell-row");
    }
    const containerEl = rowEl ? rowEl.parentElement : null;
    if (containerEl && containerEl.classList.contains("container-fluid")) {
      containerEl.classList.add("app-shell-container");
    }

    const pageHeader = mainEl.querySelector(".page-header");
    if (activeModule && pageHeader && !mainEl.querySelector(".moba-tabs")) {
      const tabBar = document.createElement("div");
      tabBar.setAttribute("role", "tablist");
      tabBar.setAttribute("aria-label", `Sub menu ${activeModule.label}`);
      tabBar.className = "moba-tabs";
      tabBar.innerHTML = activeModule.tabs.map((tab) => {
        const isTabActive = ACTIVE === tab.key;
        return `
          <a href="${BASE}${tab.href}" role="tab" aria-selected="${isTabActive ? "true" : "false"}" class="moba-tab ${isTabActive ? "active" : ""}">
            <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ICONS[tab.icon] || ""}</svg>
            <span>${tab.label}</span>
          </a>`;
      }).join("");
      pageHeader.insertAdjacentElement("afterend", tabBar);
    }

    if (!mainEl.querySelector("footer.moba-footer")) {
      const footer = document.createElement("footer");
      footer.className = "moba-footer";
      footer.innerHTML = `<span>&copy; 2026 GriyaNet ERP (SPVR). Powered by Business Development PT Dasaria Ceria Luarbiasa</span><span>Mode Prototype Read-Only</span>`;
      mainEl.appendChild(footer);
    }
  }

  if (!document.getElementById("prototypeSessionModal")) {
    const modalWrap = document.createElement("div");
    modalWrap.innerHTML = `
      <div class="modal fade" id="prototypeSessionModal" tabindex="-1" aria-labelledby="prototypeSessionTitle" aria-hidden="true">
        <div class="modal-dialog modal-dialog-centered">
          <div class="modal-content">
            <div class="modal-header">
              <h5 class="modal-title" id="prototypeSessionTitle">Informasi Sesi Prototype SPVR</h5>
              <button type="button" class="btn-close" data-bs-dismiss="modal" aria-label="Tutup"></button>
            </div>
            <div class="modal-body">
              <p class="mb-2">Anda sedang mengakses prototype frontend statis <strong>GriyaNet ERP (Modul Supervisor Regional)</strong>.</p>
              <p class="text-muted small mb-0">Tidak ada autentikasi backend aktif pada lingkungan validasi BRD ini, sehingga tombol sesi tidak mengakhiri halaman.</p>
            </div>
            <div class="modal-footer">
              <button type="button" class="btn btn-primary btn-sm" data-bs-dismiss="modal">Mengerti</button>
            </div>
          </div>
        </div>
      </div>`;
    document.body.appendChild(modalWrap.firstElementChild);
  }

  const openSessionModal = () => {
    const el = document.getElementById("prototypeSessionModal");
    if (el && window.bootstrap && bootstrap.Modal) {
      bootstrap.Modal.getOrCreateInstance(el).show();
    }
  };

  const sidebarLogoutBtn = document.getElementById("sidebarLogoutBtn");
  if (sidebarLogoutBtn) sidebarLogoutBtn.addEventListener("click", openSessionModal);

  const sidebarMenu = document.getElementById("sidebarMenu");
  const collapseBtn = document.getElementById("sidebarCollapseBtn");
  if (collapseBtn && sidebarMenu) {
    collapseBtn.addEventListener("click", () => {
      const collapsed = sidebarMenu.classList.toggle("collapsed");
      localStorage.setItem("spvrSidebarCollapsed", collapsed ? "1" : "0");
    });
  }

  const mobileToggle = document.getElementById("mobileMenuToggle");
  const backdrop = document.getElementById("sidebarBackdrop");
  const setMobileOpen = (open) => {
    if (!sidebarMenu || !backdrop || !mobileToggle) return;
    sidebarMenu.classList.toggle("mobile-open", open);
    backdrop.classList.toggle("show", open);
    mobileToggle.setAttribute("aria-expanded", open ? "true" : "false");
  };
  if (mobileToggle) {
    mobileToggle.addEventListener("click", () => {
      const isOpen = sidebarMenu && sidebarMenu.classList.contains("mobile-open");
      setMobileOpen(!isOpen);
    });
  }
  if (backdrop) {
    backdrop.addEventListener("click", () => setMobileOpen(false));
  }
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && sidebarMenu && sidebarMenu.classList.contains("mobile-open")) {
      setMobileOpen(false);
    }
  });

  // Global Branch Filter
  const globalBranchFilter = document.getElementById("globalBranchFilter");
  if (globalBranchFilter) {
    fillBranchSelect(globalBranchFilter);
    globalBranchFilter.value = getGlobalBranch();
    globalBranchFilter.addEventListener("change", (e) => {
      setGlobalBranch(e.target.value);
    });
  }

  // Global Time Filters (Month + Year OR Date)
  const globalMonthFilter = document.getElementById("globalMonthFilter");
  const globalYearFilter = document.getElementById("globalYearFilter");
  const globalDateFilter = document.getElementById("globalDateFilter");

  if (globalMonthFilter) {
    globalMonthFilter.innerHTML = `<option value="">Semua Bulan</option>` +
      MONTH_NAMES_ID.map((m, idx) => `<option value="${idx + 1}">${m}</option>`).join("");
    globalMonthFilter.value = getGlobalMonth();
    globalMonthFilter.addEventListener("change", (e) => {
      setGlobalPeriod({ month: e.target.value });
    });
  }

  if (globalYearFilter) {
    const curYr = new Date().getFullYear();
    const yrList = [curYr - 2, curYr - 1, curYr, curYr + 1];
    globalYearFilter.innerHTML = `<option value="">Semua Tahun</option>` +
      yrList.map((y) => `<option value="${y}">${y}</option>`).join("");
    globalYearFilter.value = getGlobalYear();
    globalYearFilter.addEventListener("change", (e) => {
      setGlobalPeriod({ year: e.target.value });
    });
  }

  if (globalDateFilter) {
    globalDateFilter.value = getGlobalDate();
    globalDateFilter.addEventListener("change", (e) => {
      setGlobalPeriod({ date: e.target.value });
    });
  }

  window.addEventListener("globalBranchChange", (e) => {
    const branch = e.detail ? e.detail.branch : getGlobalBranch();
    if (globalBranchFilter && globalBranchFilter.value !== branch) {
      globalBranchFilter.value = branch;
    }
  });

  window.addEventListener("globalPeriodChange", () => {
    if (globalMonthFilter && globalMonthFilter.value !== getGlobalMonth()) {
      globalMonthFilter.value = getGlobalMonth();
    }
    if (globalYearFilter && globalYearFilter.value !== getGlobalYear()) {
      globalYearFilter.value = getGlobalYear();
    }
    if (globalDateFilter && globalDateFilter.value !== getGlobalDate()) {
      globalDateFilter.value = getGlobalDate();
    }
  });
}

document.addEventListener("DOMContentLoaded", renderLayout);
