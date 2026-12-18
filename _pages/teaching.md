---
title: "Teaching"
layout: default
excerpt: "Teaching activities of Dr. Bharat Kumar at NIT Rourkela — courses, lectures, invited talks and student supervision"
sitemap: true
permalink: /teaching/
---

{% assign lec_pdfs = site.static_files | where_exp: "f", "f.path contains '/downloads/lectures/'" | where_exp: "f", "f.extname == '.pdf'" %}

<div class="teaching-surface">
<div class="page-hero">
  <div class="page-hero-inner">
    <span class="eyebrow">Education</span>
    <h1>Teaching</h1>
    <p>
      Courses taught by Dr. Bharat Kumar at the Department of Physics &amp; Astronomy, NIT Rourkela,
      from mathematical physics and quantum mechanics to nuclear physics and quantum field theory, plus invited lectures and student supervision.
    </p>
    <div class="ev-hero-stats" aria-label="Teaching at a glance">
      <div><b>10</b><span>Courses</span></div>
      <div><b>7 · 3</b><span>Theory · Lab</span></div>
      <div><b>{{ lec_pdfs.size }}</b><span>Lecture PDFs</span></div>
      <div><b>7</b><span>Invited talks</span></div>
    </div>
    <nav class="tch-jump" aria-label="On this page">
      <a href="#courses">Courses</a>
      <a href="#course-pages">Course pages</a>
      <a href="#talks">Invited talks</a>
      <a href="#supervision">Supervision</a>
    </nav>
  </div>
</div>

