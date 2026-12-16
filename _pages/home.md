---
title: "NAP Lab"
layout: homelay
excerpt: "Nuclear Astrophysics & Physics Lab at NIT Rourkela — modelling dense matter, neutron-star oscillations, dark matter and multi-messenger signals."
sitemap: true
feeds: true
permalink: /
---

<!-- ═══════════════════════════════════════════════════════════
     HERO — night field
     ═══════════════════════════════════════════════════════════ -->
<section class="hero" aria-label="Introduction">
  <div class="hero-inner">
    <div class="hero-copy">
      <span class="hero-eyebrow">Nuclear Astrophysics &amp; Physics Lab</span>

      <h1>Reading the physics of <em>matter at its limit</em>.</h1>

      <p class="hero-desc">
        Inside a neutron star, matter is squeezed past anything we can make on Earth.
        At the <a href="https://www.nitrkl.ac.in/" target="_blank" rel="noopener">National Institute of Technology, Rourkela</a>
        we build the nuclear models — and test them against gravitational waves,
        pulsar timing and X-ray data — to work out what that matter actually is.
      </p>

      <div class="hero-cta">
        <a href="{{ site.url }}{{ site.baseurl }}/research" class="btn btn-primary">Explore the research</a>
        <a href="{{ site.url }}{{ site.baseurl }}/publications" class="btn btn-ghost">Publications</a>
      </div>

      <div class="hero-meta">
        <div class="hero-meta-item">
          {% assign bk_papers = site.data.papers | where: "bk", true %}
          <div class="hero-meta-num">{{ bk_papers.size }}</div>
          <div class="hero-meta-label">Papers</div>
        </div>
        <div class="hero-meta-item">
          <div class="hero-meta-num">1.7<span>k+</span></div>
          <div class="hero-meta-label">Citations (INSPIRE)</div>
        </div>
        <div class="hero-meta-item">
          <div class="hero-meta-num">2</div>
          <div class="hero-meta-label">PhD researchers</div>
        </div>
        <div class="hero-meta-item">
          <div class="hero-meta-num">2020</div>
          <div class="hero-meta-label">Lab founded</div>
        </div>
      </div>
    </div>

    <aside class="hero-watch" aria-label="Latest papers from the lab">
      <div class="hero-latest">
        <div class="hero-latest-head">Latest from the lab</div>
        <ul>
          {% for p in site.data.papers limit: 3 %}
          <li>
            <span class="hl-year">{{ p.year }}{% if p.preprint %} · preprint{% endif %}</span>
            <a href="{% if p.doi != "" %}https://doi.org/{{ p.doi }}{% else %}https://arxiv.org/abs/{{ p.arxiv }}{% endif %}" target="_blank" rel="noopener">{{ p.title }}</a>
          </li>
          {% endfor %}
        </ul>
        <a class="hero-latest-more" href="{{ site.url }}{{ site.baseurl }}/publications/">All papers →</a>
      </div>
    </aside>
  </div>

  <div class="scroll-cue" aria-hidden="true">
    <span>Scroll</span>
    <span class="scroll-cue-line"></span>
  </div>
</section>

<!-- ═══════════════════════════════════════════════════════════
     WHAT WE DO
     ═══════════════════════════════════════════════════════════ -->
<section class="mission" aria-label="What we do">
  <div class="mission-inner">
    <span class="eyebrow">What we do</span>
    <h2 class="section-title wide">From finite nuclei to gravitational waves</h2>
    <div class="mission-grid">
      <div class="mission-prose">
        <p>
          The same nuclear force that binds a finite nucleus also supports a neutron star.
          We construct relativistic mean-field interactions — G3, IOPB-I, and NITR — fitted
          to nuclear masses, radii and saturation properties, then use that equation of
          state for the stellar structure problem. The question is whether a model that
          describes nuclei still satisfies the two-solar-mass pulsar limit and the tidal
          deformability measured in GW170817.
        </p>
        <p>
          Many neutron-star observables are tightly correlated. A single tidal measurement
          can therefore be turned, through EoS-insensitive relations, into bounds on radius
          and on the moment of inertia of PSR&nbsp;J0737−3039A. In that sense a
          gravitational-wave event is a nuclear-physics experiment, provided the theory
          connecting the two is under control.
        </p>
      </div>
      <div class="mission-prose">
        <p>
          Oscillation modes are a second window on the same physics. <em>f</em>- and
          <em>p</em>-mode frequencies, computed in the Cowling approximation and in
          linearized general relativity, track nuclear parameters such as the slope of the
          symmetry energy. Universal relations between quasinormal modes and tidal
          deformability give a handle that does not lean on any one equation of state.
        </p>
        <p>
          The core need not be purely nucleonic. Hyperons and Δ-baryons soften the
          equation of state and shift the spectrum; a second fluid of WIMP or fermionic
          dark matter does the same. Those shifts have been compared with GW170817
          posteriors and with compact objects such as PSR&nbsp;J0952−0607. Figures from
          the papers, and the full list, are on the
          <a href="{{ site.url }}{{ site.baseurl }}/publications">publications page</a>.
        </p>
      </div>
    </div>
  </div>
