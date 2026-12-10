(function () {
  const AS_OF_DATE = "2026-12-09";
  const BRANCH_META = [
    { id: 1, branch_name: "Temas",   regional: "Batu Raya",    first_subscribe_date: "2026-04-01" }, // umur ~8 bulan
    { id: 2, branch_name: "Bumiaji", regional: "Batu Raya",    first_subscribe_date: "2026-06-01" }, // umur ~6 bulan
    { id: 3, branch_name: "Dau",     regional: "Malang Barat", first_subscribe_date: "2026-08-01" }  // umur ~4 bulan
  ];

  window.BRANCHES = window.BRANCHES || BRANCH_META.map((b) => b.branch_name);

  // Data Area Branch (Primary & Overlay) persis Data Area Branch MOBA
  const BRANCH_AREAS = [
    { branch_name: "Temas",   nama_area: "Temas Krajan",      kode_area: "TMS-PR-01", kategori_area: "Primary", open_area: "2026-04-10", customer_aktif: 142, customer_isolir: 5,  customer_terminate: 2, fasum: 4 },
    { branch_name: "Temas",   nama_area: "Sisir Utara",       kode_area: "TMS-PR-02", kategori_area: "Primary", open_area: "2026-05-15", customer_aktif: 118, customer_isolir: 4,  customer_terminate: 1, fasum: 3 },
    { branch_name: "Temas",   nama_area: "Ngaglik Selatan",   kode_area: "TMS-PR-03", kategori_area: "Primary", open_area: "2026-07-02", customer_aktif: 96,  customer_isolir: 4,  customer_terminate: 2, fasum: 3 },
    { branch_name: "Temas",   nama_area: "Oro-Oro Ombo",      kode_area: "TMS-PR-04", kategori_area: "Primary", open_area: "2026-09-12", customer_aktif: 78,  customer_isolir: 3,  customer_terminate: 1, fasum: 2 },
    { branch_name: "Temas",   nama_area: "Temas Krajan OVL",  kode_area: "TMS-OV-01", kategori_area: "Overlay", open_area: "2026-08-20", customer_aktif: 68,  customer_isolir: 3,  customer_terminate: 1, fasum: 2 },

    { branch_name: "Bumiaji", nama_area: "Punten Tengah",     kode_area: "BMJ-PR-01", kategori_area: "Primary", open_area: "2026-06-08", customer_aktif: 124, customer_isolir: 5,  customer_terminate: 2, fasum: 4 },
    { branch_name: "Bumiaji", nama_area: "Tulungrejo",        kode_area: "BMJ-PR-02", kategori_area: "Primary", open_area: "2026-07-22", customer_aktif: 108, customer_isolir: 4,  customer_terminate: 1, fasum: 3 },
    { branch_name: "Bumiaji", nama_area: "Sumbergondo",       kode_area: "BMJ-PR-03", kategori_area: "Primary", open_area: "2026-09-05", customer_aktif: 92,  customer_isolir: 4,  customer_terminate: 2, fasum: 2 },
    { branch_name: "Bumiaji", nama_area: "Bulukerto",         kode_area: "BMJ-PR-04", kategori_area: "Primary", open_area: "2026-10-18", customer_aktif: 54,  customer_isolir: 2,  customer_terminate: 1, fasum: 1 },
    { branch_name: "Bumiaji", nama_area: "Punten Overlay",    kode_area: "BMJ-OV-01", kategori_area: "Overlay", open_area: "2026-10-25", customer_aktif: 32,  customer_isolir: 1,  customer_terminate: 0, fasum: 1 },

    { branch_name: "Dau",     nama_area: "Mulyoagung",        kode_area: "DAU-PR-01", kategori_area: "Primary", open_area: "2026-08-05", customer_aktif: 132, customer_isolir: 5,  customer_terminate: 2, fasum: 4 },
    { branch_name: "Dau",     nama_area: "Landungsari",       kode_area: "DAU-PR-02", kategori_area: "Primary", open_area: "2026-09-14", customer_aktif: 114, customer_isolir: 4,  customer_terminate: 2, fasum: 3 },
    { branch_name: "Dau",     nama_area: "Sumbersekar",       kode_area: "DAU-PR-03", kategori_area: "Primary", open_area: "2026-11-04", customer_aktif: 76,  customer_isolir: 2,  customer_terminate: 1, fasum: 1 },
    { branch_name: "Dau",     nama_area: "Mulyoagung OVL",    kode_area: "DAU-OV-01", kategori_area: "Overlay", open_area: "2026-10-20", customer_aktif: 46,  customer_isolir: 2,  customer_terminate: 0, fasum: 1 }
  ].map((r) => ({
    ...r,
    total_customer: r.customer_aktif + r.customer_isolir + r.customer_terminate + r.fasum
  }));

  // 2 Format / Skenario Acuan (37 bulan: 0..36) untuk monitoring read-only
  function buildPlanRows(mode) {
    const rows = [];
    for (let m = 0; m <= 36; m++) {
      if (mode === "standard") {
        // Bulan 0: permit 2, bangun 1, buka 1 (total 1). Bulan 1..3: buka 1/bln. Setelah itu bertahap
        if (m === 0) rows.push({ branch_age_month: m, area_permitted: 2, area_built: 1, area_opened: 1 });
        else if (m <= 6) rows.push({ branch_age_month: m, area_permitted: 1, area_built: 1, area_opened: 0 });
        else if (m <= 18) rows.push({ branch_age_month: m, area_permitted: 1, area_built: 1, area_opened: 1 });
        else rows.push({ branch_age_month: m, area_permitted: 1, area_built: 1, area_opened: m % 2 === 0 ? 1 : 0 });
      } else {
        // Agresif: ekspansi lebih cepat di tahun ke-1
        if (m === 0) rows.push({ branch_age_month: m, area_permitted: 3, area_built: 2, area_opened: 1 });
        else if (m <= 12) rows.push({ branch_age_month: m, area_permitted: 1, area_built: 1, area_opened: 1 });
        else rows.push({ branch_age_month: m, area_permitted: 1, area_built: 1, area_opened: 1 });
      }
    }
    return rows;
  }

  const LIFECYCLE_PLANS = [
    { id: 1, scenario: "Format Standar 2026", status: "active", rows: buildPlanRows("standard") },
    { id: 2, scenario: "Format Agresif 2026", status: "active", rows: buildPlanRows("aggressive") }
  ];

  function calculatePlan(rows) {
    let permit = 0;
    let ready = 0;
    let cumOpened = 0;
    return rows.map((row, age) => {
      const permitted = row.area_permitted || 0;
      const built = row.area_built || 0;
      const opened = row.area_opened || 0;
      permit += permitted - built;
      ready += built - opened;
      cumOpened += opened;
      return {
        ...row,
        operational_year: age === 0 ? 0 : Math.ceil(age / 12),
        month_in_year: age === 0 ? 0 : ((age - 1) % 12) + 1,
        remaining_permitted_area: Math.max(0, permit),
        ready_to_open: Math.max(0, ready),
        total_sales_area: cumOpened
      };
    });
  }

  function diffMonths(startIso, endIso) {
    const [sy, sm] = startIso.split("-").map(Number);
    const [ey, em] = endIso.split("-").map(Number);
    return Math.max(0, (ey - sy) * 12 + (em - sm));
  }

  function addMonthsYm(startIso, offset) {
    const [y, m] = startIso.split("-").map(Number);
    const dt = new Date(Date.UTC(y, m - 1 + offset, 1));
    return `${dt.getUTCFullYear()}-${String(dt.getUTCMonth() + 1).padStart(2, "0")}`;
  }

  function computeBranchTargets(planId, selectedBranchName) {
    const plan = LIFECYCLE_PLANS.find((p) => p.id === Number(planId)) || LIFECYCLE_PLANS[0];
    const calcRows = calculatePlan(plan.rows);

    return BRANCH_META
      .filter((b) => !selectedBranchName || b.branch_name === selectedBranchName)
      .map((b) => {
        const age = diffMonths(b.first_subscribe_date, AS_OF_DATE);
        const clampedAge = Math.min(36, age);
        const nextAge = Math.min(36, age + 1);
        const curRow = calcRows[clampedAge];
        const nextRow = calcRows[nextAge];

        const branchAreas = BRANCH_AREAS.filter((a) => a.branch_name === b.branch_name);
        const primaryAreas = branchAreas.filter((a) => a.kategori_area === "Primary");
        const overlayCount = branchAreas.filter((a) => a.kategori_area === "Overlay").length;
        const actualPrimary = primaryAreas.length;
        const targetPrimary = curRow.total_sales_area;
        const gap = actualPrimary - targetPrimary;

        const status = gap < 0 ? "BELUM_SESUAI" : gap === 0 ? "SESUAI" : "MELEBIHI_HOLD";
        const isHold = status === "MELEBIHI_HOLD";
        const woPermit = isHold ? 0 : (curRow.area_permitted || 0);
        const sudahDipermit = curRow.remaining_permitted_area;
        const harusDibangun = isHold ? 0 : (curRow.area_built || 0);
        const harusDibuka = isHold ? 0 : (curRow.area_opened || 0);
        const targetDepan = nextRow.total_sales_area;

        let narrative = "";
        if (isHold) {
          narrative = `Karena status Melebihi (Hold), format acuan "${plan.scenario}" disesuaikan menjadi 0 WO untuk bulan ini (WO Permit 0, Harus Dibangun 0, Harus Dibuka 0). Fokus menjaga performa ${actualPrimary} area primary dan ${overlayCount} area overlay eksisting.`;
        } else {
          narrative = `Berdasarkan acuan "${plan.scenario}", bulan ini branch dijadwalkan mengajukan WO Permit ${woPermit} area, membangun ${harusDibangun} area, dan membuka/menjual ${harusDibuka} area (saldo sudah dipermit: ${sudahDipermit} area). Target bulan depan (Bulan ke-${nextAge}) menjadi ${targetDepan} area primary.`;
        }

        // Milestone matrix 0..36
        const timeline = calcRows.map((tr) => {
          const ym = addMonthsYm(b.first_subscribe_date, tr.branch_age_month);
          const actualUpToMonth = primaryAreas.filter((a) => a.open_area.slice(0, 7) <= ym).length;
          const mGap = actualUpToMonth - tr.total_sales_area;
          const mStatus = tr.branch_age_month > age
            ? (actualPrimary > tr.total_sales_area
                ? "MELEBIHI_HOLD"
                : tr.total_sales_area > actualPrimary
                  ? "PROYEKSI_BUKA"
                  : "SESUAI")
            : mGap < 0
              ? "BELUM_SESUAI"
              : mGap === 0
                ? "SESUAI"
                : "MELEBIHI_HOLD";
          return {
            age: tr.branch_age_month,
            ym,
            targetCum: tr.total_sales_area,
            actualCum: tr.branch_age_month <= age ? actualUpToMonth : null,
            gap: tr.branch_age_month <= age ? mGap : null,
            status: mStatus,
            woPermit: tr.area_permitted || 0,
            built: tr.area_built || 0,
            opened: tr.area_opened || 0
          };
        });

        return {
          branch_id: b.id,
          branch_name: b.branch_name,
          regional: b.regional,
          first_subscribe_date: b.first_subscribe_date,
          branch_age_month: age,
          operational_year: curRow.operational_year,
          month_in_year: curRow.month_in_year,
          plan_id: plan.id,
          plan_scenario: plan.scenario,
          actual_primary_area: actualPrimary,
          overlay_area_count: overlayCount,
          target_primary_area: targetPrimary,
          target_month36_primary_area: calcRows[36].total_sales_area,
          gap_area: gap,
          status,
          wo_permit_bulan_ini: woPermit,
          area_sudah_dipermit: sudahDipermit,
          harus_dibangun: harusDibangun,
          harus_dibuka: harusDibuka,
          target_bulan_depan: targetDepan,
          narrative,
          timeline
        };
      });
  }

  window.MOBA_AREA_DATA = {
    asOfDate: AS_OF_DATE,
    branches: BRANCH_META,
    branchAreas: BRANCH_AREAS,
    plans: LIFECYCLE_PLANS,
    computeBranchTargets
  };
})();
