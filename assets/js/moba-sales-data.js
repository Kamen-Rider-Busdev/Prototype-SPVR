(function () {
  const BRANCHES_SPVR = [
    { id: 1, name: "Temas", code: "TMS", regional: "Batu Raya" },
    { id: 2, name: "Bumiaji", code: "BMJ", regional: "Batu Raya" },
    { id: 3, name: "Dau", code: "DAU", regional: "Malang Barat" }
  ];

  window.BRANCHES = window.BRANCHES || BRANCHES_SPVR.map((b) => b.name);

  const AES_SPVR = [
    { nip: "AE8001", name: "Yusuf Bahtiar", branchId: 1, branch: "Temas", status: "Aktif", schema: "AE Reguler", threshold: 12 },
    { nip: "AE8002", name: "Raka Pratama", branchId: 1, branch: "Temas", status: "Aktif", schema: "AE Reguler", threshold: 12 },
    { nip: "AE8003", name: "Dina Wijaya", branchId: 1, branch: "Temas", status: "Probation", schema: "AE Probation", threshold: 8 },
    { nip: "AE8004", name: "Bagus Santoso", branchId: 2, branch: "Bumiaji", status: "Aktif", schema: "AE Reguler", threshold: 12 },
    { nip: "AE8005", name: "Siti Rahmawati", branchId: 2, branch: "Bumiaji", status: "Aktif", schema: "AE Reguler", threshold: 12 },
    { nip: "AE8006", name: "Andi Kurniawan", branchId: 3, branch: "Dau", status: "Aktif", schema: "AE Reguler", threshold: 12 },
    { nip: "AE8007", name: "Putri Lestari", branchId: 3, branch: "Dau", status: "Probation", schema: "AE Probation", threshold: 8 }
  ];

  const MONTHS = ["2026-07", "2026-08", "2026-09", "2026-10", "2026-11", "2026-12"];

  // 1. Ringkasan Customer (Aktif, Isolir, Terminate, Fasum per bulan & cabang)
  const CUSTOMER_MONTHLY = [
    { month: "2026-07", branch: "Temas",   aktif: 412, isolir: 18, terminate: 6,  fasum: 11 },
    { month: "2026-07", branch: "Bumiaji", aktif: 338, isolir: 14, terminate: 5,  fasum: 8 },
    { month: "2026-07", branch: "Dau",     aktif: 294, isolir: 12, terminate: 4,  fasum: 7 },
    { month: "2026-08", branch: "Temas",   aktif: 428, isolir: 20, terminate: 7,  fasum: 11 },
    { month: "2026-08", branch: "Bumiaji", aktif: 351, isolir: 15, terminate: 6,  fasum: 9 },
    { month: "2026-08", branch: "Dau",     aktif: 309, isolir: 13, terminate: 5,  fasum: 7 },
    { month: "2026-09", branch: "Temas",   aktif: 446, isolir: 19, terminate: 8,  fasum: 12 },
    { month: "2026-09", branch: "Bumiaji", aktif: 365, isolir: 16, terminate: 6,  fasum: 9 },
    { month: "2026-09", branch: "Dau",     aktif: 322, isolir: 14, terminate: 5,  fasum: 8 },
    { month: "2026-10", branch: "Temas",   aktif: 462, isolir: 22, terminate: 9,  fasum: 12 },
    { month: "2026-10", branch: "Bumiaji", aktif: 379, isolir: 17, terminate: 7,  fasum: 10 },
    { month: "2026-10", branch: "Dau",     aktif: 336, isolir: 15, terminate: 6,  fasum: 8 },
    { month: "2026-11", branch: "Temas",   aktif: 481, isolir: 21, terminate: 8,  fasum: 13 },
    { month: "2026-11", branch: "Bumiaji", aktif: 394, isolir: 18, terminate: 7,  fasum: 10 },
    { month: "2026-11", branch: "Dau",     aktif: 351, isolir: 14, terminate: 6,  fasum: 9 },
    { month: "2026-12", branch: "Temas",   aktif: 502, isolir: 19, terminate: 7,  fasum: 14 },
    { month: "2026-12", branch: "Bumiaji", aktif: 410, isolir: 16, terminate: 6,  fasum: 11 },
    { month: "2026-12", branch: "Dau",     aktif: 368, isolir: 13, terminate: 5,  fasum: 9 }
  ];

  // 2. Kohort x Urutan Pembayaran (P1..P4) per bulan kohort & cabang (struktur & patokan 100% MOBA: 3%, 6%, 9%)
  // status: 'final' | 'menunggu' | 'ditagih' | 'belum_waktunya'
  const COHORT_THRESHOLDS = { p2: 3.0, p3: 6.0, p4: 9.0 };
  const COHORT_BRANCH_ROWS = [
    // 2026-07 (Final semua P2, P3, P4)
    { cohort: "2026-07", label: "Jul 2026", branch: "Temas",   acq: 38, aktif: 32, term: 3,
      p2: { status: "final", aktif: 35, belum: 0, isol: 2, term: 1 },
      p3: { status: "final", aktif: 33, belum: 0, isol: 3, term: 2 },
      p4: { status: "final", aktif: 32, belum: 0, isol: 3, term: 3 } },
    { cohort: "2026-07", label: "Jul 2026", branch: "Bumiaji", acq: 30, aktif: 25, term: 2,
      p2: { status: "final", aktif: 28, belum: 0, isol: 1, term: 1 },
      p3: { status: "final", aktif: 26, belum: 0, isol: 2, term: 2 },
      p4: { status: "final", aktif: 25, belum: 0, isol: 3, term: 2 } },
    { cohort: "2026-07", label: "Jul 2026", branch: "Dau",     acq: 26, aktif: 22, term: 2,
      p2: { status: "final", aktif: 24, belum: 0, isol: 1, term: 1 },
      p3: { status: "final", aktif: 23, belum: 0, isol: 2, term: 1 },
      p4: { status: "final", aktif: 22, belum: 0, isol: 2, term: 2 } },
    // 2026-08 (P2 & P3 final, P4 menunggu)
    { cohort: "2026-08", label: "Agu 2026", branch: "Temas",   acq: 42, aktif: 36, term: 3,
      p2: { status: "final",    aktif: 39, belum: 0, isol: 2, term: 1 },
      p3: { status: "final",    aktif: 37, belum: 0, isol: 3, term: 2 },
      p4: { status: "menunggu", aktif: 35, belum: 1, isol: 3, term: 3 } },
    { cohort: "2026-08", label: "Agu 2026", branch: "Bumiaji", acq: 34, aktif: 29, term: 2,
      p2: { status: "final",    aktif: 31, belum: 0, isol: 2, term: 1 },
      p3: { status: "final",    aktif: 30, belum: 0, isol: 2, term: 2 },
      p4: { status: "menunggu", aktif: 28, belum: 1, isol: 2, term: 3 } },
    { cohort: "2026-08", label: "Agu 2026", branch: "Dau",     acq: 28, aktif: 24, term: 2,
      p2: { status: "final",    aktif: 26, belum: 0, isol: 1, term: 1 },
      p3: { status: "final",    aktif: 25, belum: 0, isol: 2, term: 1 },
      p4: { status: "menunggu", aktif: 23, belum: 1, isol: 2, term: 2 } },
    // 2026-09 (P2 final, P3 menunggu, P4 ditagih)
    { cohort: "2026-09", label: "Sep 2026", branch: "Temas",   acq: 45, aktif: 40, term: 2,
      p2: { status: "final",    aktif: 42, belum: 0, isol: 2, term: 1 },
      p3: { status: "menunggu", aktif: 39, belum: 2, isol: 2, term: 2 },
      p4: { status: "ditagih",  aktif: 26, belum: 15, isol: 2, term: 2 } },
    { cohort: "2026-09", label: "Sep 2026", branch: "Bumiaji", acq: 36, aktif: 31, term: 2,
      p2: { status: "final",    aktif: 33, belum: 0, isol: 2, term: 1 },
      p3: { status: "menunggu", aktif: 31, belum: 1, isol: 2, term: 2 },
      p4: { status: "ditagih",  aktif: 21, belum: 11, isol: 2, term: 2 } },
    { cohort: "2026-09", label: "Sep 2026", branch: "Dau",     acq: 31, aktif: 27, term: 1,
      p2: { status: "final",    aktif: 29, belum: 0, isol: 1, term: 1 },
      p3: { status: "menunggu", aktif: 27, belum: 1, isol: 2, term: 1 },
      p4: { status: "ditagih",  aktif: 18, belum: 10, isol: 2, term: 1 } },
    // 2026-10 (P2 menunggu, P3 ditagih, P4 belum_waktunya)
    { cohort: "2026-10", label: "Okt 2026", branch: "Temas",   acq: 48, aktif: 44, term: 1,
      p2: { status: "menunggu",       aktif: 43, belum: 2, isol: 2, term: 1 },
      p3: { status: "ditagih",        aktif: 28, belum: 17, isol: 2, term: 1 },
      p4: { status: "belum_waktunya", aktif: 0,  belum: 47, isol: 0, term: 1 } },
    { cohort: "2026-10", label: "Okt 2026", branch: "Bumiaji", acq: 39, aktif: 35, term: 1,
      p2: { status: "menunggu",       aktif: 35, belum: 1, isol: 2, term: 1 },
      p3: { status: "ditagih",        aktif: 22, belum: 14, isol: 2, term: 1 },
      p4: { status: "belum_waktunya", aktif: 0,  belum: 38, isol: 0, term: 1 } },
    { cohort: "2026-10", label: "Okt 2026", branch: "Dau",     acq: 33, aktif: 30, term: 1,
      p2: { status: "menunggu",       aktif: 30, belum: 1, isol: 1, term: 1 },
      p3: { status: "ditagih",        aktif: 19, belum: 12, isol: 1, term: 1 },
      p4: { status: "belum_waktunya", aktif: 0,  belum: 32, isol: 0, term: 1 } },
    // 2026-11 (P2 ditagih, P3 & P4 belum_waktunya)
    { cohort: "2026-11", label: "Nov 2026", branch: "Temas",   acq: 51, aktif: 49, term: 0,
      p2: { status: "ditagih",        aktif: 34, belum: 16, isol: 1, term: 0 },
      p3: { status: "belum_waktunya", aktif: 0,  belum: 51, isol: 0, term: 0 },
      p4: { status: "belum_waktunya", aktif: 0,  belum: 51, isol: 0, term: 0 } },
    { cohort: "2026-11", label: "Nov 2026", branch: "Bumiaji", acq: 41, aktif: 39, term: 0,
      p2: { status: "ditagih",        aktif: 27, belum: 13, isol: 1, term: 0 },
      p3: { status: "belum_waktunya", aktif: 0,  belum: 41, isol: 0, term: 0 },
      p4: { status: "belum_waktunya", aktif: 0,  belum: 41, isol: 0, term: 0 } },
    { cohort: "2026-11", label: "Nov 2026", branch: "Dau",     acq: 35, aktif: 34, term: 0,
      p2: { status: "ditagih",        aktif: 23, belum: 12, isol: 0, term: 0 },
      p3: { status: "belum_waktunya", aktif: 0,  belum: 35, isol: 0, term: 0 },
      p4: { status: "belum_waktunya", aktif: 0,  belum: 35, isol: 0, term: 0 } },
    // 2026-12 (Semua belum_waktunya)
    { cohort: "2026-12", label: "Des 2026", branch: "Temas",   acq: 29, aktif: 29, term: 0,
      p2: { status: "belum_waktunya", aktif: 0, belum: 29, isol: 0, term: 0 },
      p3: { status: "belum_waktunya", aktif: 0, belum: 29, isol: 0, term: 0 },
      p4: { status: "belum_waktunya", aktif: 0, belum: 29, isol: 0, term: 0 } },
    { cohort: "2026-12", label: "Des 2026", branch: "Bumiaji", acq: 24, aktif: 24, term: 0,
      p2: { status: "belum_waktunya", aktif: 0, belum: 24, isol: 0, term: 0 },
      p3: { status: "belum_waktunya", aktif: 0, belum: 24, isol: 0, term: 0 },
      p4: { status: "belum_waktunya", aktif: 0, belum: 24, isol: 0, term: 0 } },
    { cohort: "2026-12", label: "Des 2026", branch: "Dau",     acq: 20, aktif: 20, term: 0,
      p2: { status: "belum_waktunya", aktif: 0, belum: 20, isol: 0, term: 0 },
      p3: { status: "belum_waktunya", aktif: 0, belum: 20, isol: 0, term: 0 },
      p4: { status: "belum_waktunya", aktif: 0, belum: 20, isol: 0, term: 0 } }
  ];

  // AE Cohort Summary & Per-AE Monthly Cohort Detail (untuk Monitoring AE ala AECohortView MOBA)
  const COHORT_AE_ROWS = [
    { nip: "AE8001", name: "Yusuf Bahtiar",  branch: "Temas",   status: "Aktif",     acq: 72, aktif: 64, isol: 4, term: 4, p2Aktif: 68, p3Aktif: 65, p4Aktif: 42, p4Acq: 46, p4Term: 3 },
    { nip: "AE8002", name: "Raka Pratama",   branch: "Temas",   status: "Aktif",     acq: 68, aktif: 61, isol: 4, term: 3, p2Aktif: 64, p3Aktif: 62, p4Aktif: 39, p4Acq: 43, p4Term: 2 },
    { nip: "AE8003", name: "Dina Wijaya",    branch: "Temas",   status: "Probation", acq: 44, aktif: 38, isol: 3, term: 3, p2Aktif: 40, p3Aktif: 38, p4Aktif: 24, p4Acq: 28, p4Term: 3 },
    { nip: "AE8004", name: "Bagus Santoso",  branch: "Bumiaji", status: "Aktif",     acq: 62, aktif: 56, isol: 3, term: 3, p2Aktif: 59, p3Aktif: 57, p4Aktif: 35, p4Acq: 38, p4Term: 2 },
    { nip: "AE8005", name: "Siti Rahmawati", branch: "Bumiaji", status: "Aktif",     acq: 52, aktif: 46, isol: 4, term: 2, p2Aktif: 49, p3Aktif: 46, p4Aktif: 29, p4Acq: 33, p4Term: 2 },
    { nip: "AE8006", name: "Andi Kurniawan", branch: "Dau",     status: "Aktif",     acq: 58, aktif: 52, isol: 3, term: 3, p2Aktif: 55, p3Aktif: 53, p4Aktif: 33, p4Acq: 36, p4Term: 2 },
    { nip: "AE8007", name: "Putri Lestari",  branch: "Dau",     status: "Probation", acq: 39, aktif: 34, isol: 3, term: 2, p2Aktif: 36, p3Aktif: 34, p4Aktif: 21, p4Acq: 24, p4Term: 2 }
  ];

  // Generate consistent monthly cohort rows per AE proportional to branch cohorts
  // Normalized per branch & cohort month so sum(AE) === branch row 100%
  const COHORT_AE_DETAILS = [];
  const distributeInt = (total, weights) => {
    const raw = weights.map((w) => total * w);
    const floored = raw.map((v) => Math.floor(v));
    let rem = total - floored.reduce((s, v) => s + v, 0);
    const order = raw
      .map((v, i) => ({ i, frac: v - floored[i] }))
      .sort((a, b) => b.frac - a.frac);
    for (let k = 0; k < rem; k += 1) {
      floored[order[k % order.length].i] += 1;
    }
    return floored;
  };

  BRANCHES_SPVR.forEach((b) => {
    const branchAes = COHORT_AE_ROWS.filter((x) => x.branch === b.name);
    const totAeAcq = branchAes.reduce((s, x) => s + x.acq, 0) || 1;
    const weights = branchAes.map((x) => x.acq / totAeAcq);
    const branchRows = COHORT_BRANCH_ROWS.filter((r) => r.branch === b.name);

    branchRows.forEach((br) => {
      const acqParts = distributeInt(br.acq, weights);
      const aktifParts = distributeInt(br.aktif, weights);
      const termParts = distributeInt(br.term, weights);

      const distSlot = (slot) => {
        const t = distributeInt(slot.term, weights);
        const i = distributeInt(slot.isol, weights);
        const bl = distributeInt(slot.belum, weights);
        const a = distributeInt(slot.aktif, weights);
        return branchAes.map((_, idx) => ({
          status: slot.status,
          aktif: a[idx],
          belum: bl[idx],
          isol: i[idx],
          term: t[idx],
        }));
      };

      const p2Parts = distSlot(br.p2);
      const p3Parts = distSlot(br.p3);
      const p4Parts = distSlot(br.p4);

      branchAes.forEach((ae, idx) => {
        COHORT_AE_DETAILS.push({
          nip: ae.nip,
          name: ae.name,
          branch: ae.branch,
          cohort: br.cohort,
          label: br.label,
          acq: acqParts[idx],
          aktif: aktifParts[idx],
          term: termParts[idx],
          p2: p2Parts[idx],
          p3: p3Parts[idx],
          p4: p4Parts[idx],
        });
      });
    });
  });

  // 3. Sales Pipeline (MOBA SalesPipelineView)
  const SALES_PIPELINE_AE = [
    // 2026-12
    { month: "2026-12", branch: "Temas",   nip: "AE8001", name: "Yusuf Bahtiar",  status: "Aktif",     schema: "AE Reguler",   threshold: 12, cp: 46, hp: 22, praWo: 6, canvassing: 11, cashback: 2, closing: 13 },
    { month: "2026-12", branch: "Temas",   nip: "AE8002", name: "Raka Pratama",   status: "Aktif",     schema: "AE Reguler",   threshold: 12, cp: 41, hp: 19, praWo: 5, canvassing: 9,  cashback: 1, closing: 10 },
    { month: "2026-12", branch: "Temas",   nip: "AE8003", name: "Dina Wijaya",    status: "Probation", schema: "AE Probation", threshold: 8,  cp: 32, hp: 14, praWo: 4, canvassing: 6,  cashback: 0, closing: 6 },
    { month: "2026-12", branch: "Bumiaji", nip: "AE8004", name: "Bagus Santoso",  status: "Aktif",     schema: "AE Reguler",   threshold: 12, cp: 43, hp: 21, praWo: 5, canvassing: 12, cashback: 2, closing: 14 },
    { month: "2026-12", branch: "Bumiaji", nip: "AE8005", name: "Siti Rahmawati", status: "Aktif",     schema: "AE Reguler",   threshold: 12, cp: 36, hp: 17, praWo: 4, canvassing: 9,  cashback: 1, closing: 10 },
    { month: "2026-12", branch: "Dau",     nip: "AE8006", name: "Andi Kurniawan", status: "Aktif",     schema: "AE Reguler",   threshold: 12, cp: 39, hp: 18, praWo: 5, canvassing: 10, cashback: 2, closing: 12 },
    { month: "2026-12", branch: "Dau",     nip: "AE8007", name: "Putri Lestari",  status: "Probation", schema: "AE Probation", threshold: 8,  cp: 28, hp: 12, praWo: 3, canvassing: 7,  cashback: 1, closing: 8 },
    // 2026-11
    { month: "2026-11", branch: "Temas",   nip: "AE8001", name: "Yusuf Bahtiar",  status: "Aktif",     schema: "AE Reguler",   threshold: 12, cp: 52, hp: 25, praWo: 4, canvassing: 14, cashback: 3, closing: 17 },
    { month: "2026-11", branch: "Temas",   nip: "AE8002", name: "Raka Pratama",   status: "Aktif",     schema: "AE Reguler",   threshold: 12, cp: 44, hp: 21, praWo: 3, canvassing: 12, cashback: 2, closing: 14 },
    { month: "2026-11", branch: "Temas",   nip: "AE8003", name: "Dina Wijaya",    status: "Probation", schema: "AE Probation", threshold: 8,  cp: 35, hp: 15, praWo: 2, canvassing: 8,  cashback: 1, closing: 9 },
    { month: "2026-11", branch: "Bumiaji", nip: "AE8004", name: "Bagus Santoso",  status: "Aktif",     schema: "AE Reguler",   threshold: 12, cp: 47, hp: 23, praWo: 4, canvassing: 13, cashback: 2, closing: 15 },
    { month: "2026-11", branch: "Bumiaji", nip: "AE8005", name: "Siti Rahmawati", status: "Aktif",     schema: "AE Reguler",   threshold: 12, cp: 38, hp: 18, praWo: 3, canvassing: 10, cashback: 1, closing: 11 },
    { month: "2026-11", branch: "Dau",     nip: "AE8006", name: "Andi Kurniawan", status: "Aktif",     schema: "AE Reguler",   threshold: 12, cp: 40, hp: 19, praWo: 3, canvassing: 11, cashback: 2, closing: 13 },
    { month: "2026-11", branch: "Dau",     nip: "AE8007", name: "Putri Lestari",  status: "Probation", schema: "AE Probation", threshold: 8,  cp: 30, hp: 13, praWo: 2, canvassing: 7,  cashback: 1, closing: 8 }
  ];

  // 4. CP Performance (MOBA CPPerformanceView 3-Level Drill-Down: 6 periode mingguan per bulan)
  // periodeKe: 1 (15-21 prev), 2 (22-28 prev), 3 (29 prev-7 cur), 4 (8-14 cur), 5 (15-21 cur), 6 (22-28 cur)
  const CP_PERFORMANCE = [
    // 2026-12 — Periode 1 (15 Nov - 21 Nov 26: Close)
    { month: "2026-12", periodeKe: 1, branchId: 1, branch: "Temas",   nip: "AE8001", name: "Yusuf Bahtiar",  pending: 0, lostSys: 2, lost: 3, closing: 5, total: 10 },
    { month: "2026-12", periodeKe: 1, branchId: 1, branch: "Temas",   nip: "AE8002", name: "Raka Pratama",   pending: 0, lostSys: 1, lost: 2, closing: 4, total: 7 },
    { month: "2026-12", periodeKe: 1, branchId: 2, branch: "Bumiaji", nip: "AE8004", name: "Bagus Santoso",  pending: 0, lostSys: 1, lost: 2, closing: 5, total: 8 },
    { month: "2026-12", periodeKe: 1, branchId: 3, branch: "Dau",     nip: "AE8006", name: "Andi Kurniawan", pending: 0, lostSys: 1, lost: 2, closing: 4, total: 7 },

    // 2026-12 — Periode 2 (22 Nov - 28 Nov 26: Close Input, Lost By System Progress)
    { month: "2026-12", periodeKe: 2, branchId: 1, branch: "Temas",   nip: "AE8001", name: "Yusuf Bahtiar",  pending: 1, lostSys: 3, lost: 2, closing: 6, total: 12 },
    { month: "2026-12", periodeKe: 2, branchId: 1, branch: "Temas",   nip: "AE8002", name: "Raka Pratama",   pending: 1, lostSys: 2, lost: 2, closing: 5, total: 10 },
    { month: "2026-12", periodeKe: 2, branchId: 1, branch: "Temas",   nip: "AE8003", name: "Dina Wijaya",    pending: 1, lostSys: 1, lost: 2, closing: 3, total: 7 },
    { month: "2026-12", periodeKe: 2, branchId: 2, branch: "Bumiaji", nip: "AE8004", name: "Bagus Santoso",  pending: 1, lostSys: 2, lost: 2, closing: 6, total: 11 },
    { month: "2026-12", periodeKe: 2, branchId: 2, branch: "Bumiaji", nip: "AE8005", name: "Siti Rahmawati", pending: 1, lostSys: 2, lost: 1, closing: 4, total: 8 },
    { month: "2026-12", periodeKe: 2, branchId: 3, branch: "Dau",     nip: "AE8006", name: "Andi Kurniawan", pending: 1, lostSys: 2, lost: 2, closing: 5, total: 10 },

    // 2026-12 — Periode 3 (29 Nov - 7 Dec 26: Close Input, Only Progress)
    { month: "2026-12", periodeKe: 3, branchId: 1, branch: "Temas",   nip: "AE8001", name: "Yusuf Bahtiar",  pending: 3, lostSys: 1, lost: 2, closing: 6, total: 12 },
    { month: "2026-12", periodeKe: 3, branchId: 1, branch: "Temas",   nip: "AE8002", name: "Raka Pratama",   pending: 2, lostSys: 1, lost: 2, closing: 5, total: 10 },
    { month: "2026-12", periodeKe: 3, branchId: 1, branch: "Temas",   nip: "AE8003", name: "Dina Wijaya",    pending: 2, lostSys: 1, lost: 1, closing: 3, total: 7 },
    { month: "2026-12", periodeKe: 3, branchId: 2, branch: "Bumiaji", nip: "AE8004", name: "Bagus Santoso",  pending: 2, lostSys: 1, lost: 2, closing: 6, total: 11 },
    { month: "2026-12", periodeKe: 3, branchId: 2, branch: "Bumiaji", nip: "AE8005", name: "Siti Rahmawati", pending: 2, lostSys: 1, lost: 1, closing: 4, total: 8 },
    { month: "2026-12", periodeKe: 3, branchId: 3, branch: "Dau",     nip: "AE8006", name: "Andi Kurniawan", pending: 2, lostSys: 1, lost: 1, closing: 5, total: 9 },
    { month: "2026-12", periodeKe: 3, branchId: 3, branch: "Dau",     nip: "AE8007", name: "Putri Lestari",  pending: 1, lostSys: 1, lost: 1, closing: 3, total: 6 },

    // 2026-12 — Periode 4 (8 Dec - 14 Dec 26: Input & Progress - periode berjalan)
    { month: "2026-12", periodeKe: 4, branchId: 1, branch: "Temas",   nip: "AE8001", name: "Yusuf Bahtiar",  pending: 2, lostSys: 0, lost: 1, closing: 2, total: 5 },
    { month: "2026-12", periodeKe: 4, branchId: 1, branch: "Temas",   nip: "AE8002", name: "Raka Pratama",   pending: 1, lostSys: 1, lost: 0, closing: 1, total: 3 },
    { month: "2026-12", periodeKe: 4, branchId: 2, branch: "Bumiaji", nip: "AE8004", name: "Bagus Santoso",  pending: 2, lostSys: 0, lost: 0, closing: 1, total: 3 },
    { month: "2026-12", periodeKe: 4, branchId: 2, branch: "Bumiaji", nip: "AE8005", name: "Siti Rahmawati", pending: 1, lostSys: 0, lost: 1, closing: 0, total: 2 },
    { month: "2026-12", periodeKe: 4, branchId: 3, branch: "Dau",     nip: "AE8006", name: "Andi Kurniawan", pending: 1, lostSys: 0, lost: 0, closing: 1, total: 2 },

    // 2026-11
    { month: "2026-11", periodeKe: 1, branchId: 1, branch: "Temas",   nip: "AE8001", name: "Yusuf Bahtiar",  pending: 0, lostSys: 2, lost: 3, closing: 7, total: 12 },
    { month: "2026-11", periodeKe: 2, branchId: 1, branch: "Temas",   nip: "AE8002", name: "Raka Pratama",   pending: 0, lostSys: 2, lost: 2, closing: 6, total: 10 },
    { month: "2026-11", periodeKe: 3, branchId: 2, branch: "Bumiaji", nip: "AE8004", name: "Bagus Santoso",  pending: 0, lostSys: 2, lost: 3, closing: 7, total: 12 },
    { month: "2026-11", periodeKe: 4, branchId: 3, branch: "Dau",     nip: "AE8006", name: "Andi Kurniawan", pending: 0, lostSys: 2, lost: 2, closing: 6, total: 10 }
  ];

  // 5. Pengawasan Canvasing (MOBA CanvasingAEPage: Summary & Data Canvasing)
  const CANVASING_DATA = {
    updatedAt: "2026-12-09T08:00:00Z",
    branches: [
      { id: 1, branch: "Temas",   code: "TMS", regional: "Batu Raya",    salesAktif: 3, salesOff: 0, totalCoverage: 4, totalSesi: 68, totalKm: 148.4 },
      { id: 2, branch: "Bumiaji", code: "BMJ", regional: "Batu Raya",    salesAktif: 2, salesOff: 0, totalCoverage: 3, totalSesi: 48, totalKm: 109.6 },
      { id: 3, branch: "Dau",     code: "DAU", regional: "Malang Barat", salesAktif: 2, salesOff: 0, totalCoverage: 3, totalSesi: 44, totalKm: 98.2 }
    ],
    branchClusters: [
      { id: 1, branch: "Temas",   code: "TMS", walkH: 76.5, stillH: 26.0, vehicleH: 21.5, totalSensorH: 124.0, walkPct: 61.7, stillPct: 21.0, vehiclePct: 17.3, category: "High Door-to-Door" },
      { id: 2, branch: "Bumiaji", code: "BMJ", walkH: 54.0, stillH: 23.0, vehicleH: 21.0, totalSensorH: 98.0,  walkPct: 55.1, stillPct: 23.5, vehiclePct: 21.4, category: "Balanced Hybrid" },
      { id: 3, branch: "Dau",     code: "DAU", walkH: 43.0, stillH: 25.5, vehicleH: 23.5, totalSensorH: 92.0,  walkPct: 46.7, stillPct: 27.7, vehiclePct: 25.5, category: "Balanced Hybrid" }
    ],
    aeClusters: [
      { nip: "AE8001", name: "Yusuf Bahtiar",  branchId: 1, branch: "Temas",   status: "Aktif",     totalSesi: 28, walkH: 34.5, stillH: 9.0,  vehicleH: 7.5,  totalSensorH: 51.0, walkPct: 67.6, avgDailyH: 2.85 },
      { nip: "AE8002", name: "Raka Pratama",   branchId: 1, branch: "Temas",   status: "Aktif",     totalSesi: 23, walkH: 25.0, stillH: 9.0,  vehicleH: 7.5,  totalSensorH: 41.5, walkPct: 60.2, avgDailyH: 2.59 },
      { nip: "AE8003", name: "Dina Wijaya",    branchId: 1, branch: "Temas",   status: "Probation", totalSesi: 17, walkH: 17.0, stillH: 8.0,  vehicleH: 6.5,  totalSensorH: 31.5, walkPct: 54.0, avgDailyH: 2.25 },
      { nip: "AE8004", name: "Bagus Santoso",  branchId: 2, branch: "Bumiaji", status: "Aktif",     totalSesi: 26, walkH: 31.0, stillH: 11.5, vehicleH: 10.0, totalSensorH: 52.5, walkPct: 59.0, avgDailyH: 2.76 },
      { nip: "AE8005", name: "Siti Rahmawati", branchId: 2, branch: "Bumiaji", status: "Aktif",     totalSesi: 22, walkH: 23.0, stillH: 11.5, vehicleH: 11.0, totalSensorH: 45.5, walkPct: 50.5, avgDailyH: 2.53 },
      { nip: "AE8006", name: "Andi Kurniawan", branchId: 3, branch: "Dau",     status: "Aktif",     totalSesi: 25, walkH: 26.5, stillH: 12.5, vehicleH: 11.0, totalSensorH: 50.0, walkPct: 53.0, avgDailyH: 2.63 },
      { nip: "AE8007", name: "Putri Lestari",  branchId: 3, branch: "Dau",     status: "Probation", totalSesi: 19, walkH: 16.5, stillH: 13.0, vehicleH: 12.5, totalSensorH: 42.0, walkPct: 39.3, avgDailyH: 2.47 }
    ],
    contrastBenchmark: [
      { nip: "AE8001", name: "Yusuf Bahtiar",  branch: "Temas",   status: "Aktif",     totalSesi: 28, grossWorkH: 58.0, walkH: 34.5, totalSensorH: 51.0, totalKm: 64.2, gapH: 7.0,  gapMul: 1.14, category: "Optimal",        gapStatus: "Normal" },
      { nip: "AE8002", name: "Raka Pratama",   branch: "Temas",   status: "Aktif",     totalSesi: 23, grossWorkH: 48.0, walkH: 25.0, totalSensorH: 41.5, totalKm: 49.5, gapH: 6.5,  gapMul: 1.16, category: "Optimal",        gapStatus: "Normal" },
      { nip: "AE8003", name: "Dina Wijaya",    branch: "Temas",   status: "Probation", totalSesi: 17, grossWorkH: 39.0, walkH: 17.0, totalSensorH: 31.5, totalKm: 34.7, gapH: 7.5,  gapMul: 1.24, category: "Cukup",          gapStatus: "Wajar" },
      { nip: "AE8004", name: "Bagus Santoso",  branch: "Bumiaji", status: "Aktif",     totalSesi: 26, grossWorkH: 60.0, walkH: 31.0, totalSensorH: 52.5, totalKm: 61.3, gapH: 7.5,  gapMul: 1.14, category: "Optimal",        gapStatus: "Normal" },
      { nip: "AE8005", name: "Siti Rahmawati", branch: "Bumiaji", status: "Aktif",     totalSesi: 22, grossWorkH: 54.0, walkH: 23.0, totalSensorH: 45.5, totalKm: 48.3, gapH: 8.5,  gapMul: 1.19, category: "Cukup",          gapStatus: "Normal" },
      { nip: "AE8006", name: "Andi Kurniawan", branch: "Dau",     status: "Aktif",     totalSesi: 25, grossWorkH: 58.5, walkH: 26.5, totalSensorH: 50.0, totalKm: 55.1, gapH: 8.5,  gapMul: 1.17, category: "Optimal",        gapStatus: "Normal" },
      { nip: "AE8007", name: "Putri Lestari",  branch: "Dau",     status: "Probation", totalSesi: 19, grossWorkH: 53.0, walkH: 16.5, totalSensorH: 42.0, totalKm: 43.1, gapH: 11.0, gapMul: 1.26, category: "Perlu Evaluasi", gapStatus: "Perhatian" }
    ],
    dayDistribution: [
      { day: "Senin",  branch: "Temas",   sessions: 12, durationH: 23.5, walkH: 14.0, km: 27.5 },
      { day: "Selasa", branch: "Temas",   sessions: 14, durationH: 27.0, walkH: 16.5, km: 31.0 },
      { day: "Rabu",   branch: "Temas",   sessions: 11, durationH: 21.0, walkH: 12.5, km: 24.8 },
      { day: "Kamis",  branch: "Temas",   sessions: 13, durationH: 25.0, walkH: 15.0, km: 29.2 },
      { day: "Jumat",  branch: "Temas",   sessions: 10, durationH: 19.5, walkH: 11.5, km: 21.4 },
      { day: "Sabtu",  branch: "Temas",   sessions: 8,  durationH: 15.0, walkH: 7.0,  km: 14.5 },
      { day: "Senin",  branch: "Bumiaji", sessions: 9,  durationH: 18.0, walkH: 10.0, km: 20.1 },
      { day: "Selasa", branch: "Bumiaji", sessions: 10, durationH: 20.5, walkH: 11.5, km: 22.8 },
      { day: "Rabu",   branch: "Bumiaji", sessions: 8,  durationH: 16.0, walkH: 9.0,  km: 18.4 },
      { day: "Kamis",  branch: "Bumiaji", sessions: 9,  durationH: 18.5, walkH: 10.5, km: 20.9 },
      { day: "Jumat",  branch: "Bumiaji", sessions: 7,  durationH: 14.0, walkH: 8.0,  km: 16.0 },
      { day: "Sabtu",  branch: "Bumiaji", sessions: 5,  durationH: 11.0, walkH: 5.0,  km: 11.4 },
      { day: "Senin",  branch: "Dau",     sessions: 8,  durationH: 16.5, walkH: 8.0,  km: 18.0 },
      { day: "Selasa", branch: "Dau",     sessions: 9,  durationH: 18.0, walkH: 9.0,  km: 19.6 },
      { day: "Rabu",   branch: "Dau",     sessions: 7,  durationH: 14.5, walkH: 7.0,  km: 16.2 },
      { day: "Kamis",  branch: "Dau",     sessions: 8,  durationH: 17.0, walkH: 8.5,  km: 18.5 },
      { day: "Jumat",  branch: "Dau",     sessions: 7,  durationH: 14.5, walkH: 6.5,  km: 15.4 },
      { day: "Sabtu",  branch: "Dau",     sessions: 5,  durationH: 11.5, walkH: 4.0,  km: 10.5 }
    ],
    hourDistribution: [
      { hour: 8,  sessions: 18, durationH: 31.0, walkH: 18.5 },
      { hour: 9,  sessions: 32, durationH: 56.0, walkH: 34.0 },
      { hour: 10, sessions: 36, durationH: 63.0, walkH: 38.5 },
      { hour: 11, sessions: 27, durationH: 46.5, walkH: 27.0 },
      { hour: 13, sessions: 21, durationH: 36.0, walkH: 21.5 },
      { hour: 14, sessions: 24, durationH: 41.0, walkH: 24.0 },
      { hour: 15, sessions: 17, durationH: 29.0, walkH: 16.5 },
      { hour: 16, sessions: 11, durationH: 19.5, walkH: 10.5 }
    ],
    coverageAreas: [
      { id: 1, branch: "Temas",   areaName: "Temas Krajan",     areaCode: "TMS-01", openDate: "2026-06-10", pic: "Yusuf Bahtiar",  assigned: true,  sessions: 28, aeCount: 1, aeNames: "Yusuf Bahtiar" },
      { id: 2, branch: "Temas",   areaName: "Sisir Utara",      areaCode: "TMS-02", openDate: "2026-07-15", pic: "Raka Pratama",   assigned: true,  sessions: 23, aeCount: 1, aeNames: "Raka Pratama" },
      { id: 3, branch: "Temas",   areaName: "Ngaglik Selatan",  areaCode: "TMS-03", openDate: "2026-09-05", pic: "Dina Wijaya",    assigned: true,  sessions: 17, aeCount: 1, aeNames: "Dina Wijaya" },
      { id: 4, branch: "Temas",   areaName: "Oro-Oro Ombo",     areaCode: "TMS-04", openDate: "2026-11-18", pic: null,             assigned: false, sessions: 0,  aeCount: 0, aeNames: "" },
      { id: 5, branch: "Bumiaji", areaName: "Punten Tengah",    areaCode: "BMJ-01", openDate: "2026-07-01", pic: "Bagus Santoso",  assigned: true,  sessions: 26, aeCount: 1, aeNames: "Bagus Santoso" },
      { id: 6, branch: "Bumiaji", areaName: "Tulungrejo",       areaCode: "BMJ-02", openDate: "2026-08-20", pic: "Siti Rahmawati", assigned: true,  sessions: 22, aeCount: 1, aeNames: "Siti Rahmawati" },
      { id: 7, branch: "Bumiaji", areaName: "Sumbergondo",      areaCode: "BMJ-03", openDate: "2026-11-22", pic: null,             assigned: false, sessions: 0,  aeCount: 0, aeNames: "" },
      { id: 8, branch: "Dau",     areaName: "Mulyoagung",       areaCode: "DAU-01", openDate: "2026-07-20", pic: "Andi Kurniawan", assigned: true,  sessions: 25, aeCount: 1, aeNames: "Andi Kurniawan" },
      { id: 9, branch: "Dau",     areaName: "Landungsari",      areaCode: "DAU-02", openDate: "2026-10-02", pic: "Putri Lestari",  assigned: true,  sessions: 19, aeCount: 1, aeNames: "Putri Lestari" },
      { id: 10, branch: "Dau",    areaName: "Sumbersekar",      areaCode: "DAU-03", openDate: "2026-11-26", pic: null,             assigned: false, sessions: 0,  aeCount: 0, aeNames: "" }
    ],
    recentSessions: [
      { id: 901, name: "Yusuf Bahtiar",  branch: "Temas",   startedAt: "2026-12-09 08:30", durationMin: 165, distanceKm: 4.3, walkH: 1.9, status: "Selesai" },
      { id: 902, name: "Bagus Santoso",  branch: "Bumiaji", startedAt: "2026-12-09 08:45", durationMin: 155, distanceKm: 3.9, walkH: 1.7, status: "Selesai" },
      { id: 903, name: "Andi Kurniawan", branch: "Dau",     startedAt: "2026-12-09 09:00", durationMin: 145, distanceKm: 3.6, walkH: 1.5, status: "Selesai" },
      { id: 904, name: "Raka Pratama",   branch: "Temas",   startedAt: "2026-12-08 09:15", durationMin: 150, distanceKm: 3.7, walkH: 1.6, status: "Selesai" },
      { id: 905, name: "Siti Rahmawati", branch: "Bumiaji", startedAt: "2026-12-08 09:30", durationMin: 135, distanceKm: 3.2, walkH: 1.3, status: "Selesai" },
      { id: 906, name: "Dina Wijaya",    branch: "Temas",   startedAt: "2026-12-08 10:00", durationMin: 125, distanceKm: 2.9, walkH: 1.2, status: "Selesai" },
      { id: 907, name: "Putri Lestari",  branch: "Dau",     startedAt: "2026-12-07 09:20", durationMin: 120, distanceKm: 2.8, walkH: 1.0, status: "Selesai" }
    ]
  };

  const ISOLIR_CUSTOMERS = [
    { id_pelanggan: "SPVR-10241", nama: "Budi Hartono", pppoe_secret: "budi.hartono@tms", no_tlp: "0812-3456-7801", ae_name: "Yusuf Bahtiar", ae_status: "staff", branch_name: "Temas", cohort_month: "2026-09", cohort_label: "Sep 2026", hari_isolir: 14, jml_bayar: 2, tgl_bayar_terakhir: "2026-11-10" },
    { id_pelanggan: "SPVR-10242", nama: "Sri Wahyuni", pppoe_secret: "sri.wahyuni@tms", no_tlp: "0813-5521-4402", ae_name: "Raka Pratama", ae_status: "staff", branch_name: "Temas", cohort_month: "2026-10", cohort_label: "Okt 2026", hari_isolir: 9, jml_bayar: 1, tgl_bayar_terakhir: "2026-11-18" },
    { id_pelanggan: "SPVR-10243", nama: "Agus Salim", pppoe_secret: "agus.salim@tms", no_tlp: "0856-4800-1123", ae_name: "Dina Wijaya", ae_status: "off", branch_name: "Temas", cohort_month: "2026-11", cohort_label: "Nov 2026", hari_isolir: 6, jml_bayar: 1, tgl_bayar_terakhir: "2026-11-28" },
    { id_pelanggan: "SPVR-10244", nama: "Ratna Dewi", pppoe_secret: "ratna.dewi@tms", no_tlp: "0812-9988-3310", ae_name: "Yusuf Bahtiar", ae_status: "staff", branch_name: "Temas", cohort_month: "2026-08", cohort_label: "Agu 2026", hari_isolir: 19, jml_bayar: 2, tgl_bayar_terakhir: "2026-10-29" },
    { id_pelanggan: "SPVR-10245", nama: "Hendra Kusuma", pppoe_secret: "hendra.kusuma@bmj", no_tlp: "0821-3344-5566", ae_name: "Bagus Santoso", ae_status: "staff", branch_name: "Bumiaji", cohort_month: "2026-09", cohort_label: "Sep 2026", hari_isolir: 12, jml_bayar: 2, tgl_bayar_terakhir: "2026-11-12" },
    { id_pelanggan: "SPVR-10246", nama: "Lina Marlina", pppoe_secret: "lina.marlina@bmj", no_tlp: "0819-7788-2211", ae_name: "Siti Rahmawati", ae_status: "staff", branch_name: "Bumiaji", cohort_month: "2026-10", cohort_label: "Okt 2026", hari_isolir: 7, jml_bayar: 1, tgl_bayar_terakhir: "2026-11-22" },
    { id_pelanggan: "SPVR-10247", nama: "Taufik Hidayat", pppoe_secret: "taufik.hidayat@bmj", no_tlp: "0857-9012-3456", ae_name: "Bagus Santoso", ae_status: "staff", branch_name: "Bumiaji", cohort_month: "2026-11", cohort_label: "Nov 2026", hari_isolir: 4, jml_bayar: 0, tgl_bayar_terakhir: "-" },
    { id_pelanggan: "SPVR-10248", nama: "Eko Prasetyo", pppoe_secret: "eko.prasetyo@dau", no_tlp: "0813-2211-9900", ae_name: "Andi Kurniawan", ae_status: "staff", branch_name: "Dau", cohort_month: "2026-09", cohort_label: "Sep 2026", hari_isolir: 16, jml_bayar: 2, tgl_bayar_terakhir: "2026-11-05" },
    { id_pelanggan: "SPVR-10249", nama: "Maya Sari", pppoe_secret: "maya.sari@dau", no_tlp: "0822-6677-8899", ae_name: "Putri Lestari", ae_status: "off", branch_name: "Dau", cohort_month: "2026-10", cohort_label: "Okt 2026", hari_isolir: 11, jml_bayar: 1, tgl_bayar_terakhir: "2026-11-15" },
    { id_pelanggan: "SPVR-10250", nama: "Rizky Ramadhan", pppoe_secret: "rizky.ramadhan@dau", no_tlp: "0858-1122-3344", ae_name: "Andi Kurniawan", ae_status: "staff", branch_name: "Dau", cohort_month: "2026-08", cohort_label: "Agu 2026", hari_isolir: 21, jml_bayar: 2, tgl_bayar_terakhir: "2026-10-25" },
    { id_pelanggan: "SPVR-10251", nama: "Novianti Putri", pppoe_secret: "novianti.putri@tms", no_tlp: "0812-4455-6677", ae_name: "Dina Wijaya", ae_status: "off", branch_name: "Temas", cohort_month: "2026-10", cohort_label: "Okt 2026", hari_isolir: 8, jml_bayar: 1, tgl_bayar_terakhir: "2026-11-20" },
    { id_pelanggan: "SPVR-10252", nama: "Wahyu Nugroho", pppoe_secret: "wahyu.nugroho@bmj", no_tlp: "0815-8899-0011", ae_name: "Siti Rahmawati", ae_status: "staff", branch_name: "Bumiaji", cohort_month: "2026-08", cohort_label: "Agu 2026", hari_isolir: 18, jml_bayar: 2, tgl_bayar_terakhir: "2026-10-30" }
  ];

  window.MOBA_SALES_DATA = {
    branches: BRANCHES_SPVR,
    aes: AES_SPVR,
    months: MONTHS,
    customerMonthly: CUSTOMER_MONTHLY,
    cohortThresholds: COHORT_THRESHOLDS,
    cohortBranchRows: COHORT_BRANCH_ROWS,
    cohortAeRows: COHORT_AE_ROWS,
    cohortAeDetails: COHORT_AE_DETAILS,
    isolirCustomers: ISOLIR_CUSTOMERS,
    salesPipelineAe: SALES_PIPELINE_AE,
    cpPerformance: CP_PERFORMANCE,
    canvasing: CANVASING_DATA
  };
})();
