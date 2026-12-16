---
title: "Resources"
layout: default
excerpt: "Reading list, codes, data and tools for students working on neutron stars, dense matter and gravitational waves at NAP Lab, NIT Rourkela."
sitemap: true
permalink: /resources/
---

<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Inter:wght@400;600;700&family=Literata:wght@600&display=swap">

{% assign R = site.data.resources %}
<div class="pr-p rs">

  <header class="pr-p-hero" style="background-image: linear-gradient(180deg, rgba(11,18,34,.35) 0%, rgba(11,18,34,.92) 100%), url('{{ site.url }}{{ site.baseurl }}/images/research/banner.svg');">
    <div class="pr-p-hero-in">
      <h1>Resources</h1>
      <p class="rs-hero-lead">Everything a new student in the group needs to get going: what to read, which codes and data to use, and a few live tools.</p>
      <nav class="rs-jump" aria-label="Jump to section">
        <a href="#start">Start here</a><a href="#reviews">Reviews</a><a href="#books">Books</a><a href="#codes">Codes</a><a href="#data">Data</a><a href="#live">Live alerts</a><a href="#units">Unit converter</a><a href="#tools">Tools</a>
      </nav>
    </div>
  </header>

  <section class="pr-p-wrap" id="start">
    <div class="pr-p-head"><h2>Start here</h2></div>
    <ol class="rs-steps">
      <li><b>Week 1 — read.</b> Lattimer &amp; Prakash (Science 2004) and Özel &amp; Freire (2016) from the review list below, then two or three papers from the group on your topic (<a href="{{ site.url }}{{ site.baseurl }}/publications/">Publications</a>).</li>
      <li><b>Week 1 — set up.</b> Python (NumPy, SciPy, Matplotlib), git, and LaTeX on Overleaf. If any of these are new, work through the Software Carpentry lessons.</li>
      <li><b>Week 2 — first calculation.</b> Take one cold EoS table from CompOSE, solve the TOV equations and reproduce its mass–radius curve and maximum mass. Then add the tidal deformability.</li>
      <li><b>Week 3 — check against data.</b> Overlay your curve on the NICER posterior samples and the GW170817 tidal bound (GWOSC).</li>
      <li><b>Every day.</b> Skim the new listings on arXiv nucl-th and astro-ph.HE, and keep a dated research log of what you ran and why.</li>
    </ol>
  </section>

  <section class="pr-p-wrap" id="reviews">
    <div class="pr-p-head"><h2>Review articles</h2><span class="rs-note">free on arXiv</span></div>
    <div class="rs-grid">
      {% for r in R.reviews %}
      <a class="rs-card" href="https://arxiv.org/abs/{{ r.arxiv }}" target="_blank" rel="noopener">
        <span class="rs-tag">{{ r.ref }}</span>
        <h3>{{ r.title }}</h3>
        <p>{{ r.by }}{% if r.note %} · <b>{{ r.note }}</b>{% endif %}</p>
        <span class="rs-link">arXiv:{{ r.arxiv }} ↗</span>
      </a>
      {% endfor %}
    </div>
  </section>

  <section class="pr-p-wrap" id="books">
    <div class="pr-p-head"><h2>Books</h2><span class="rs-note">check the NIT Rourkela central library first</span></div>
    {% for g in R.books %}
    <h3 class="rs-sub">{{ g.group }}</h3>
    <ul class="rs-books">
      {% for b in g.items %}
      <li>
        <div><b>{{ b.title }}</b> — {{ b.by }} <span class="rs-pub">({{ b.pub }})</span>{% if b.note != "" %}<br><span class="rs-pub">{{ b.note }}</span>{% endif %}</div>
        <a href="https://www.google.com/search?tbm=bks&amp;q={{ b.title | append: ' ' | append: b.by | url_encode }}" target="_blank" rel="noopener">Find ↗</a>
      </li>
      {% endfor %}
    </ul>
    {% endfor %}
  </section>

  <section class="pr-p-wrap" id="codes">
    <div class="pr-p-head"><h2>Community codes</h2><span class="rs-note">public, widely used</span></div>
    <div class="rs-grid">
      {% for c in R.codes %}
      <a class="rs-card" href="{{ c.url }}" target="_blank" rel="noopener">
        <span class="rs-tag">{{ c.tag }}</span>
        <h3>{{ c.name }}</h3>
        <p>{{ c.what }}</p>
        <span class="rs-link">Open ↗</span>
      </a>
      {% endfor %}
    </div>
    <h3 class="rs-sub">From the lab</h3>
    <div class="rs-grid">
      {% for c in site.data.codes %}
      <a class="rs-card rs-own" href="{{ c.url }}" {% unless c.url contains 'mailto:' %}target="_blank" rel="noopener"{% endunless %}>
        <span class="rs-tag">NAP Lab</span>
        <h3>{{ c.title }}</h3>
        <p>{{ c.body }}</p>
        <span class="rs-link">{{ c.label | default: "GitHub ↗" }}</span>
      </a>
      {% endfor %}
    </div>
  </section>

  <section class="pr-p-wrap" id="data">
    <div class="pr-p-head"><h2>Data &amp; databases</h2></div>
    <div class="rs-grid">
      {% for d in R.data %}
      <a class="rs-card" href="{{ d.url }}" target="_blank" rel="noopener">
        <h3>{{ d.name }}</h3>
        <p>{{ d.what }}</p>
        <span class="rs-link">Open ↗</span>
      </a>
      {% endfor %}
    </div>
  </section>

  <section class="pr-p-wrap" id="live">
    <div class="pr-p-head"><h2>Latest significant gravitational-wave alerts</h2><span class="rs-note">live from GraceDB</span></div>
    <div class="rs-gw" id="gwBox"><p class="rs-pub">Loading public alerts…</p></div>
    <p class="rs-pub" style="margin-top:10px">Shows public superevents with false-alarm rate below one per year. Detectors may be between observing runs, in which case the latest alerts are old. Full list on <a href="https://gracedb.ligo.org/" target="_blank" rel="noopener">GraceDB</a>; strain data on <a href="https://gwosc.org/" target="_blank" rel="noopener">GWOSC</a>.</p>
  </section>

  <section class="pr-p-wrap" id="units">
    <div class="pr-p-head"><h2>Unit converter for neutron-star work</h2></div>
    <div class="rs-conv">
      <div class="rs-conv-row">
        <label>Value <input id="cvVal" type="number" value="150" step="any"></label>
        <label>Unit
          <select id="cvUnit">
            <option value="mev">MeV fm⁻³ (energy density / pressure)</option>
            <option value="cgsE">erg cm⁻³ = dyn cm⁻² </option>
            <option value="gcc">g cm⁻³ (mass density, ε/c²)</option>
            <option value="geo">km⁻² (geometric, G = c = 1)</option>
            <option value="n">fm⁻³ (baryon number density)</option>
            <option value="msun">M☉ (mass)</option>
            <option value="km">km (length)</option>
          </select>
        </label>
      </div>
      <table class="rs-conv-out" id="cvOut" aria-live="polite"></table>
      <p class="rs-pub">Constants: 1 MeV = 1.602176634×10⁻⁶ erg; c = 2.99792458×10¹⁰ cm s⁻¹; G = 6.6743×10⁻⁸ cgs; GM☉/c² = 1.476625 km; n₀ = 0.16 fm⁻³, m<sub>n</sub> = 939.565 MeV.</p>
    </div>
  </section>

  <section class="pr-p-wrap" id="tools">
    <div class="pr-p-head"><h2>Everyday tools</h2></div>
    <div class="rs-pills">
      {% for t in R.tools %}<a href="{{ t.url }}" target="_blank" rel="noopener">{{ t.name }} ↗</a>{% endfor %}
    </div>
    <p class="rs-pub" style="margin-top:18px">Something missing or a broken link? <a href="mailto:kumarbh@nitrkl.ac.in?subject=Resources%20page">Tell us</a>.</p>
  </section>