</section>


<!-- ═══════════════════════════════════════════════════════════
     PEOPLE
     ═══════════════════════════════════════════════════════════ -->
<section class="band" aria-label="People">
  <div class="section">
    <div class="section-header-row reveal">
      <div>
        <span class="eyebrow">People</span>
        <h2 class="section-title">The researchers</h2>
      </div>
      <a href="{{ site.url }}{{ site.baseurl }}/team" class="btn btn-outline">Full team &amp; alumni →</a>
    </div>

    <div class="pi-card pi-card--compact reveal">
      <div class="pi-photo">
        <img src="{{ site.url }}{{ site.baseurl }}/images/teampic/bk_pic.jpeg"
             alt="Dr. Bharat Kumar" loading="lazy">
      </div>
      <div>
        <span class="pi-badge">Principal Investigator</span>
        <h3 class="pi-name">Dr. Bharat Kumar</h3>
        <p class="pi-role">Assistant Professor · Physics &amp; Astronomy, NIT Rourkela · since 2020</p>
        <p class="pi-bio">Nuclear equation of state, neutron-star oscillations, and multi-messenger constraints.</p>
        <div class="pi-links pi-links--text">
          <a href="{{ site.url }}{{ site.baseurl }}/downloads/CV.pdf">CV</a>
          <a href="https://scholar.google.com/citations?user=4498IKgAAAAJ&hl=en" target="_blank" rel="noopener">Scholar</a>
          <a href="mailto:kumarbh@nitrkl.ac.in">Email</a>
        </div>
      </div>
    </div>

    <div class="team-grid" data-stagger>
      {% for person in site.data.home_team %}
      <div class="team-card">
        <div class="team-avatar">
          <img src="{{ site.url }}{{ site.baseurl }}{{ person.photo }}" alt="{{ person.name }}" loading="lazy"
               onerror="this.parentElement.classList.add('initials');this.parentElement.textContent='{{ person.initials }}';this.remove()">
        </div>
        <h3>{{ person.name }}</h3>
        <div class="role">{{ person.role }}</div>
        <span class="tag{% if person.tag_class %} {{ person.tag_class }}{% endif %}">{{ person.tag }}</span>
        <div class="team-links">
          {% for link in person.links %}<a href="{{ link.url }}" class="tag" target="_blank" rel="noopener">{{ link.label }}</a>{% endfor %}
        </div>
      </div>
      {% endfor %}
    </div>
  </div>
</section>

<!-- ═══════════════════════════════════════════════════════════
     NEWS + IST CLOCK / CALENDAR
     ═══════════════════════════════════════════════════════════ -->
<section class="section" aria-label="News">
  <div class="reveal">
      <div class="section-header-row" style="margin-bottom:2rem;">
        <div>
          <span class="eyebrow">Lab updates</span>
          <h2 class="section-title">News</h2>
        </div>
        <a href="{{ site.url }}{{ site.baseurl }}/allnews/" class="btn btn-outline btn-sm">All news →</a>
      </div>
      <div class="news-list">
        <div class="news-item">
          <span class="news-date">Dec 2026</span>
          <p class="news-text">
            New preprint: the coldest known neutron star bounds the flux of grand-unified
            magnetic monopoles — <a href="https://arxiv.org/abs/2612.10460" target="_blank" rel="noopener">arXiv:2612.10460 ↗</a>
          </p>
        </div>
        <div class="news-item">
          <span class="news-date">Sep–Nov 2026</span>
          <p class="news-text">
            Seven new preprints from the group on g-modes, dark-matter limits, Δ-isobars,
            axion-like particles and baryon-number violation in neutron stars —
            <a href="{{ site.url }}{{ site.baseurl }}/publications/">see Publications</a>.
          </p>
        </div>
        <div class="news-item">
          <span class="news-date">5 Oct 2026</span>
          <p class="news-text">
            <strong>Dr. Sayantan Ghosh defends his PhD thesis</strong>. He joined the lab in
            July 2022 and worked on neutron-star oscillations, radial stability and spacetime curvature.
          </p>
        </div>
        <div class="news-item">
          <span class="news-date">Aug 2026</span>
          <p class="news-text">
            <strong>Subha Mitra</strong> joins the group as a PhD researcher.
            M.Sc., University of Calcutta.
          </p>
        </div>
        <div class="news-item">
          <span class="news-date">July 2026</span>
          <p class="news-text">
            <strong>Pinku Routaray defends his PhD</strong> on “Dark Matter Effects on Neutron
            Star Structure and Observables”, and moves to the Kavli Institute for Astronomy
            and Astrophysics, China, as a postdoctoral fellow.
          </p>
        </div>

      </div>
  </div>
