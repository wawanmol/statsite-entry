// NusaStat — views.js: one render function per route. Every figure shown
// here comes from data.js and carries its source + year on the page.
import { DATA, SOURCES, SECTIONS } from './data.js';
import { drawLineChart, drawBarChart } from './charts.js';

const fmt = (v, d = 0) =>
  Number(v).toLocaleString('id-ID', { minimumFractionDigits: d, maximumFractionDigits: d });

function cite(source, year) {
  return `<p class="src">Sumber: ${source}, ${year}</p>`;
}

function kpi(value, label, source, year, note) {
  return `<article class="kpi"><p class="kpi-value">${value}</p>
    <p class="kpi-label">${label}</p>
    ${note ? `<p class="kpi-note">${note}</p>` : ''}
    <p class="src">${source}, ${year}</p></article>`;
}

function seriesTable(series, unit, valueLabel) {
  const rows = series
    .map((p) => `<tr><td>${p.year}</td><td>${fmt(p.value, 2)}</td></tr>`)
    .join('');
  return `<table class="data-table"><caption>${valueLabel} (${unit})</caption>
    <thead><tr><th scope="col">Tahun</th><th scope="col">${valueLabel}</th></tr></thead>
    <tbody>${rows}</tbody></table>`;
}

function sectionHead(title, lead) {
  return `<header class="page-head"><h1>${title}</h1><p class="lead">${lead}</p></header>`;
}

// ---------------- Beranda ----------------
function homeView() {
  const p = DATA.population;
  const latestPop = p.series[p.series.length - 1];
  const cards = [
    kpi(fmt(latestPop.value, 2) + ' jt', 'Penduduk Indonesia', SOURCES.bpsPop, latestPop.year),
    kpi('Rp' + fmt(DATA.gdpNominal.series[1].value, 1) + ' T', 'PDB harga berlaku', SOURCES.bpsEcon, 2025),
    kpi(fmt(DATA.growth.series[5].value, 2) + '%', 'Pertumbuhan ekonomi', SOURCES.bpsEcon, 2025),
    kpi(fmt(DATA.inflation.series[4].value, 2) + '%', 'Inflasi tahunan', SOURCES.bpsPrice, 2024),
    kpi(fmt(DATA.unemployment.series[4].value, 2) + '%', 'Pengangguran terbuka (TPT)', SOURCES.bpsLabor, 'Agu 2024'),
    kpi(fmt(DATA.hdi.series[4].value, 2), 'Indeks Pembangunan Manusia', SOURCES.bpsHdi, 2024),
  ].join('');
  const tiles = SECTIONS.filter((s) => s.route && s.route !== 'sumber')
    .map(
      (s) =>
        `<a class="tile" href="#/${s.route}"><strong>${s.label}</strong><span>Lihat data &rarr;</span></a>`,
    )
    .join('');
  return `
  <section class="hero">
    <p class="eyebrow">Portal statistik Indonesia &middot; Data terverifikasi</p>
    <h1>Indonesia dalam angka, <em>apa adanya.</em></h1>
    <p class="lead">NusaStat merangkum angka-angka resmi Indonesia — penduduk, ekonomi,
    pekerjaan, pendidikan, dan kesehatan — lengkap dengan sumber dan tahunnya,
    supaya setiap angka bisa dilacak kembali ke penerbitnya.</p>
    <p class="hero-cta"><a class="btn" href="#/penduduk">Mulai dari penduduk</a>
    <a class="btn ghost" href="#/sumber">Lihat semua sumber</a></p>
  </section>
  <section aria-labelledby="kpi-h"><h2 id="kpi-h" class="sec-title">Angka utama hari ini</h2>
    <div class="kpi-grid">${cards}</div></section>
  <section class="facts" aria-labelledby="facts-h"><h2 id="facts-h" class="sec-title">Indonesia dalam angka</h2>
    <ul class="fact-list">
      <li><strong>${fmt(p.areaKm2, 2)} km&sup2;</strong> luas wilayah <span class="src">${SOURCES.big}, 2024</span></li>
      <li><strong>${fmt(p.islands)} pulau</strong> tercatat <span class="src">${SOURCES.big}, 2024</span></li>
      <li><strong>${fmt(p.density2024)} jiwa/km&sup2;</strong> kepadatan penduduk <span class="src">${SOURCES.bpsPop}, 2024</span></li>
      <li><strong>${fmt(p.javaShare2024, 2)}%</strong> penduduk tinggal di Pulau Jawa <span class="src">${SOURCES.dukcapil}, 2024</span></li>
      <li><strong>${fmt(p.growth2024, 2)}%</strong> laju pertumbuhan penduduk <span class="src">${SOURCES.bpsPop}, 2024</span></li>
      <li><strong>${fmt(DATA.poverty.mar2025.rate, 2)}%</strong> penduduk miskin (23,85 juta jiwa) <span class="src">${SOURCES.bpsPoverty}, Mar 2025</span></li>
    </ul></section>
  <section aria-labelledby="jelajah-h"><h2 id="jelajah-h" class="sec-title">Jelajahi berdasarkan topik</h2>
    <div class="tile-grid">${tiles}</div></section>
  <section class="note" aria-labelledby="catatan-h"><h2 id="catatan-h">Catatan redaksi</h2>
    <p>NusaStat adalah situs independen dan <strong>bukan</strong> situs resmi Badan Pusat
    Statistik. Semua angka di sini dikutip dari publikasi resmi dan setiap halaman
    mencantumkan sumber beserta tahun datanya. Bila sebuah angka belum bisa
    diverifikasi, angka itu tidak kami tampilkan.</p>
    <p>Data terakhir diperbarui: November 2026. Rincian metodologi ada di
    <a href="#/sumber">halaman Sumber Data</a>.</p></section>`;
}

