/* Live Field Intelligence — arXiv API (newest first) + INSPIRE HEP + daily snapshot. No invented papers. */
(function () {
  var PAPER_Q = 't "neutron star" or t "neutron stars" or t "compact star" or t pulsar or t magnetar or t kilonova or t "dense matter" or t "equation of state" or (t "dark matter" and t star) or (t "gravitational wave" and t neutron)';
  /* Title must be about neutron stars, dense matter, dark matter in stars, or NS gravitational waves. */
  var TITLE_REL = /neutron[- ]stars?|proto-?neutron|compact[- ]stars?|pulsar|magnetar|kilonova|dense (nuclear |baryonic |quark )?matter|equation[- ]of[- ]state|hyperon|quark (matter|star)|tidal (deformab|love)|admixed|dark[- ]matter.*(star|stellar)|(star|stellar).*dark[- ]matter|gravitational[- ]wave.*(neutron|dense|equation|tidal|kilonova|merger)|(neutron|kilonova|merger).*gravitational[- ]wave/i;
  var CONF_Q = 'gravitational waves OR neutron stars';
  var PAPER_URL = 'https://inspirehep.net/api/literature?sort=mostrecent&size=40&q=' + encodeURIComponent(PAPER_Q);
  var CONF_URL = 'https://inspirehep.net/api/conferences?sort=datedesc&size=40&q=' + encodeURIComponent(CONF_Q);
  var MUST_NS = /neutron\s*stars?|compact\s*stars?|pulsar/i;
  var ARXIV_URL = 'https://export.arxiv.org/api/query?search_query=' +
    encodeURIComponent('(cat:astro-ph.HE OR cat:nucl-th OR cat:gr-qc OR cat:nucl-ex) AND ' +
      '(abs:"neutron star" OR abs:"neutron stars" OR abs:"dense matter" OR abs:"compact star" OR abs:"tidal deformability" OR abs:"hyperon")') +
    '&sortBy=submittedDate&sortOrder=descending&max_results=40';

  var grid = document.getElementById('fieldNewsGrid');
  var confList = document.getElementById('fieldConfList');
  var stamp = document.getElementById('fieldNewsStamp');
  var badge = document.getElementById('fieldNewsBadge');
  if (!grid) return;

  function todayISO() {
    var n = new Date();
    var ist = new Date(n.getTime() + n.getTimezoneOffset() * 60000 + 5.5 * 3600000);
    var m = String(ist.getMonth() + 1).padStart(2, '0');
    var d = String(ist.getDate()).padStart(2, '0');
    return ist.getFullYear() + '-' + m + '-' + d;
  }

  function fmtDate(iso) {
    if (!iso) return '';
    var p = String(iso).slice(0, 10).split('-');
    if (p.length < 3) return iso;
    var months = ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];
    return months[parseInt(p[1], 10) - 1] + ' ' + parseInt(p[2], 10) + ', ' + p[0];
  }

  function absPlain(m) {
    var a = (m.abstracts || [])[0];
    if (!a || !a.value) return '';
    return String(a.value).replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim();
  }

  function paperLink(m) {
    var arx = (m.arxiv_eprints || [])[0];
    if (arx && arx.value) return { href: 'https://arxiv.org/abs/' + arx.value, label: 'arXiv:' + arx.value };
    var doi = (m.dois || [])[0];
    if (doi && doi.value) return { href: 'https://doi.org/' + doi.value, label: 'DOI' };
    if (m.control_number) return { href: 'https://inspirehep.net/literature/' + m.control_number, label: 'INSPIRE' };
    return null;
  }

  function topic(title, abs) {
    var t = (title + ' ' + abs).toLowerCase();
    if (/dark matter|wimp|admixed|axion/.test(t)) return 'Dark Matter';
    if (/f-mode|p-mode|oscillat|asteroseism/.test(t)) return 'Oscillations';
    if (/gravitational wave|ligo|lvk|tidal/.test(t)) return 'Gravitational Waves';
    if (/equation of state|eos|hyperon|quark/.test(t)) return 'EoS';
    return 'Neutron Stars';
  }

  function parsePapers(data) {
    var hits = (((data || {}).hits || {}).hits) || [];
    var out = [];
    var seen = {};
    hits.forEach(function (h) {
      var m = h.metadata || {};
      var title = ((m.titles || [])[0] || {}).title || '';
      var abs = absPlain(m);
      if (!title || !TITLE_REL.test(title)) return;
      var link = paperLink(m);
      if (!link) return;
      if (seen[title]) return;
      seen[title] = true;
      out.push({
        title: title,
        abs: abs,
        date: m.earliest_date || '',
        source: link.label,
        href: link.href,
        topic: topic(title, abs)
      });
    });
    return out;
  }

  function parseConfs(data) {
    var hits = (((data || {}).hits || {}).hits) || [];
    var today = todayISO();
    var out = [];
    var seen = {};
    hits.forEach(function (h) {
      var m = h.metadata || {};
      var title = ((m.titles || [])[0] || {}).title || '';
      var open = m.opening_date || '';
      if (!title || !open || open < today) return;
      if (seen[title]) return;
      seen[title] = true;
      var addr = (m.addresses || [])[0] || {};
      var city = (addr.cities || [])[0] || '';
      var country = addr.country || '';
      var place = [city, country].filter(Boolean).join(', ');
      var close = m.closing_date || '';
      var when = fmtDate(open) + (close ? ' – ' + fmtDate(close) : '');
      var href = m.control_number
        ? 'https://inspirehep.net/conferences/' + m.control_number
        : 'https://inspirehep.net/conferences';
      out.push({ title: title, when: when, place: place, href: href, open: open });
    });
    out.sort(function (a, b) { return a.open < b.open ? -1 : 1; });
    return out.slice(0, 4);
  }

  function cardHTML(p) {
    var snippet = p.abs ? p.abs.slice(0, 220) + (p.abs.length > 220 ? '…' : '') : '';
    return '<article class="feed-card">' +
      '<div class="feed-card-meta">' +
        '<span class="feed-source">' + esc(p.source) + '</span>' +
        '<span class="feed-topic-tag">' + esc(p.topic) + '</span>' +
      '</div>' +
      '<h4>' + esc(p.title) + '</h4>' +
      (snippet ? '<p>' + esc(snippet) + '</p>' : '') +
      '<div class="feed-card-footer">' +
        '<span class="feed-date">' + esc(fmtDate(p.date)) + '</span>' +
        '<a class="feed-link" href="' + esc(p.href) + '" target="_blank" rel="noopener">Read ↗</a>' +
      '</div></article>';
  }

  function confHTML(c) {
    return '<a class="field-conf-item" href="' + esc(c.href) + '" target="_blank" rel="noopener">' +
      '<span class="field-conf-when">' + esc(c.when) + '</span>' +
      '<strong>' + esc(c.title) + '</strong>' +
      (c.place ? '<span class="field-conf-place">' + esc(c.place) + '</span>' : '') +
      '</a>';
  }

  function esc(s) {
    return String(s || '').replace(/[&<>"']/g, function (c) {
      return ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c];
    });
  }

  function fail(msg) {
    grid.innerHTML = '<p class="error-msg">' + esc(msg) +
      ' See <a href="https://arxiv.org/list/astro-ph.HE/recent" target="_blank" rel="noopener">arXiv:astro-ph.HE</a> and ' +
      '<a href="https://inspirehep.net/literature?q=neutron%20star" target="_blank" rel="noopener">INSPIRE</a>.</p>';
    if (badge) badge.innerHTML = '<span class="live-dot"></span>Offline';
  }

  /* Daily snapshot written by .github/workflows/update-feeds.yml (arXiv API). */
  function snapshotPapers() {
    try {
      var el = document.getElementById('feed-seed');
      var snap = (JSON.parse(el.textContent).snapshot || {}).papers || {};
      return { list: snap.arxiv || [], updated: (JSON.parse(el.textContent).snapshot || {}).updated || '' };
    } catch (e) { return { list: [], updated: '' }; }
  }
  function mergeLatest(lists) {
    var seen = {}, out = [];
    lists.forEach(function (l) { (l || []).forEach(function (p) {
      if (!p || !TITLE_REL.test(p.title || '')) return;
      var k = (p.href || p.title).replace(/v\d+$/, ''); if (seen[k]) return; seen[k] = 1; out.push(p);
    }); });
    out.sort(function (a, b) { return a.date < b.date ? 1 : a.date > b.date ? -1 : 0; });
    return out.slice(0, 6);
  }

  function parseArxiv(xmlText) {
    var doc = new DOMParser().parseFromString(xmlText, 'application/xml');
    var out = [];
    Array.prototype.forEach.call(doc.getElementsByTagName('entry'), function (e) {
      function tx(tag) { var n = e.getElementsByTagName(tag)[0]; return n ? n.textContent.replace(/\s+/g, ' ').trim() : ''; }
      var title = tx('title'), abs = tx('summary');
      var id = tx('id').split('/abs/').pop().replace(/v\d+$/, '');
      if (!title || !id || !TITLE_REL.test(title)) return;
      out.push({ title: title, abs: abs, date: tx('published').slice(0, 10), source: 'arXiv:' + id,
                 href: 'https://arxiv.org/abs/' + id, topic: topic(title, abs) });
    });
    return out;
  }
  function fetchArxiv() {
    var ctl = ('AbortController' in window) ? new AbortController() : null;
    var t = ctl ? setTimeout(function () { ctl.abort(); }, 12000) : null;
    return fetch(ARXIV_URL, { signal: ctl ? ctl.signal : undefined })
      .then(function (r) { if (!r.ok) throw new Error('arXiv ' + r.status); return r.text(); })
      .then(function (x) { if (t) clearTimeout(t); return { list: parseArxiv(x), ok: true }; })
      .catch(function () { if (t) clearTimeout(t); return { list: [], ok: false }; });
  }
  function fetchInspire() {
    return fetch(PAPER_URL, { headers: { Accept: 'application/json' } })
      .then(function (r) { if (!r.ok) throw new Error('INSPIRE ' + r.status); return r.json(); })
      .then(function (d) { return { list: parsePapers(d), ok: true }; })
      .catch(function () { return { list: [], ok: false }; });
  }

  function run() {
    var snap = snapshotPapers();
    Promise.all([fetchArxiv(), fetchInspire()]).then(function (res) {
      var ax = res[0], ins = res[1];
      var papers = mergeLatest([ax.list, ins.list, snap.list]);
      if (!papers.length) { fail('Could not reach arXiv or INSPIRE just now.'); return; }
      grid.innerHTML = papers.map(cardHTML).join('');
      var src = [ax.ok ? 'arXiv' : '', ins.ok ? 'INSPIRE HEP' : ''].filter(Boolean);
      var when = new Date().toLocaleString('en-IN', { timeZone: 'Asia/Kolkata' }) + ' IST';
      if (stamp) {
        stamp.textContent = src.length
          ? 'Checked ' + when + ' · newest submissions from ' + src.join(' + ')
          : 'arXiv and INSPIRE unreachable — showing the daily snapshot' + (snap.updated ? ' (' + snap.updated.slice(0, 10) + ')' : '');
      }
      if (badge) badge.innerHTML = '<span class="live-dot"></span>' + (src.length ? 'Live' : 'Daily');
    });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', run); else run();

  if (confList) {
    fetch(CONF_URL, { headers: { Accept: 'application/json' } })
      .then(function (r) { if (!r.ok) throw new Error('conf'); return r.json(); })
      .then(function (data) {
        var confs = parseConfs(data);
        if (!confs.length) {
          confList.innerHTML = '<p class="field-conf-empty">No upcoming GW / neutron-star meetings listed on INSPIRE yet.</p>';
          return;
        }
        confList.innerHTML = confs.map(confHTML).join('');
      })
      .catch(function () {
        confList.innerHTML = '<p class="field-conf-empty">Conference list unavailable. Check <a href="https://inspirehep.net/conferences" target="_blank" rel="noopener">INSPIRE conferences ↗</a>.</p>';
      });
  }
})();
