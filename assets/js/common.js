const BADGE_MAP = {
  "Aktif": "bg-success", "Active": "bg-success", "Selesai": "bg-success",
  "Complete": "bg-success", "Terjadwal Hari Ini": "bg-info", "Primary": "bg-primary",
  "Isolir": "bg-warning", "Pending": "bg-warning",
  "Menunggu Pembayaran": "bg-warning", "Menunggu Penjadwalan": "bg-warning",
  "Wait List": "bg-warning", "Low Stock": "bg-warning",
  "Dalam Proses": "bg-info", "Penjadwalan": "bg-info",
  "Menunggu Teknisi": "bg-secondary", "Terminate": "bg-danger", "Closed": "bg-danger",
  "Gagal Instalasi": "bg-danger", "Critical": "bg-danger", "Non Aktif": "bg-secondary", "Off": "bg-secondary",
  "Dibatalkan": "bg-secondary", "Training": "bg-info", "Pegawai": "bg-success", "Overlay": "bg-secondary",
  "Perangkat Kembali Lengkap": "bg-success", "Perangkat Sebagian": "bg-warning",
  "Tidak Ditemukan": "bg-danger", "Waiting": "bg-warning",
  "Available": "bg-success", "Printed": "bg-info"
};

const MONTH_NAMES_ID = [
  "Januari", "Februari", "Maret", "April", "Mei", "Juni",
  "Juli", "Agustus", "September", "Oktober", "November", "Desember"
];

const MONTH_ABBR_MAP = {
  Jan: 1, Feb: 2, Mar: 3, Apr: 4, May: 5, Mei: 5, Jun: 6,
  Jul: 7, Aug: 8, Agu: 8, Sep: 9, Oct: 10, Okt: 10, Nov: 11, Dec: 12, Des: 12
};

function badge(status){
  const cls = BADGE_MAP[status] || "bg-secondary";
  return `<span class="badge ${cls}">${status}</span>`;
}

function escapeHtmlAttr(val) {
  return String(val ?? "")
    .replaceAll("&", "&amp;")
    .replaceAll("\"", "&quot;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;");
}

function fillBranchSelect(selectEl, includeAll = true){
  if (!selectEl) return;
  let html = includeAll ? `<option value="">Semua Branch</option>` : "";
  BRANCHES.forEach(b => { html += `<option value="${b}">${b}</option>`; });
  selectEl.innerHTML = html;
}

function getGlobalBranch() {
  return localStorage.getItem("globalBranch") || "";
}

function setGlobalBranch(branch) {
  localStorage.setItem("globalBranch", branch);
  window.dispatchEvent(new CustomEvent("globalBranchChange", { detail: { branch } }));
}

function getGlobalMonth() {
  const val = localStorage.getItem("globalMonth");
  return val === null ? "" : val;
}

function getGlobalYear() {
  const val = localStorage.getItem("globalYear");
  return val === null ? String(new Date().getFullYear()) : val;
}

function getGlobalMonthNumeric() {
  const m = parseInt(getGlobalMonth(), 10);
  return m >= 1 && m <= 12 ? m : (new Date().getMonth() + 1);
}

function getGlobalYearNumeric() {
  const y = parseInt(getGlobalYear(), 10);
  return y >= 2000 ? y : new Date().getFullYear();
}

function getGlobalDate() {
  return localStorage.getItem("globalDate") || "2026-07-13";
}

function setGlobalPeriod(next = {}) {
  if (Object.prototype.hasOwnProperty.call(next, "month")) {
    localStorage.setItem("globalMonth", String(next.month ?? ""));
  }
  if (Object.prototype.hasOwnProperty.call(next, "year")) {
    localStorage.setItem("globalYear", String(next.year ?? ""));
  }
  if (Object.prototype.hasOwnProperty.call(next, "date")) {
    localStorage.setItem("globalDate", String(next.date || "2026-07-13"));
  }
  window.dispatchEvent(new CustomEvent("globalPeriodChange", {
    detail: {
      month: getGlobalMonth(),
      year: getGlobalYear(),
      date: getGlobalDate()
    }
  }));
}

function parseFlexibleDate(str) {
  if (!str) return null;
  const iso = /^(\d{4})-(\d{2})-(\d{2})/.exec(str);
  if (iso) {
    return { year: parseInt(iso[1], 10), month: parseInt(iso[2], 10), day: parseInt(iso[3], 10) };
  }
  const dmy = /^(\d{1,2})[-/](\w{3})[-/](\d{2,4})$/.exec(str);
  if (dmy) {
    const mon = MONTH_ABBR_MAP[dmy[2]];
    const yrRaw = parseInt(dmy[3], 10);
    const yr = yrRaw < 100 ? 2000 + yrRaw : yrRaw;
    if (mon) return { year: yr, month: mon, day: parseInt(dmy[1], 10) };
  }
  return null;
}