</section>

{% include field-news-widget.html %}

<!-- ═══════════════════════════════════════════════════════════
     UPCOMING CONFERENCES & SCHOOLS  (auto-updating)
     ═══════════════════════════════════════════════════════════ -->
<section class="section" id="upcoming" aria-label="Upcoming conferences and schools">
  <div class="section-header-row reveal">
    <div>
      <span class="eyebrow">Meetings</span>
      <h2 class="section-title">Upcoming conferences &amp; schools</h2>
      <p class="section-lead" style="margin-top:10px;">
        Neutron stars, dense matter, nuclear astrophysics and gravitational waves.
        The list updates itself: finished meetings drop off, new ones are pulled from INSPIRE HEP.
      </p>
    </div>
    <a href="{{ site.url }}{{ site.baseurl }}/events" class="btn btn-outline">Full calendar →</a>
  </div>
  {% include conferences-widget.html limit=5 filters=false %}
</section>

<!-- ═══════════════════════════════════════════════════════════
     POSITIONS WORLDWIDE  (auto-updating)
     ═══════════════════════════════════════════════════════════ -->
<section class="band" id="positions" aria-label="PhD, postdoc and faculty positions">
  <div class="section">
    <div class="section-header-row reveal">
      <div>
        <span class="eyebrow">Careers</span>
        <h2 class="section-title">PhD, postdoc &amp; faculty positions</h2>
        <p class="section-lead" style="margin-top:10px;">
          Open calls in our research field, including faculty posts in India. Posts disappear on their deadline; new ones appear
          from INSPIRE HEP jobs and a weekly-refreshed curated list. Always confirm details on the advertiser&rsquo;s page.
        </p>
      </div>
      <a href="{{ site.url }}{{ site.baseurl }}/vacancies#world-positions" class="btn btn-outline">All positions &amp; boards →</a>
    </div>
    {% include positions-widget.html limit=6 %}
  </div>
</section>


<!-- ═══════════════════════════════════════════════════════════
     JOIN THE LAB
     ═══════════════════════════════════════════════════════════ -->
<section class="band" aria-label="Open positions">
  <div class="section">
    <div class="section-header reveal">
      <span class="eyebrow">Opportunities</span>
      <h2 class="section-title wide">Join the lab</h2>
      <p class="section-lead">
        We take students and postdocs who want to work at the boundary between nuclear
        theory and observational astrophysics. Prior experience with numerical methods
        helps; curiosity matters more.
      </p>
    </div>

    <div class="openings-grid" data-stagger>
      <div class="opening-card">
        <span class="opening-type">PhD</span>
        <h4>PhD at NIT Rourkela</h4>
        <p>
          Projects in neutron-star asteroseismology, dark-matter admixed stars, and
          multi-messenger constraints on the equation of state. Funding through
          CSIR/UGC-NET JRF, DST-INSPIRE, PMRF or an institute fellowship.
        </p>
        <a href="{{ site.url }}{{ site.baseurl }}/vacancies">PhD routes &amp; eligibility →</a>
      </div>

      <div class="opening-card">
        <span class="opening-type">Postdoc</span>
        <h4>ANRF National Postdoctoral Fellowship (N-PDF)</h4>
        <p>
          Postdoctoral work in nuclear astrophysics, gravitational-wave oscillation modes,
          or EoS inference from LIGO and NICER data.
        </p>
        <a href="https://anrfonline.in/ANRF/npdf" target="_blank" rel="noopener">Apply via ANRF →</a>
      </div>

      <div class="opening-card">
        <span class="opening-type">Any time</span>
        <h4>Bring your own fellowship</h4>
        <p>
          Already hold external funding, or planning to apply? Write with a short note on
          what you want to work on and we will take it from there.
        </p>
        <a href="mailto:kumarbh@nitrkl.ac.in">kumarbh@nitrkl.ac.in →</a>
      </div>
    </div>

    <div class="mt-8 reveal">
      <a href="{{ site.url }}{{ site.baseurl }}/vacancies" class="btn btn-primary">All openings &amp; details →</a>
    </div>
  </div>
</section>

<!-- ═══════════════════════════════════════════════════════════
     FOR STUDENTS (links into /resources/)
     ═══════════════════════════════════════════════════════════ -->