// ---------------- Penduduk ----------------
function pendudukView() {
  const p = DATA.population;
  const rows = DATA.provinces.rows
    .slice(0, 5)
    .map((r) => `<tr><td>${r.name}</td><td>${fmt(r.pop, 1)}</td><td>${fmt(r.density)}</td></tr>`)
    .join('');
  return `
  ${sectionHead('Penduduk', 'Berapa banyak kita, di mana kita tinggal, dan seberapa cepat jumlah kita bertambah.')}
  <div class="kpi-grid">
    ${kpi(fmt(p.series[5].value, 2) + ' jt', 'Penduduk', SOURCES.bpsPop, 2025)}
    ${kpi(fmt(p.growth2024, 2) + '%', 'Laju pertumbuhan', SOURCES.bpsPop, 2024)}
    ${kpi(fmt(p.density2024) + ' /km&sup2;', 'Kepadatan nasional', SOURCES.bpsPop, 2024)}
    ${kpi(fmt(p.densityJakarta2024) + ' /km&sup2;', 'Kepadatan DKI Jakarta', SOURCES.bpsPop, 2024)}
  </div>
  <section class="chart-block" aria-labelledby="pop-chart-h">
    <div class="chart-head"><h2 id="pop-chart-h">Jumlah penduduk 2020–2025</h2>
      <label class="ctl">Rentang
        <select id="pop-range">
          <option value="all">2020–2025</option>
          <option value="recent">2022–2025</option>
        </select></label></div>
    <canvas id="pop-chart" data-height="280" role="img"
      aria-label="Grafik garis jumlah penduduk Indonesia 2020 sampai 2025, naik dari 270,2 juta menjadi 284,44 juta jiwa"></canvas>
    ${cite(SOURCES.bpsPop, '2020–2025')}
  </section>
  <div class="two-col">
    <section aria-labelledby="prov-h"><h2 id="prov-h">Lima provinsi terpadat</h2>
      <canvas id="prov-bars" data-height="180" role="img"
        aria-label="Grafik batang lima provinsi terpadat 2024: Jawa Barat 50,35 juta jiwa di urutan pertama"></canvas>
      ${cite(SOURCES.bpsPop, 2024)}
      <p><a href="#/provinsi">Bandingkan 10 provinsi terpadat &rarr;</a></p></section>
    <section aria-labelledby="pop-tab-h"><h2 id="pop-tab-h">Tabel penduduk</h2>
      ${seriesTable(p.series, 'juta jiwa', 'Penduduk')}
      ${cite(SOURCES.bpsPop, '2020–2025')}</section>
  </div>
  <section class="note"><h2>Yang perlu diketahui</h2>
    <p>Angka 2020 berasal dari Sensus Penduduk 2020; angka 2021–2025 adalah proyeksi
    pertengahan tahun BPS. Sebanyak ${fmt(p.javaShare2024, 2)}% penduduk tinggal di
    Pulau Jawa, sehingga kepadatan antarprovinsi sangat timpang: DKI Jakarta
    ${fmt(p.densityJakarta2024)} jiwa/km&sup2;, sementara rata-rata nasional hanya
    ${fmt(p.density2024)} jiwa/km&sup2;.</p></section>`;
}

