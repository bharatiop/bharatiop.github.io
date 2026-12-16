---
title: "Research"
layout: default
excerpt: "Research areas of NAP Lab — neutron stars, gravitational waves, dark matter, equation of state"
sitemap: true
permalink: /research/
---

<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Inter:wght@400;600;700&family=Literata:wght@600&display=swap">

<div class="pr-r">

  <header class="pr-r-strip" style="background-image: url('{{ site.url }}{{ site.baseurl }}/images/research/banner.svg');" role="img" aria-label="Illustration of a neutron star with beams and a gravitational wave"></header>

  <section class="pr-r-wrap" id="topics">
    <div class="pr-r-head">
      <div>
        <p class="pr-r-eyebrow">What we work on</p>
        <h1>Research</h1>
      </div>
      <a class="pr-r-more" href="{{ site.url }}{{ site.baseurl }}/publications/">All papers <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 8h10M9 4l4 4-4 4"/></svg></a>
    </div>

    <p class="pr-r-lead">
      The same nuclear force that binds a nucleus also holds up a neutron star. We build nuclear models,
      put them inside general-relativistic stars, and test them against gravitational waves, pulsar timing
      and X-ray data. Lately we also use neutron stars to hunt for physics beyond the Standard Model.
    </p>

    {% assign bk_all = site.data.papers | where: "bk", true %}
    {% assign bk_new = bk_all | where_exp: "q", "q.year == 2026" %}
    <div class="pr-r-stats">
      <div><b>{{ bk_all.size }}</b><span>papers since 2015</span></div>
      <div><b>{{ bk_new.size }}</b><span>in 2026</span></div>
      <div><b>{{ site.data.research_tiles.size }}</b><span>research directions</span></div>
    </div>

    <div class="pr-r-areas" id="rsAreas" role="group" aria-label="Filter by area">
      <span class="pr-r-areas-label">Main areas</span>
      <button type="button" data-f="eos" aria-pressed="false">Equation of state</button>
      <button type="button" data-f="osc" aria-pressed="false">Neutron-star oscillations</button>
      <button type="button" data-f="gw" aria-pressed="false">Gravitational waves</button>
      <button type="button" data-f="dm" aria-pressed="false">Dark matter</button>
      <button type="button" data-f="exo" aria-pressed="false">Exotic matter</button>
      <button type="button" data-f="therm" aria-pressed="false">Hot matter</button>
      <button type="button" data-f="mg" aria-pressed="false">Modified gravity</button>
      <button type="button" data-f="np" aria-pressed="false">New physics</button>
      <button type="button" data-f="mm" aria-pressed="false">Multi-messenger</button>
    </div>

    <div class="pr-r-tiles" id="rsTiles">
      {% for t in site.data.research_tiles %}
      <article class="pr-r-tile{% if t.areas contains 'gw' or t.areas contains 'osc' %} is-gw{% endif %}" data-a="{{ t.areas }}">
        <img class="pr-r-thumb" src="{{ site.url }}{{ site.baseurl }}/images/research/{{ t.slug }}.svg" alt="" loading="lazy">
        <h2>{{ t.title }}</h2>
        <p>{{ t.body }}</p>
        {% assign is_new = false %}{% for p in t.papers %}{% if p.venue contains '2026' %}{% assign is_new = true %}{% endif %}{% endfor %}
        {% if is_new %}<span class="pr-r-new">New in 2026</span>{% endif %}
        <div class="pr-r-pp"><b>{% if t.papers.size > 1 %}Key papers{% else %}Key paper{% endif %}</b>
          {% for p in t.papers %}<span class="pr-r-nw"><a href="{{ p.url }}" target="_blank" rel="noopener">{{ p.label }}</a> ({{ p.venue }})</span>{% unless forloop.last %}, {% endunless %}{% endfor %}
        </div>
        {% assign tagged = site.data.papers | where_exp: "q", "q.tags contains t.pubtag" %}
        {% case t.pubtag %}{% when 'eos' %}{% assign tl = 'equation-of-state' %}{% when 'osc' %}{% assign tl = 'oscillation' %}{% when 'dm' %}{% assign tl = 'dark-matter' %}{% when 'exo' %}{% assign tl = 'exotic-matter' %}{% when 'mg' %}{% assign tl = 'modified-gravity' %}{% when 'gw' %}{% assign tl = 'GW &amp; multi-messenger' %}{% else %}{% assign tl = '' %}{% endcase %}
        <a class="pr-r-all" href="{{ site.url }}{{ site.baseurl }}/publications/#t={{ t.pubtag }}">All {{ tagged.size }} {{ tl }} papers →</a>
      </article>
      {% endfor %}
    </div>
  </section>

  <section class="pr-r-wrap pr-r-band" id="methods" aria-label="Methods">
    <div class="pr-r-head"><div><p class="pr-r-eyebrow">How we work</p><h2 class="pr-r-h2">Methods</h2></div></div>
    <div class="pr-r-methods">
      <div>
        <h3>Nuclear theory</h3>
        <p>Relativistic mean-field and Skyrme models; our own effective interactions (IOPB-I, G3, NITR, NITR-I) fitted to nuclear masses, radii and neutron skins.</p>
      </div>
      <div>
        <h3>Relativistic stars</h3>
        <p>TOV structure, rotation, tides and moment of inertia; radial and non-radial (f-, p-, g-mode) perturbations in the Cowling approximation and full GR; two-fluid stars.</p>
      </div>
      <div>
        <h3>Inference</h3>
        <p>Bayesian inference and MCMC against NICER, GW170817 and pulsar masses; nonparametric EoS representations; machine-learning-assisted parameter estimation.</p>
      </div>
    </div>
    <p class="pr-r-note">Codes and data we use are listed on the <a href="{{ site.url }}{{ site.baseurl }}/resources#codes">Resources page</a>.</p>
  </section>

  <section class="pr-r-wrap" id="funding" aria-label="Funding and joining">
    <div class="pr-r-two">
      <div class="pr-r-box">
        <p class="pr-r-eyebrow">Funding</p>
        <h3>Physics of Neutron Stars: Constraints from Finite Nuclei to Gravitational Waves</h3>
        <p>SERB Core Research Grant CRG/2021/000101, 2022–2025. PI: Bharat Kumar; Co-PI: Prof. B. K. Agrawal (SINP, Kolkata).</p>
      </div>
      <div class="pr-r-box">
        <p class="pr-r-eyebrow">Work with us</p>
        <h3>Want to work on one of these?</h3>
        <p>PhD, postdoc and M.Sc. projects are possible in every direction above. Write with a few lines on which one interests you.</p>
        <p><a href="{{ site.url }}{{ site.baseurl }}/vacancies">Openings</a> · <a href="mailto:kumarbh@nitrkl.ac.in?subject=Research%20at%20NAP%20Lab">kumarbh@nitrkl.ac.in</a></p>
      </div>
    </div>
  </section>

</div>

<script>
(function () {
  var box = document.getElementById('rsAreas'), grid = document.getElementById('rsTiles');
  if (!box || !grid) return;
  var tiles = grid.querySelectorAll('.pr-r-tile');
  function show(f) {
    box.querySelectorAll('button').forEach(function (b) { b.setAttribute('aria-pressed', b.getAttribute('data-f') === f ? 'true' : 'false'); });
    tiles.forEach(function (t) { t.hidden = !(!f || (' ' + t.getAttribute('data-a') + ' ').indexOf(' ' + f + ' ') > -1); });
  }
  box.addEventListener('click', function (e) {
    var b = e.target.closest('button[data-f]'); if (!b) return;
    show(b.getAttribute('aria-pressed') === 'true' ? null : b.getAttribute('data-f'));   /* second click clears */
  });
})();
</script>