<section class="section" aria-label="Resources for students">
  <div class="section-header-row reveal">
    <div>
      <span class="eyebrow">For students</span>
      <h2 class="section-title">Resources</h2>
    </div>
    <a href="{{ site.url }}{{ site.baseurl }}/resources" class="btn btn-outline btn-sm">All resources →</a>
  </div>
  <div class="home-res-grid">
    <a href="{{ site.url }}{{ site.baseurl }}/resources#start"><b>Start here</b><span>A first-month plan: what to read, what to install, the first calculation.</span></a>
    <a href="{{ site.url }}{{ site.baseurl }}/resources#reviews"><b>Reading list</b><span>Free review articles and the core textbooks on neutron stars, GR and nuclear theory.</span></a>
    <a href="{{ site.url }}{{ site.baseurl }}/resources#codes"><b>Codes &amp; data</b><span>RNS, GYRE, Bilby, CompOSE EoS tables, NICER samples, GWOSC strain data.</span></a>
    <a href="{{ site.url }}{{ site.baseurl }}/resources#units"><b>Live tools</b><span>Gravitational-wave alerts from GraceDB and a unit converter for EoS work.</span></a>
  </div>
</section>

<!-- ═══════════════════════════════════════════════════════════
     CODES
     ═══════════════════════════════════════════════════════════ -->
<section class="section" aria-label="Codes and tools">
  <div class="section-header reveal">
    <span class="eyebrow">Open science</span>
    <h2 class="section-title">Codes &amp; tools</h2>
    <p class="section-lead">
      Public code from the lab, plus the in-house structure and oscillation solvers
      behind our papers (shared on request).
    </p>
  </div>

  <div class="code-grid" data-stagger>
    {% for code in site.data.codes %}
    <article class="code-card">
      <h3>{{ code.title }}</h3>
      <p>{{ code.body }}</p>
      <a href="{{ code.url }}" target="_blank" rel="noopener">{{ code.label | default: "GitHub ↗" }}</a>
    </article>
    {% endfor %}
  </div>
</section>

<!-- ═══════════════════════════════════════════════════════════
     CONTACT
     ═══════════════════════════════════════════════════════════ -->
<section class="band" id="contact" aria-label="Contact">
  <div class="section">
    <div class="section-header reveal">
      <span class="eyebrow">Find us</span>
      <h2 class="section-title">Contact</h2>
    </div>
    <div class="contact-grid">
      <address class="contact-card reveal">
        <p class="contact-name">Dr. Bharat Kumar</p>
        <p class="contact-role">Assistant Professor · Physics &amp; Astronomy</p>
        <p class="contact-lines">
          MC202, Department of Physics &amp; Astronomy<br>
          National Institute of Technology, Rourkela<br>
          Odisha 769008, India
        </p>
        <p class="contact-email">
          <a href="mailto:kumarbh@nitrkl.ac.in">kumarbh@nitrkl.ac.in</a>
        </p>
        <p class="contact-links">
          <a href="https://www.google.com/maps/search/?api=1&amp;query=Department+of+Physics+and+Astronomy+NIT+Rourkela" target="_blank" rel="noopener">Campus map ↗</a>
          <a href="https://scholar.google.com/citations?user=4498IKgAAAAJ&hl=en" target="_blank" rel="noopener">Google Scholar ↗</a>
          <a href="https://website.nitrkl.ac.in/PH/FacultyDetails/kumarbh" target="_blank" rel="noopener">Faculty page ↗</a>
        </p>
      </address>

      <div class="contact-card reveal">
        <p class="contact-name">Affiliation &amp; support</p>
        <p class="contact-lines">
          NAP Lab is part of the
          <a href="https://website.nitrkl.ac.in/PH/" target="_blank" rel="noopener">Department of Physics and Astronomy</a>
          at NIT Rourkela. The work is supported by the
          <a href="https://www.serbonline.in/" target="_blank" rel="noopener">Science and Engineering Research Board (SERB)</a>,
          now part of the <a href="https://anrfonline.in/" target="_blank" rel="noopener">Anusandhan National Research Foundation (ANRF)</a>,
          Government of India.
        </p>
        <div class="footer-logos" style="filter:none;margin-top:1.25rem;">
          <img src="{{ site.url }}{{ site.baseurl }}/images/logopic/nitrlogo.svg" alt="NIT Rourkela"
               style="height:52px;opacity:1;filter:none;" onerror="this.style.display='none'">
          <img src="{{ site.url }}{{ site.baseurl }}/images/logopic/serblogo.png" alt="SERB"
               style="height:46px;opacity:1;filter:none;" onerror="this.style.display='none'">
        </div>
      </div>
    </div>
  </div>
</section>