// ---------------- Ekonomi ----------------
function ekonomiView() {
  const g = DATA.gdpNominal;
  return `
  ${sectionHead('Ekonomi', 'Seberapa besar ekonomi Indonesia, seberapa cepat ia tumbuh, dan berapa harga yang dibayar warganya.')}
  <div class="kpi-grid">
    ${kpi('Rp' + fmt(g.series[1].value, 1) + ' T', 'PDB harga berlaku', SOURCES.bpsEcon, 2025)}
    ${kpi(fmt(DATA.growth.series[5].value, 2) + '%', 'Pertumbuhan ekonomi', SOURCES.bpsEcon, 2025)}
    ${kpi('Rp' + fmt(g.perCapita2025.rupiahJuta, 1) + ' jt', 'PDB per kapita', SOURCES.bpsEcon, 2025, '≈ US$' + fmt(g.perCapita2025.usd, 1))}
    ${kpi(fmt(DATA.inflation.series[4].value, 2) + '%', 'Inflasi tahunan', SOURCES.bpsPrice, 2024)}
  </div>
  <section class="chart-block" aria-labelledby="econ-chart-h">
    <div class="chart-head"><h2 id="econ-chart-h">Tren ekonomi</h2>
      <div class="tabs" role="tablist" aria-label="Pilih indikator">
        <button class="tab active" data-metric="growth" role="tab" aria-selected="true">Pertumbuhan PDB</button>
        <button class="tab" data-metric="inflation" role="tab" aria-selected="false">Inflasi</button>
        <button class="tab" data-metric="poverty" role="tab" aria-selected="false">Kemiskinan</button>
      </div></div>
    <canvas id="econ-chart" data-height="280" role="img"
      aria-label="Grafik garis pertumbuhan ekonomi Indonesia 2020 sampai 2025"></canvas>
    <p class="src" id="econ-src">Sumber: ${SOURCES.bpsEcon}, 2020–2025</p>
  </section>
  <div class="two-col">
    <section aria-labelledby="pdb-h"><h2 id="pdb-h">PDB dan PDB per kapita</h2>
      <table class="data-table"><thead><tr><th scope="col">Tahun</th><th scope="col">PDB (Rp triliun)</th><th scope="col">Per kapita</th></tr></thead>
      <tbody>
        <tr><td>2024</td><td>${fmt(g.series[0].value, 1)}</td><td>Rp${fmt(g.perCapita2024.rupiahJuta, 1)} jt (US$${fmt(g.perCapita2024.usd, 1)})</td></tr>
        <tr><td>2025</td><td>${fmt(g.series[1].value, 1)}</td><td>Rp${fmt(g.perCapita2025.rupiahJuta, 1)} jt (US$${fmt(g.perCapita2025.usd, 1)})</td></tr>
      </tbody></table>
      ${cite(SOURCES.bpsEcon, '2024–2025')}</section>
    <section aria-labelledby="miskin-h"><h2 id="miskin-h">Kemiskinan: turun, tapi belum hilang</h2>
      <p>Pada Maret 2025, <strong>${fmt(DATA.poverty.mar2025.rate, 2)}%</strong> penduduk
      (${fmt(DATA.poverty.mar2025.peopleJuta, 2)} juta jiwa) hidup di bawah garis kemiskinan —
      turun dari ${fmt(DATA.poverty.series[0].value, 2)}% pada Maret 2021. Kemiskinan di
      perdesaan (${fmt(DATA.poverty.mar2025.rural, 2)}%) hampir dua kali lipat perkotaan
      (${fmt(DATA.poverty.mar2025.urban, 2)}%). Rasio gini tercatat
      ${fmt(DATA.poverty.giniMar2025, 3)} pada Maret 2025.</p>
      ${cite(SOURCES.bpsPoverty, 'Maret 2025')}
      <p>September 2025: ${fmt(DATA.poverty.sep2025.rate, 2)}% (${fmt(DATA.poverty.sep2025.peopleJuta, 2)} juta jiwa), gini ${fmt(DATA.poverty.giniSep2025, 3)}.</p>
      ${cite(SOURCES.bpsPoverty, 'September 2025')}</section>
  </div>`;
}