<div class="section">

  <!-- COURSES -->
  <div class="section-header" id="courses">
    <span class="eyebrow">Courses taught</span>
    <h2 class="section-title">Courses at NIT Rourkela</h2>
  </div>

  <p class="section-lead" style="margin-bottom:20px;">
    As listed on the <a href="https://www.nitrkl.ac.in/PH/~kumarbh/" target="_blank" rel="noopener">NIT Rourkela faculty profile ↗</a>.
  </p>

  <div class="lf-toolbar tch-toolbar">
    <div class="lf-filters" role="group" aria-label="Filter courses" id="tchFilters">
      <button type="button" data-f="all" aria-pressed="true">All</button>
      <button type="button" data-f="th" aria-pressed="false">Theory</button>
      <button type="button" data-f="pr" aria-pressed="false">Practical</button>
    </div>
  </div>

  <div class="tch-grid" id="tchGrid">

    <article class="tch-card tch-card-feature" data-tags="th">
      <div class="tch-card-top">
        <span class="tch-chip">Theory</span>
      </div>
      <h3>Nuclear &amp; Particle Physics</h3>
      <div class="tch-links">
        <a class="btn btn-primary" href="{{ site.url }}{{ site.baseurl }}/teaching/nuclear-physics/">Course homepage →</a>
        <a href="{{ site.url }}{{ site.baseurl }}/teaching/nuclear-physics/#lectures">Lectures</a>
        <a href="{{ site.url }}{{ site.baseurl }}/teaching/nuclear-physics/#assignments">Assignments</a>
      </div>
    </article>

    <article class="tch-card" data-tags="th">
      <div class="tch-card-top">
        <span class="tch-chip">Theory</span>
      </div>
      <h3>Quantum Field Theory</h3>
    </article>

    <article class="tch-card" data-tags="th">
      <div class="tch-card-top">
        <span class="tch-chip">Theory</span>
      </div>
      <h3>Quantum Mechanics - II</h3>
    </article>

    <article class="tch-card" data-tags="th">
      <div class="tch-card-top">
        <span class="tch-chip">Theory</span>
      </div>
      <h3>Atomic &amp; Molecular Physics</h3>
    </article>

    <article class="tch-card" data-tags="th">
      <div class="tch-card-top">
        <span class="tch-chip">Theory</span>
      </div>
      <h3>Basic Mathematical Physics</h3>
    </article>

    <article class="tch-card" data-tags="th">
      <div class="tch-card-top">
        <span class="tch-chip">Theory</span>
      </div>
      <h3>Electrostatics &amp; Magnetostatics</h3>
    </article>

    <article class="tch-card" data-tags="th">
      <div class="tch-card-top">
        <span class="tch-chip">Theory</span>
      </div>
      <h3>Physics - II</h3>
    </article>

    <article class="tch-card" data-tags="pr">
      <div class="tch-card-top">
        <span class="tch-chip">Practical</span>
      </div>
      <h3>Computational Physics Laboratory</h3>
    </article>

    <article class="tch-card" data-tags="pr">
      <div class="tch-card-top">
        <span class="tch-chip">Practical</span>
      </div>
      <h3>Computer Programming Laboratory</h3>
    </article>

    <article class="tch-card" data-tags="pr">
      <div class="tch-card-top">
        <span class="tch-chip">Practical</span>
      </div>
      <h3>Physics Laboratory</h3>
    </article>

  </div>
  <p class="lf-empty" id="tchEmpty" hidden>No courses match this filter.</p>

  <hr class="divider" style="margin:3rem 0 2.5rem;">

  <!-- COURSE PAGES -->
  <div class="section-header" id="course-pages">
    <span class="eyebrow">Course materials</span>
    <h2 class="section-title">Course homepages</h2>
  </div>

  <p class="section-lead" style="margin-bottom:20px;">
    Dedicated pages with lectures, assignments and resources, structured like a standard course site.
  </p>

  <div class="join-banner" style="margin-bottom:3rem;">
    <div class="join-banner-text">
      <p>Nuclear &amp; Particle Physics</p>
      <span>PH 5202 / PH 5001 · lectures &amp; full notes password-protected · assignments open</span>
    </div>
    <div style="display:flex;gap:10px;flex-wrap:wrap;">
      <a class="btn btn-primary" href="{{ site.url }}{{ site.baseurl }}/teaching/nuclear-physics/">Open course page →</a>
      <a class="btn btn-secondary" href="{{ site.url }}{{ site.baseurl }}/teaching/nuclear-physics/#lectures">Lectures</a>
      <a class="btn btn-secondary" href="{{ site.url }}{{ site.baseurl }}/teaching/nuclear-physics/#assignments">Assignments</a>
    </div>
  </div>

  <hr class="divider" style="margin-bottom:2.5rem;">

  <!-- INVITED TALKS -->
  <div class="section-header" id="talks">
    <span class="eyebrow">Talks</span>
    <h2 class="section-title">Invited talks</h2>
  </div>

  <ol class="tch-talks">
    <li>
      <span class="tch-year">2026</span>
      <div><span class="tch-kind">Invited talk</span>
        <p><em>Discussion Meeting “Theory of Tidal Deformation: From Nuclear Theory to Gravitational Wave Observations”, ICTS-TIFR, Bengaluru.</em><br>
        Talk: <em>“The Structure of PSR J0737-3039A: Imprints of Tidal Deformability and Nuclear Theory.”</em>
        <a href="https://www.youtube.com/watch?v=2O5M4CN6-NU" target="_blank" rel="noopener">Watch on YouTube ↗</a></p></div>
    </li>
    <li>
      <span class="tch-year">2020</span>
      <div><span class="tch-kind">Invited talk</span>
        <p><em>Physical Research Laboratory, Ahmedabad (27 Feb 2020).</em><br>
        Talk: <em>“Constraints on the moment of inertia of neutron stars/pulsars from GW170817.”</em></p></div>
    </li>
    <li>
      <span class="tch-year">2019</span>
      <div><span class="tch-kind">Invited talk</span>
        <p><em>Kyungpook National University, Daegu, South Korea (24 Sep 2019).</em><br>
        Talk: <em>“Relativistic models (G3 and IOPB-I) of the neutron-star matter equation of state.”</em></p></div>
    </li>
    <li>
      <span class="tch-year">2019</span>
      <div><span class="tch-kind">Invited talk</span>
        <p><em>Sado2019 — 5th Workshop on Many-Body Correlations in Microscopic Nuclear Models, Niigata, Japan (5–6 Sep 2019).</em><br>
        Talk: <em>“Neutron star astrophysics from gravitational waves and nuclear theory.”</em></p></div>
    </li>
    <li>
      <span class="tch-year">2019</span>
      <div><span class="tch-kind">Invited seminar</span>
        <p><em>Center for Computational Sciences, University of Tsukuba, Japan.</em><br>
        Talk: <em>“Implications of nuclear interaction for nuclear structure and astrophysics within the relativistic mean-field model.”</em></p></div>
    </li>
    <li>
      <span class="tch-year">—</span>
      <div><span class="tch-kind">Invited talk</span>
        <p><em>Tsukuba-CCS Workshop on “Microscopic Theories of Nuclear Structure and Dynamics”, University of Tsukuba, Japan.</em><br>
        Talk: <em>“New relativistic effective interaction for finite nuclei, infinite nuclear matter and neutron stars.”</em></p></div>
    </li>
    <li>
      <span class="tch-year">—</span>
      <div><span class="tch-kind">Invited talk</span>
        <p><em>International Centre for Theoretical Sciences (ICTS-TIFR), Bengaluru.</em><br>
        Talk: <em>“New relativistic effective interaction for finite nuclei, infinite nuclear matter and neutron stars.”</em></p></div>
    </li>
  </ol>

  <hr class="divider" style="margin:2.5rem 0;">

  <!-- SUPERVISION -->
  <div class="section-header" id="supervision">
    <span class="eyebrow">Graduate Supervision</span>
    <h2 class="section-title">PhD &amp; thesis supervision</h2>
  </div>

  <p class="section-lead" style="margin-bottom:24px;">
    Dr. Kumar currently supervises two doctoral students at NIT Rourkela, with additional M.Sc./IM.Sc. thesis students each year.
    Students work on computational astrophysics, nuclear theory and gravitational-wave physics.
    For supervision inquiries please see the <a href="{{ site.url }}{{ site.baseurl }}/vacancies">Openings page →</a>
  </p>

  <div class="tch-people">
    <div class="tch-person">
      <span class="tag">Ongoing PhD</span>
      <h4>Probit J. Kalita</h4>
      <p>Delta-baryons, exotic composition, and non-radial oscillations of neutron stars.</p>
    </div>
    <div class="tch-person">
      <span class="tag">Ongoing PhD</span>
      <h4>Subha Mitra</h4>
      <p>Joined August 2026. M.Sc., University of Calcutta.</p>
    </div>
    <a class="tch-person tch-person-cta" href="{{ site.url }}{{ site.baseurl }}/vacancies">
      <span class="tag">Join the lab</span>
      <h4>Interested in working with us?</h4>
      <p>See current openings for PhD, project and thesis students →</p>
    </a>
  </div>

</div>
</div>

<script>
(function () {
  var box = document.getElementById('tchFilters'), grid = document.getElementById('tchGrid');
  if (!box || !grid) return;
  var cards = Array.prototype.slice.call(grid.querySelectorAll('.tch-card')), empty = document.getElementById('tchEmpty');
  box.addEventListener('click', function (e) {
    var b = e.target.closest('button[data-f]'); if (!b) return;
    var f = b.getAttribute('data-f'), shown = 0;
    box.querySelectorAll('button').forEach(function (x) { x.setAttribute('aria-pressed', x === b ? 'true' : 'false'); });
    cards.forEach(function (c) {
      var ok = f === 'all' || (' ' + c.getAttribute('data-tags') + ' ').indexOf(' ' + f + ' ') > -1;
      c.hidden = !ok; if (ok) shown++;
    });
    empty.hidden = shown > 0;
  });
})();
</script>