function matchesGlobalPeriod(dateStr) {
  const m = getGlobalMonth();
  const y = getGlobalYear();
  if (!m && !y) return true;
  const parsed = parseFlexibleDate(dateStr);
  if (!parsed) return false;
  if (m && parsed.month !== parseInt(m, 10)) return false;
  if (y && parsed.year !== parseInt(y, 10)) return false;
  return true;
}

function sortCompare(a, b, type) {
  if (type === "number") return (Number(a) || 0) - (Number(b) || 0);
  if (type === "date") return new Date(a).getTime() - new Date(b).getTime();
  return String(a ?? "").localeCompare(String(b ?? ""), "id", { sensitivity: "base" });
}

function getSortType(val) {
  if (val === null || val === undefined || val === "") return "string";
  if (typeof val === "number") return "number";
  if (typeof val === "string") {
    if (/^\d+$/.test(val)) return "number";
    if (/^\d{1,2}[-/]\w{3}[-/]\d{2,4}$/.test(val) || /^\d{4}-\d{2}-\d{2}/.test(val)) return "date";
    if (/^Rp\s?[\d.,]+/.test(val) || /^[\d.,]+$/.test(val.replace(/\./g, "").replace(/,/g, "."))) return "number";
  }
  return "string";
}

function renderSimpleTable(opts){
  const mount = document.getElementById(opts.mountId);
  if (!mount) return;

  let defaultSortKey = null;
  let defaultSortDir = "asc";
  if (opts.defaultSortCol !== undefined) {
    defaultSortKey = opts.defaultSortCol;
    defaultSortDir = opts.defaultSortDir || "desc";
  } else if (opts.columns && opts.columns.length) {
    const dateIdx = opts.columns.findIndex(c => c.key && /open_date|tanggal|date|tgl|created_at|timestamp/i.test(c.key));
    if (dateIdx !== -1) {
      defaultSortKey = dateIdx;
      defaultSortDir = "desc";
    }
  }

  let pageSize = opts.pageSize || 10;
  let state = { page: 1, keyword: "", sortKey: defaultSortKey, sortDir: defaultSortDir };

  const getCellValue = (row, col) => col.render ? col.render(row) : (row[col.key] ?? "");

  function getFiltered(){
    let rows = opts.data;
    if (opts.filterFn) rows = rows.filter(opts.filterFn);
    if (state.keyword){
      const kw = state.keyword.toLowerCase();
      rows = rows.filter(r => (opts.searchKeys || Object.keys(r)).some(k =>
        String(r[k] ?? "").toLowerCase().includes(kw)
      ));
    }
    if (state.sortKey !== null) {
      const col = opts.columns[state.sortKey];
      const dir = state.sortDir === "asc" ? 1 : -1;
      const type = col.sortType || (col.key ? getSortType(opts.data[0]?.[col.key]) : "string");
      rows = [...rows].sort((a, b) => {
        const va = getCellValue(a, col);
        const vb = getCellValue(b, col);
        return sortCompare(
          col.key ? (a[col.key] ?? "") : va,
          col.key ? (b[col.key] ?? "") : vb,
          type
        ) * dir;
      });
    }
    return rows;
  }

  function draw(){
    const rows = getFiltered();
    const totalPages = Math.max(1, Math.ceil(rows.length / pageSize));
    if (state.page > totalPages) state.page = totalPages;
    const start = (state.page - 1) * pageSize;
    const pageRows = rows.slice(start, start + pageSize);

    const noSortLabels = new Set(["aksi", "detail", "print", "action"]);
    const thead = "<tr>" + opts.columns.map((c, i) => {
      const sortable = !noSortLabels.has((c.label || "").toLowerCase());
      const active = state.sortKey === i;
      const arrow = active
        ? `<span class="sort-arrow ${state.sortDir}"></span>`
        : `<span class="sort-arrow"></span>`;
      const cls = `text-nowrap${active ? " sort-active" : ""}${sortable ? " sortable" : ""}`;
      return `<th class="${cls}" data-col="${i}" tabindex="${sortable ? "0" : "-1"}">${c.label}${sortable ? arrow : ""}</th>`;
    }).join("") + "</tr>";

    let tbody = "";
    if (pageRows.length === 0){
      tbody = `<tr><td colspan="${opts.columns.length}"><div class="table-empty">Tidak ada data yang sesuai.</div></td></tr>`;
    } else {
      pageRows.forEach(row => {
        tbody += "<tr>" + opts.columns.map(c => `<td>${c.render ? c.render(row) : (row[c.key] ?? "-")}</td>`).join("") + "</tr>";
      });
    }

    mount.innerHTML = `
      <div class="table-toolbar d-flex flex-wrap align-items-center justify-content-between gap-2 mb-2">
        <div class="search-box flex-grow-1">
          <input type="text" class="form-control form-control-sm" placeholder="Cari data..." aria-label="Cari data" id="${opts.mountId}-search" value="${escapeHtmlAttr(state.keyword)}">
        </div>
        <div class="d-flex align-items-center gap-2 ms-auto">
          <label class="form-label mb-0 small text-muted text-nowrap" for="${opts.mountId}-pagesize">Per hal:</label>
          <select class="form-select form-select-sm" id="${opts.mountId}-pagesize" style="width:auto;">
            <option value="10" ${pageSize===10?'selected':''}>10</option>
            <option value="20" ${pageSize===20?'selected':''}>20</option>
            <option value="50" ${pageSize===50?'selected':''}>50</option>
          </select>
          <div class="pagination-info small text-muted text-nowrap">${rows.length} data</div>
        </div>
      </div>
      <div class="table-responsive">
        <table class="table table-hover align-middle">
          <thead>${thead}</thead>
          <tbody>${tbody}</tbody>
        </table>
      </div>
      ${totalPages > 1 ? `
      <div class="d-flex flex-wrap justify-content-between align-items-center gap-2 mt-2">
        <div class="pagination-info">Halaman ${state.page} dari ${totalPages}</div>
        <nav aria-label="Navigasi halaman tabel">
          <ul class="pagination pagination-sm mb-0" id="${opts.mountId}-pagination"></ul>
        </nav>
      </div>` : ""}
    `;

    const pageSizeSelect = document.getElementById(opts.mountId + "-pagesize");
    if (pageSizeSelect) {
      pageSizeSelect.addEventListener("change", (e) => {
        pageSize = parseInt(e.target.value, 10) || 10;
        state.page = 1;
        draw();
      });
    }

    const pag = document.getElementById(opts.mountId + "-pagination");
    if (pag) {
      let pagHtml = `<li class="page-item ${state.page===1?'disabled':''}"><button type="button" class="page-link" data-page="${state.page-1}" aria-label="Halaman sebelumnya" ${state.page===1?'disabled':''}>&laquo;</button></li>`;
      for (let p = 1; p <= totalPages; p++){
        pagHtml += `<li class="page-item ${p===state.page?'active':''}"><button type="button" class="page-link" data-page="${p}" ${p===state.page?'aria-current="page"':''}>${p}</button></li>`;
      }
      pagHtml += `<li class="page-item ${state.page===totalPages?'disabled':''}"><button type="button" class="page-link" data-page="${state.page+1}" aria-label="Halaman berikutnya" ${state.page===totalPages?'disabled':''}>&raquo;</button></li>`;
      pag.innerHTML = pagHtml;
      pag.querySelectorAll("button.page-link").forEach(btn => {
        btn.addEventListener("click", () => {
          const p = parseInt(btn.dataset.page, 10);
          if (p >= 1 && p <= totalPages){ state.page = p; draw(); }
        });
      });
    }

    const searchInput = document.getElementById(opts.mountId + "-search");
    searchInput.addEventListener("input", (e) => {
      state.keyword = e.target.value;
      state.page = 1;
      draw();
      const refocused = document.getElementById(opts.mountId + "-search");
      if (refocused) {
        refocused.focus();
        const len = refocused.value.length;
        refocused.setSelectionRange(len, len);
      }
    });

    mount.querySelectorAll("th.sortable").forEach(th => {
      const handler = () => {
        const i = parseInt(th.dataset.col, 10);
        if (state.sortKey === i) {
          state.sortDir = state.sortDir === "asc" ? "desc" : "asc";
        } else {
          state.sortKey = i;
          state.sortDir = "asc";
        }
        state.page = 1;
        draw();
      };
      th.addEventListener("click", handler);
      th.addEventListener("keydown", e => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          handler();
        }
      });
    });
  }

  draw();
  return { redraw: draw, setFilter(fn){ opts.filterFn = fn; state.page = 1; draw(); } };
}

function renderBulletCharts(mountId, items, opts = {}){
  const mount = document.getElementById(mountId);
  if (!mount) return;
  const sizeClass = opts.large ? "bullet-chart-lg" : "";
  mount.innerHTML = items.map(it => {
    const pct = Math.min(140, Math.round((it.value / it.target) * 100));
    const fillPct = Math.min(100, pct);
    const cls = pct >= 100 ? "over" : (pct >= 70 ? "" : "under");
    const targetPct = Math.min(100, Math.round((it.target / Math.max(it.target, it.value)) * 100));
    return `
      <div class="bullet-chart ${sizeClass}">
        <div class="bullet-label">
          <span class="b-name">${it.label}</span>
          <span class="b-value">${it.value} / ${it.target} (${pct}%)</span>
        </div>
        <div class="bullet-track">
          <div class="bullet-fill ${cls}" style="width:${fillPct}%"></div>
          <div class="bullet-target" style="left:${targetPct}%"></div>
        </div>
      </div>`;
  }).join("");
}

function countBy(arr, key){
  const out = {};
  arr.forEach(r => { out[r[key]] = (out[r[key]] || 0) + 1; });
  return out;
}