// ---------------- Ketenagakerjaan ----------------
function kerjaView() {
  const u = DATA.unemployment;
  const hi = DATA.tptProvinces.highest
    .map((r) => `<tr><td>${r.name}</td><td>${fmt(r.value, 2)}%</td><td>Tertinggi</td></tr>`)
    .join('');
  const lo = DATA.tptProvinces.lowest
    .map((r) => `<tr><td>${r.name}</td><td>${fmt(r.value, 2)}%</td><td>Terendah</td></tr>`)
    .join('');
  return `
  ${sectionHead('Ketenagakerjaan', 'Siapa yang bekerja, siapa yang mencari kerja, dan di mana pengangguran paling tinggi.')}
  <div class="kpi-grid">
    ${kpi(fmt(u.series[4].value, 2) + '%', 'Pengangguran terbuka (TPT)', SOURCES.bpsLabor, 'Agu 2024')}
    ${kpi(fmt(u.aug2024.unemployedJuta, 2) + ' jt', 'Jumlah penganggur', SOURCES.bpsLabor, 'Agu 2024')}
    ${kpi(fmt(u.aug2024.laborForceJuta, 1) + ' jt', 'Angkatan kerja', SOURCES.bpsLabor, 'Agu 2024')}
    ${kpi(fmt(u.aug2024.informalPct, 2) + '%', 'Pekerja informal', SOURCES.bpsLabor, 'Agu 2024')}
  </div>
  <section class="chart-block" aria-labelledby="tpt-chart-h">
    <h2 id="tpt-chart-h">Tingkat Pengangguran Terbuka, Agustus 2020–2025</h2>
    <canvas id="tpt-chart" data-height="280" role="img"
      aria-label="Grafik garis TPT Agustus 2020 sampai 2025, turun dari 7,07 persen menjadi 4,85 persen"></canvas>
    ${cite(SOURCES.bpsLabor, 'Agustus 2020–2025')}
  </section>
  <div class="two-col">
    <section aria-labelledby="tpt-prov-h"><h2 id="tpt-prov-h">TPT menurut provinsi, Agustus 2024</h2>
      <table class="data-table"><thead><tr><th scope="col">Provinsi</th><th scope="col">TPT</th><th scope="col">Keterangan</th></tr></thead>
      <tbody>${hi}${lo}</tbody></table>
      ${cite(SOURCES.bpsLabor, 'Agustus 2024')}</section>
    <section aria-labelledby="kerja-baca-h"><h2 id="kerja-baca-h">Cara membaca angka ini</h2>
      <p>TPT adalah persentase penganggur terhadap angkatan kerja. TPT turun dari
      ${fmt(u.series[0].value, 2)}% (Agustus 2020, masa pandemi) menjadi
      ${fmt(u.series[4].value, 2)}% (Agustus 2024) — lebih rendah dari sebelum pandemi.
      Namun ${fmt(u.aug2024.informalPct, 2)}% pekerja masih berada di sektor informal,
      sehingga rendahnya pengangguran belum berarti semua pekerjaan formal dan layak.</p>
      <p>Penduduk usia kerja Agustus 2024: ${fmt(u.aug2024.workingAgeJuta, 2)} juta jiwa.</p>
      ${cite(SOURCES.bpsLabor, 'Agustus 2024')}</section>
  </div>`;
}