</div>

<script>
(function () {
  /* ---------- unit converter ---------- */
  var MEV = 1.602176634e-6, C = 2.99792458e10, G = 6.6743e-8, KM = 1e5, MSUN_KM = 1.476625, MN = 939.565;
  var MEVFM3_CGS = MEV * 1e39;               /* 1 MeV fm^-3 in erg cm^-3 */
  var GEO = G / Math.pow(C, 4) * KM * KM;    /* erg cm^-3 -> km^-2 */
  function fmt(x) { if (!isFinite(x)) return '—'; var a = Math.abs(x); return (a !== 0 && (a < 1e-3 || a >= 1e5)) ? x.toExponential(4).replace(/e\+?/, ' × 10^') : (+x.toPrecision(6)).toString(); }
  function run() {
    var v = parseFloat(document.getElementById('cvVal').value), u = document.getElementById('cvUnit').value, rows = [];
    if (isNaN(v)) { document.getElementById('cvOut').innerHTML = ''; return; }
    if (u === 'msun' || u === 'km') {
      var km = u === 'msun' ? v * MSUN_KM : v;
      rows = [['Mass (M☉)', fmt(km / MSUN_KM)], ['Geometric length GM/c² (km)', fmt(km)], ['Mass (g)', fmt(km / MSUN_KM * 1.98847e33)]];
    } else if (u === 'n') {
      rows = [['n (fm⁻³)', fmt(v)], ['n / n₀', fmt(v / 0.16)], ['Rest-mass density m_n n (g cm⁻³)', fmt(v * MN * MEVFM3_CGS / (C * C))]];
    } else {
      var cgs = u === 'mev' ? v * MEVFM3_CGS : u === 'cgsE' ? v : u === 'gcc' ? v * C * C : v / GEO;
      rows = [['MeV fm⁻³', fmt(cgs / MEVFM3_CGS)], ['erg cm⁻³ (dyn cm⁻²)', fmt(cgs)], ['g cm⁻³ (÷ c²)', fmt(cgs / (C * C))], ['km⁻² (G = c = 1)', fmt(cgs * GEO)]];
    }
    document.getElementById('cvOut').innerHTML = rows.map(function (r) { return '<tr><th>' + r[0] + '</th><td>' + r[1] + '</td></tr>'; }).join('');
  }
  document.getElementById('cvVal').addEventListener('input', run);
  document.getElementById('cvUnit').addEventListener('change', run);
  run();

  /* ---------- GraceDB public alerts ---------- */
  var box = document.getElementById('gwBox');
  var url = 'https://gracedb.ligo.org/api/superevents/?format=json&count=8&query=' + encodeURIComponent('category: Production far < 3.17e-8');
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  var ctl = window.AbortController ? new AbortController() : null, t = ctl ? setTimeout(function () { ctl.abort(); }, 12000) : null;
  fetch(url, ctl ? { signal: ctl.signal } : {}).then(function (r) { if (!r.ok) throw 0; return r.json(); }).then(function (j) {
    if (t) clearTimeout(t);
    var ev = (j.superevents || []);
    if (!ev.length) throw 0;
    box.innerHTML = '<ul class="rs-gw-list">' + ev.map(function (e) {
      var far = e.far ? (1 / (e.far * 3.15576e7)) : null, grp = (e.preferred_event_data || {}).group || '';
      return '<li><a href="https://gracedb.ligo.org/superevents/' + esc(e.superevent_id) + '/view/" target="_blank" rel="noopener"><b>' + esc(e.superevent_id) + '</b></a>' +
        '<span>' + esc(String(e.created || '').slice(0, 10)) + '</span><span>' + esc(grp) + '</span>' +
        '<span>' + (far ? 'FAR ≈ 1 per ' + (far >= 1e4 ? far.toExponential(1) : Math.round(far)) + ' yr' : '') + '</span></li>';
    }).join('') + '</ul>';
  }).catch(function () {
    if (t) clearTimeout(t);
    box.innerHTML = '<p class="rs-pub">Could not load alerts from your browser right now. See the <a href="https://gracedb.ligo.org/" target="_blank" rel="noopener">GraceDB public alerts page ↗</a>.</p>';
  });
})();
</script>
