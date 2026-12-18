---
title: "Publications"
layout: default
excerpt: "NAP Lab publications — neutron stars, dark matter, gravitational waves, nuclear EoS"
sitemap: true
permalink: /publications/
---

<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Inter:wght@400;600;700&family=Literata:wght@600&display=swap">

{% assign all_bk = site.data.papers | where: "bk", true %}
{% assign pubd = all_bk | where: "preprint", false %}
{% assign pres = all_bk | where: "preprint", true %}
{% assign leads = all_bk | where: "lead", true %}

<div class="pr-p">

  <header class="pr-p-hero" style="background-image: linear-gradient(180deg, rgba(11,18,34,.35) 0%, rgba(11,18,34,.92) 100%), url('{{ site.url }}{{ site.baseurl }}/images/research/banner.svg');">
    <div class="pr-p-hero-in">
      <h1>Publications</h1>
      <div class="pr-p-hero-row">
        <div class="pr-p-stats">
          <div><b>{{ all_bk.size }}</b><span><strong>papers</strong>{{ pubd.size }} published · {{ pres.size }} preprints</span></div>
          <div><b>{{ leads.size }}</b><span><strong>lead or corresponding author</strong>marked ★ below</span></div>
          <div><b>20</b><span><strong>h-index</strong>~1700 citations, INSPIRE-HEP</span></div>
        </div>
        <div class="pr-p-ext">
          <a href="https://scholar.google.com/citations?user=4498IKgAAAAJ&amp;hl=en" target="_blank" rel="noopener">Google Scholar <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 3h4v4M13 3L7 9M6 4H4a1 1 0 0 0-1 1v7a1 1 0 0 0 1 1h7a1 1 0 0 0 1-1v-2"/></svg></a>
          <a href="https://inspirehep.net/literature?q=a%20Kumar%2C%20Bharat%20and%20aff%20NIT%20Rourkela" target="_blank" rel="noopener">INSPIRE-HEP <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 3h4v4M13 3L7 9M6 4H4a1 1 0 0 0-1 1v7a1 1 0 0 0 1 1h7a1 1 0 0 0 1-1v-2"/></svg></a>
          <a href="https://arxiv.org/a/kumar_b_1" target="_blank" rel="noopener">arXiv <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 3h4v4M13 3L7 9M6 4H4a1 1 0 0 0-1 1v7a1 1 0 0 0 1 1h7a1 1 0 0 0 1-1v-2"/></svg></a>
        </div>
      </div>
    </div>
  </header>

  <section class="pr-p-wrap pr-st" id="stats" aria-label="Publication statistics">
    <div class="pr-p-head"><h2>Research stats</h2></div>
    {% assign yrs = all_bk | group_by: "year" | sort: "name" %}
    {% assign yrs_max = yrs | sort: "size" | last %}
    {% assign allau = all_bk | map: "authors" | join: "|" | split: "|" | uniq %}
    {% assign first_year = yrs | first %}
    {% assign last_year = yrs | last %}
    {% assign span = last_year.name | minus: first_year.name | plus: 1 %}
    <div class="pr-st-cards">
      <div><b>{{ pubd.size }}</b><span>Published</span></div>
      <div><b>{{ pres.size }}</b><span>Preprints</span></div>
      <div><b>{{ leads.size }}</b><span>Lead / corresponding</span></div>
      <div><b>20</b><span>h-index</span></div>
      <div><b>{{ span }}</b><span>Years active</span></div>
      <div><b>{{ allau.size | minus: 1 }}</b><span>Co-authors</span></div>
    </div>
    <div class="pr-st-grid">
      <div class="pr-st-panel">
        <h3>Publications / year <small>{{ all_bk.size }} total</small></h3>
        <div class="pr-st-bars" role="img" aria-label="Number of papers per year">
          {% for y in yrs %}
          <div class="pr-st-col"><i>{{ y.size }}</i><span style="height: {{ y.size | times: 100 | divided_by: yrs_max.size }}%"></span><em>{{ y.name }}</em></div>
          {% endfor %}
        </div>
      </div>
      <div class="pr-st-panel">
        <h3>Papers by topic <small>a paper can have several</small></h3>
        <div class="pr-st-hbars">
          {% assign tdefs = "eos|Equation of state,osc|NS oscillations,dm|Dark matter,exo|Exotic matter,mg|Modified gravity,gw|GW &amp; multi-messenger,nuc|Nuclear structure" | split: "," %}
          {% for d in tdefs %}
          {% assign kv = d | split: "|" %}
          {% assign tsel = all_bk | where_exp: "p", "p.tags contains kv[0]" %}
          <a class="pr-st-row" href="#papers" data-topic="{{ kv[0] }}"><span>{{ kv[1] }}</span><span class="pr-st-track"><span style="width: {{ tsel.size | times: 100 | divided_by: all_bk.size }}%"></span></span><b>{{ tsel.size }}</b></a>
          {% endfor %}
        </div>
      </div>
    </div>
    <p class="pr-st-note">Counts come from this site's publication list. Citation metrics: <a href="https://inspirehep.net/literature?q=a%20Kumar%2C%20Bharat%20and%20aff%20NIT%20Rourkela" target="_blank" rel="noopener">INSPIRE-HEP</a> · <a href="https://scholar.google.com/citations?user=4498IKgAAAAJ&amp;hl=en" target="_blank" rel="noopener">Google Scholar</a>.</p>
  </section>

  <section class="pr-p-wrap" id="papers">
    <div class="pr-p-head">
      <h2>Papers</h2>
      <a class="pr-p-more" href="{{ site.url }}{{ site.baseurl }}/research/">Research topics <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 8h10M9 4l4 4-4 4"/></svg></a>
    </div>

    <div class="pr-p-chips" id="ppChips" role="group" aria-label="Filter papers by topic">
      <button type="button" data-f="all" aria-pressed="true"><span>All</span><i>{{ site.data.papers.size }}</i></button>
      {% assign defs = "eos|Equation of state,osc|Neutron-star oscillations,dm|Dark matter,exo|Exotic matter,mg|Modified gravity,gw|GW &amp; multi-messenger,nuc|Nuclear structure,pre|Preprints" | split: "," %}
      {% for d in defs %}
        {% assign kv = d | split: "|" %}
        {% assign sel = site.data.papers | where_exp: "p", "p.tags contains kv[0]" %}
        <button type="button" data-f="{{ kv[0] }}" aria-pressed="false"><span>{{ kv[1] }}</span><i>{{ sel.size }}</i></button>
      {% endfor %}
    </div>

    <div class="pr-p-tools">
      <label class="pr-p-search"><span class="pr-p-sr">Search papers</span>
        <input type="search" id="ppSearch" placeholder="Search title, author, journal…" autocomplete="off">
      </label>
      <span class="pr-p-count" id="ppCount" aria-live="polite"></span>
    </div>

    <div class="pr-p-list" id="ppList">
      {% assign prev_year = "" %}{% assign yr_n = 0 %}
      {% for p in site.data.papers %}
      {% if p.year == prev_year %}{% assign yr_n = yr_n | plus: 1 %}{% else %}{% assign yr_n = 1 %}{% assign prev_year = p.year %}<h3 class="pr-p-yearhead" data-y="{{ p.year }}" id="y{{ p.year }}">{{ p.year }}</h3>{% endif %}
      <article class="pr-p-item" data-y="{{ p.year }}" data-a="{{ p.tags | join: ' ' }}">
        <span class="pr-p-year">({{ yr_n }})</span>
        <div class="pr-p-body">
          <h3>{{ p.title }}</h3>
          <div class="pr-p-meta">
            {% if p.preprint %}<span class="pr-p-badge pre">Preprint</span>{% else %}{% if p.doi != "" %}<a class="pr-p-badge jr" href="https://doi.org/{{ p.doi }}" target="_blank" rel="noopener">{{ p.journal }}</a>{% elsif p.arxiv != "" %}<a class="pr-p-badge jr" href="https://arxiv.org/abs/{{ p.arxiv }}" target="_blank" rel="noopener">{{ p.journal }}</a>{% else %}<span class="pr-p-badge jr">{{ p.journal }}</span>{% endif %}{% endif %}
            {% if p.arxiv != "" %}<a class="pr-p-badge ax" href="https://arxiv.org/abs/{{ p.arxiv }}" target="_blank" rel="noopener">arXiv:{{ p.arxiv }}</a>{% endif %}
            {% if p.pdf != "" %}<a class="pr-p-badge pdf" href="{{ p.pdf }}" target="_blank" rel="noopener">PDF</a>{% endif %}
            <span class="pr-p-au">{% for a in p.authors %}{% if a == "Bharat Kumar" %}<b>{{ a }}</b>{% else %}{{ a }}{% endif %}{% unless forloop.last %}, {% endunless %}{% endfor %}{% if p.lead %} <em class="pr-p-star" title="Lead or corresponding author">★</em>{% endif %}</span>
          </div>
        </div>
      </article>
      {% endfor %}
      <p class="pr-p-empty" id="ppEmpty" hidden>No papers match this filter.</p>
    </div>
  </section>

  <section class="pr-p-figs" aria-label="Selected paper figures">
    <div class="pr-p-wrap">
      <div class="pr-p-head"><h2>Selected results</h2></div>
      <p class="pr-p-lead">Figures taken directly from NAP Lab publications. Follow the citation under each one to open the paper.</p>
      <div class="obs-grid paper-fig-grid">
        {% for fig in site.data.paper_figures %}
        <figure class="obs-card paper-fig-card">
          <div class="paper-fig-img"><img src="{{ site.url }}{{ site.baseurl }}{{ fig.image }}" alt="{{ fig.alt }}" loading="lazy"></div>
          <figcaption>
            <strong>{{ fig.title }}</strong>
            <a class="paper-fig-link" href="{{ fig.url }}" target="_blank" rel="noopener">{{ fig.citation }} ↗</a>
          </figcaption>
        </figure>
        {% endfor %}
      </div>
    </div>
  </section>