// ---------------- Pendidikan ----------------
function pendidikanView() {
  const s = DATA.schooling;
  const e = DATA.enrollment;
  return `
  ${sectionHead('Pendidikan', 'Seberapa jauh warga Indonesia bersekolah, dan seberapa tinggi kualitas hidup yang dibangun pendidikan itu.')}
  <div class="kpi-grid">
    ${kpi(fmt(DATA.hdi.series[4].value, 2), 'Indeks Pembangunan Manusia', SOURCES.bpsHdi, 2024)}
    ${kpi(fmt(s.hls2024, 2) + ' thn', 'Harapan lama sekolah', SOURCES.bpsEdu, 2024)}
    ${kpi(fmt(s.rls2024, 2) + ' thn', 'Rata-rata lama sekolah', SOURCES.bpsEdu, 2024)}
    ${kpi(fmt(e.aps7to12_2024, 2) + '%', 'Partisipasi sekolah usia 7–12 thn', SOURCES.bpsEdu, 2024)}
  </div>
  <section class="chart-block" aria-labelledby="ipm-chart-h">
    <h2 id="ipm-chart-h">Indeks Pembangunan Manusia 2020–2025</h2>
    <canvas id="ipm-chart" data-height="280" role="img"
      aria-label="Grafik garis IPM Indonesia 2020 sampai 2025, naik dari 72,81 menjadi 75,90"></canvas>
    ${cite(SOURCES.bpsHdi, '2020–2025')}
  </section>
  <div class="two-col">
    <section aria-labelledby="sekolah-h"><h2 id="sekolah-h">Sekolah dan melek aksara, 2024</h2>
      <table class="data-table"><thead><tr><th scope="col">Indikator</th><th scope="col">Nilai</th></tr></thead>
      <tbody>
        <tr><td>Angka partisipasi sekolah usia 7–12 tahun</td><td>${fmt(e.aps7to12_2024, 2)}%</td></tr>
        <tr><td>Angka partisipasi sekolah usia 16–18 tahun</td><td>${fmt(e.aps16to18_2024, 2)}%</td></tr>
        <tr><td>Melek aksara laki-laki</td><td>${fmt(e.literacy2024.male, 2)}%</td></tr>
        <tr><td>Melek aksara perempuan</td><td>${fmt(e.literacy2024.female, 2)}%</td></tr>
        <tr><td>Harapan lama sekolah</td><td>${fmt(s.hls2024, 2)} tahun</td></tr>
        <tr><td>Rata-rata lama sekolah</td><td>${fmt(s.rls2024, 2)} tahun</td></tr>
      </tbody></table>
      ${cite(SOURCES.bpsEdu, 2024)}</section>
    <section aria-labelledby="ipm-baca-h"><h2 id="ipm-baca-h">IPM: naik di semua dimensi</h2>
      <p>IPM naik dari ${fmt(DATA.hdi.series[0].value, 2)} (2020) menjadi
      ${fmt(DATA.hdi.series[4].value, 2)} (2024), didorong ketiga dimensinya: umur panjang,
      pengetahuan, dan standar hidup layak. Pengeluaran riil per kapita (disesuaikan)
      mencapai Rp${fmt(s.realExpenditure2024, 2)} juta per tahun pada 2024.</p>
      <p>Provinsi dengan IPM tertinggi 2024: <strong>${DATA.hdi.topProvince2024.name}</strong>
      (${fmt(DATA.hdi.topProvince2024.value, 2)}).</p>
      ${cite(SOURCES.bpsHdi, 2024)}
      <p>Rata-rata lama sekolah 2025 naik menjadi ${fmt(s.rls2025, 2)} tahun — setara kelas 3 SMP.</p>
      ${cite(SOURCES.bpsEdu, 2025)}</section>
  </div>`;
}

// ---------------- Kesehatan ----------------
function kesehatanView() {
  const st = DATA.stunting;
  const rows = st.provinces2024
    .map((r) => `<tr><td>${r.name}</td><td>${fmt(r.value, 1)}%</td></tr>`)
    .join('');
  return `
  ${sectionHead('Kesehatan', 'Seberapa panjang warga Indonesia hidup, dan seberapa sehat anak-anaknya tumbuh.')}
  <div class="kpi-grid">
    ${kpi(fmt(DATA.lifeExpectancy.series[2].value, 2) + ' thn', 'Umur harapan hidup', SOURCES.bpsHealth, 2024)}
    ${kpi(fmt(st.series[3].value, 1) + '%', 'Prevalensi stunting balita', SOURCES.ssgi, 2024)}
    ${kpi(fmt(DATA.lifeExpectancy.series[4].value, 2) + ' thn', 'Umur harapan hidup', SOURCES.bpsHealth, 2026)}
    ${kpi('−4,6 pp', 'Penurunan stunting 2021–2024', SOURCES.ssgi, '2021–2024')}
  </div>
  <section class="chart-block" aria-labelledby="uhh-chart-h">
    <h2 id="uhh-chart-h">Umur harapan hidup saat lahir, 2022–2026</h2>
    <canvas id="uhh-chart" data-height="280" role="img"
      aria-label="Grafik garis umur harapan hidup 2022 sampai 2026, naik dari 73,70 menjadi 74,68 tahun"></canvas>
    ${cite(SOURCES.bpsHealth, '2022–2026')}
  </section>
  <div class="two-col">
    <section aria-labelledby="stunt-chart-h"><h2 id="stunt-chart-h">Stunting balita, 2021–2024</h2>
      <canvas id="stunt-chart" data-height="260" role="img"
        aria-label="Grafik garis prevalensi stunting 2021 sampai 2024, turun dari 24,4 persen menjadi 19,8 persen"></canvas>
      ${cite(SOURCES.ssgi, '2021–2024')}
      <p>Target nasional 2024 adalah 14% — belum tercapai, meski trennya turun setiap tahun.</p></section>
    <section aria-labelledby="stunt-prov-h"><h2 id="stunt-prov-h">Stunting tertinggi menurut provinsi, 2024</h2>
      <table class="data-table"><thead><tr><th scope="col">Provinsi</th><th scope="col">Prevalensi</th></tr></thead>
      <tbody>${rows}</tbody></table>
      ${cite(SOURCES.ssgi, 2024)}
      <p>Enam provinsi menyumbang balita stunting terbanyak, dipimpin Jawa Barat
      (638.000 balita).</p>
      ${cite(SOURCES.ssgi, 2024)}</section>
  </div>`;
}

// ---------------- Provinsi ----------------
function provinsiView() {
  const total = DATA.provinces.rows.reduce((a, r) => a + r.pop, 0);
  const rows = DATA.provinces.rows
    .map(
      (r) =>
        `<tr><td>${r.name}</td><td data-v="${r.pop}">${fmt(r.pop, 1)}</td><td data-v="${((r.pop / 281603.8) * 100).toFixed(2)}">${fmt((r.pop / 281603.8) * 100, 2)}%</td><td data-v="${r.density}">${fmt(r.density)}</td></tr>`,
    )
    .join('');
  return `
  ${sectionHead('Perbandingan Provinsi', 'Sepuluh provinsi terpadat Indonesia — jumlah penduduk, pangsa nasional, dan kepadatannya. Klik judul kolom untuk mengurutkan.')}
  <section class="chart-block" aria-labelledby="prov10-chart-h">
    <h2 id="prov10-chart-h">Penduduk 10 provinsi terpadat, 2024 (ribu jiwa)</h2>
    <canvas id="prov10-bars" data-height="330" role="img"
      aria-label="Grafik batang penduduk 10 provinsi terpadat 2024, Jawa Barat tertinggi 50,35 juta jiwa"></canvas>
    ${cite(SOURCES.bpsPop, 2024)}
  </section>
  <section aria-labelledby="prov-tab-h">
    <div class="chart-head"><h2 id="prov-tab-h">Tabel provinsi</h2>
      <label class="ctl">Cari provinsi
        <input id="prov-search" type="search" placeholder="mis. Jawa" aria-label="Cari provinsi"></label></div>
    <table class="data-table sortable" id="prov-table">
      <caption>Penduduk menurut provinsi, 2024 (ribu jiwa). Pangsa dihitung terhadap total nasional 281.603,8 ribu jiwa.</caption>
      <thead><tr>
        <th scope="col"><button class="sort-btn" data-col="0">Provinsi</button></th>
        <th scope="col"><button class="sort-btn" data-col="1">Penduduk (ribu)</button></th>
        <th scope="col"><button class="sort-btn" data-col="2">Pangsa</button></th>
        <th scope="col"><button class="sort-btn" data-col="3">Kepadatan (/km&sup2;)</button></th>
      </tr></thead>
      <tbody>${rows}</tbody>
      <tfoot><tr><td>10 provinsi ini</td><td>${fmt(total, 1)}</td><td>${fmt((total / 281603.8) * 100, 2)}%</td><td>—</td></tr></tfoot>
    </table>
    ${cite(SOURCES.bpsPop, 2024)}
    <p class="empty-msg" id="prov-empty" hidden>Tidak ada provinsi yang cocok dengan pencarian.</p>
  </section>
  <section class="note"><h2>Kenapa hanya 10 provinsi?</h2>
    <p>Indonesia memiliki 38 provinsi. Tabel ini menampilkan 10 provinsi terpadat agar
    mudah dibandingkan; kesepuluh provinsi ini menampung
    ${fmt((total / 281603.8) * 100, 2)}% penduduk Indonesia. Data lengkap 38 provinsi
    tersedia pada publikasi ${SOURCES.bpsPop}.</p></section>`;
}