</div>

<script>
(function () {
  var chips = document.getElementById('ppChips'), list = document.getElementById('ppList');
  if (!chips || !list) return;
  var items = Array.prototype.slice.call(list.querySelectorAll('.pr-p-item'));
  items.forEach(function (it) { it.dataset.text = it.textContent.toLowerCase().replace(/\s+/g, ' '); });
  var state = { f: 'all', q: '' };
  function apply() {
    var shown = 0;
    items.forEach(function (it) {
      var okF = state.f === 'all' || (' ' + it.dataset.a + ' ').indexOf(' ' + state.f + ' ') > -1;
      var ok = okF && (!state.q || it.dataset.text.indexOf(state.q) > -1);
      it.hidden = !ok; if (ok) shown++;
    });
    list.querySelectorAll('.pr-p-yearhead').forEach(function (h) {
      h.hidden = !items.some(function (it) { return it.dataset.y === h.dataset.y && !it.hidden; });
    });
    document.getElementById('ppCount').textContent = shown + ' of ' + items.length;
    document.getElementById('ppEmpty').hidden = shown > 0;
    chips.querySelectorAll('button').forEach(function (b) { b.setAttribute('aria-pressed', b.dataset.f === state.f ? 'true' : 'false'); });
  }
  chips.addEventListener('click', function (e) {
    var b = e.target.closest('button[data-f]'); if (!b) return;
    state.f = (b.dataset.f !== 'all' && state.f === b.dataset.f) ? 'all' : b.dataset.f; apply();   /* second click clears */
  });
  var hm = /^#t=([a-z]+)$/.exec(location.hash || '');
  if (hm && chips.querySelector('button[data-f="' + hm[1] + '"]')) state.f = hm[1];
  document.querySelectorAll('.pr-st-row[data-topic]').forEach(function (a) {
    a.addEventListener('click', function () { state.f = a.dataset.topic; apply(); });
  });
  document.getElementById('ppSearch').addEventListener('input', function () { state.q = this.value.trim().toLowerCase(); apply(); });
  apply();
})();
</script>