// ---------------- Sumber ----------------
function sumberView() {
  const items = [
    [SOURCES.bpsPop, 'Jumlah penduduk, laju pertumbuhan, kepadatan, dan penduduk provinsi — Statistik Indonesia 2025/2026 dan Proyeksi Penduduk Interim BPS.'],
    [SOURCES.bpsEcon, 'Pertumbuhan ekonomi, PDB nominal, dan PDB per kapita — Berita Resmi Statistik BPS, 5 Februari 2025 dan 5 Februari 2026.'],
    [SOURCES.bpsPrice, 'Inflasi tahunan — Berita Resmi Statistik BPS, 2 Januari 2025.'],
    [SOURCES.bpsPoverty, 'Tingkat kemiskinan dan rasio gini — Berita Resmi Statistik BPS, Juli 2025 dan 2026.'],
    [SOURCES.bpsLabor, 'TPT, pengangguran, angkatan kerja, dan pekerja informal — Sakernas Agustus 2024 dan Booklet Sakernas Agustus 2024, BPS.'],
    [SOURCES.bpsHdi, 'IPM dan umur harapan hidup — Berita Resmi Statistik BPS, 15 November 2024 dan 5 November 2025/2026.'],
    [SOURCES.bpsEdu, 'Harapan lama sekolah, rata-rata lama sekolah, partisipasi sekolah, dan melek aksara — publikasi IPM dan Statistik Pendidikan BPS, 2024.'],
    [SOURCES.ssgi, 'Prevalensi stunting nasional dan provinsi — Survei Status Gizi Indonesia 2024, Badan Kebijakan Pembangunan Kesehatan, Kemenkes.'],
    [SOURCES.dukcapil, 'Pangsa penduduk Pulau Jawa — Data Kependudukan Bersih Semester I 2024, Ditjen Dukcapil Kemendagri.'],
    [SOURCES.big, 'Luas wilayah dan jumlah pulau — Badan Informasi Geospasial, dikutip BPS 2024.'],
  ];
  const lis = items.map(([s, d]) => `<li><strong>${s}.</strong> ${d}</li>`).join('');
  return `
  ${sectionHead('Sumber Data & Metode', 'Setiap angka di NusaStat bisa dilacak. Berikut daftar lengkap sumbernya, apa yang dikutip dari masing-masing, dan bagaimana kami menampilkannya.')}
  <section aria-labelledby="daftar-h"><h2 id="daftar-h">Daftar sumber</h2>
    <ol class="source-list">${lis}</ol></section>
  <section aria-labelledby="metode-h"><h2 id="metode-h">Metode</h2>
    <ul class="source-list">
      <li><strong>Pemilihan tahun.</strong> Untuk setiap indikator kami memakai rilis terbaru yang terverifikasi saat situs ini dibuat (November 2026). Bila rilis 2025 belum tersedia untuk suatu indikator, kami memakai 2024 dan menuliskannya.</li>
      <li><strong>Pembulatan.</strong> Angka ditampilkan apa adanya dari sumbernya; persentase dihitung dari angka sumber (mis. pangsa provinsi = penduduk provinsi ÷ 281.603,8 ribu jiwa).</li>
      <li><strong>Yang tidak kami tampilkan.</strong> Angka yang hanya muncul di satu sumber tak resmi, atau yang belum bisa diverifikasi ke publikasi aslinya, tidak masuk ke situs ini.</li>
      <li><strong>Pembaruan.</strong> Data di situs ini adalah potret per November 2026. Rilis BPS berikutnya belum tercermin di sini.</li>
    </ul></section>
  <section class="note"><h2>Penafian</h2>
    <p>NusaStat adalah karya independen untuk keperluan informasi dan bukan publikasi
    resmi Badan Pusat Statistik, Kementerian Kesehatan, atau Kementerian Dalam Negeri.
    Untuk data resmi terbaru, kunjungi bps.go.id.</p></section>`;
}

export const VIEWS = {
  '': homeView,
  penduduk: pendudukView,
  ekonomi: ekonomiView,
  kerja: kerjaView,
  pendidikan: pendidikanView,
  kesehatan: kesehatanView,
  provinsi: provinsiView,
  sumber: sumberView,
};

// Draw the canvases of the current view. Called after the HTML is in the DOM.
export function drawCharts() {
  const byId = (id) => document.getElementById(id);
  if (byId('pop-chart')) {
    const range = byId('pop-range')?.value || 'all';
    const series = range === 'recent' ? DATA.population.series.slice(2) : DATA.population.series;
    drawLineChart(byId('pop-chart'), series, { decimals: 2, unit: 'juta jiwa' });
  }
  if (byId('prov-bars')) {
    drawBarChart(
      byId('prov-bars'),
      DATA.provinces.rows.slice(0, 5).map((r) => ({ label: r.name, value: r.pop / 1000 })),
      { decimals: 2, suffix: ' jt' },
    );
  }
  if (byId('econ-chart')) drawEconChart();
  if (byId('tpt-chart')) {
    drawLineChart(byId('tpt-chart'), DATA.unemployment.series, { decimals: 2, unit: 'persen' });
  }
  if (byId('ipm-chart')) {
    drawLineChart(byId('ipm-chart'), DATA.hdi.series, { decimals: 2, unit: 'indeks' });
  }
  if (byId('uhh-chart')) {
    drawLineChart(byId('uhh-chart'), DATA.lifeExpectancy.series, { decimals: 2, unit: 'tahun' });
  }
  if (byId('stunt-chart')) {
    drawLineChart(byId('stunt-chart'), DATA.stunting.series, { decimals: 1, unit: 'persen balita' });
  }
  if (byId('prov10-bars')) {
    drawBarChart(
      byId('prov10-bars'),
      DATA.provinces.rows.map((r) => ({ label: r.name, value: r.pop / 1000 })),
      { decimals: 1, suffix: ' jt' },
    );
  }
}

export function drawEconChart() {
  const canvas = document.getElementById('econ-chart');
  if (!canvas) return;
  const active = document.querySelector('.tab.active');
  const metric = active?.dataset.metric || 'growth';
  const src = document.getElementById('econ-src');
  if (metric === 'inflation') {
    drawLineChart(canvas, DATA.inflation.series, { decimals: 2, unit: 'persen' });
    if (src) src.textContent = 'Sumber: ' + SOURCES.bpsPrice + ', 2020–2024';
    canvas.setAttribute('aria-label', 'Grafik garis inflasi Indonesia 2020 sampai 2024, tertinggi 5,51 persen pada 2022');
  } else if (metric === 'poverty') {
    drawLineChart(canvas, DATA.poverty.series, { decimals: 2, unit: 'persen' });
    if (src) src.textContent = 'Sumber: ' + SOURCES.bpsPoverty + ', Maret 2021–2025';
    canvas.setAttribute('aria-label', 'Grafik garis tingkat kemiskinan Maret 2021 sampai 2025, turun dari 10,14 persen menjadi 8,47 persen');
  } else {
    drawLineChart(canvas, DATA.growth.series, { decimals: 2, unit: 'persen' });
    if (src) src.textContent = 'Sumber: ' + SOURCES.bpsEcon + ', 2020–2025';
    canvas.setAttribute('aria-label', 'Grafik garis pertumbuhan ekonomi Indonesia 2020 sampai 2025');
  }
}

// Wire up the controls of the current view. Called after render.
export function bindView() {
  const range = document.getElementById('pop-range');
  if (range) range.addEventListener('change', drawCharts);

  document.querySelectorAll('.tab').forEach((tab) => {
    tab.addEventListener('click', () => {
      document.querySelectorAll('.tab').forEach((t) => {
        t.classList.remove('active');
        t.setAttribute('aria-selected', 'false');
      });
      tab.classList.add('active');
      tab.setAttribute('aria-selected', 'true');
      drawEconChart();
    });
  });

  const search = document.getElementById('prov-search');
  const table = document.getElementById('prov-table');
  if (search && table) {
    search.addEventListener('input', () => {
      const q = search.value.trim().toLowerCase();
      let visible = 0;
      table.querySelectorAll('tbody tr').forEach((tr) => {
        const hit = tr.cells[0].textContent.toLowerCase().includes(q);
        tr.hidden = !hit;
        if (hit) visible += 1;
      });
      document.getElementById('prov-empty').hidden = visible !== 0;
    });
  }
  if (table) {
    const state = { col: -1, asc: true };
    table.querySelectorAll('.sort-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        const col = Number(btn.dataset.col);
        state.asc = state.col === col ? !state.asc : true;
        state.col = col;
        const tbody = table.querySelector('tbody');
        const rows = [...tbody.querySelectorAll('tr')];
        rows.sort((a, b) => {
          const av = a.cells[col].dataset.v ?? a.cells[col].textContent;
          const bv = b.cells[col].dataset.v ?? b.cells[col].textContent;
          const an = Number(av);
          const bn = Number(bv);
          const cmp = Number.isNaN(an) || Number.isNaN(bn) ? String(av).localeCompare(String(bv), 'id') : an - bn;
          return state.asc ? cmp : -cmp;
        });
        rows.forEach((r) => tbody.appendChild(r));
        table.querySelectorAll('.sort-btn').forEach((b) => b.removeAttribute('data-dir'));
        btn.setAttribute('data-dir', state.asc ? 'naik' : 'turun');
      });
    });
  }
}
