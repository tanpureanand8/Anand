(() => {
  const ICONS = {
    leaf: (size = 15, strokeWidth = 2.5) =>
      `<svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="${strokeWidth}" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-leaf" aria-hidden="true"><path d="M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.48 19 2c1 2 2 4.18 2 8 0 5.5-4.78 10-10 10Z"></path><path d="M2 21c0-3 1.85-5.36 5.08-6C9.5 14.52 12 13 13 12"></path></svg>`,
    arrowUpRight: (size = 17, extraClass = '') =>
      `<svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-arrow-up-right${extraClass ? ' ' + extraClass : ''}" aria-hidden="true"><path d="M7 7h10v10"></path><path d="M7 17 17 7"></path></svg>`,
    play: (size = 11) =>
      `<svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}" viewBox="0 0 24 24" fill="currentColor" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-play" aria-hidden="true"><polygon points="6 3 20 12 6 21 6 3"></polygon></svg>`,
    sparkles: (size = 17, extraClass = '') =>
      `<svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-sparkles${extraClass ? ' ' + extraClass : ''}" aria-hidden="true"><path d="M9.937 15.5A2 2 0 0 0 8.5 14.063l-6.135-1.582a.5.5 0 0 1 0-.962L8.5 9.936A2 2 0 0 0 9.937 8.5l1.582-6.135a.5.5 0 0 1 .963 0L14.063 8.5A2 2 0 0 0 15.5 9.937l6.135 1.581a.5.5 0 0 1 0 .964L15.5 14.063a2 2 0 0 0-1.437 1.437l-1.582 6.135a.5.5 0 0 1-.963 0z"></path><path d="M20 3v4"></path><path d="M22 5h-4"></path><path d="M4 17v2"></path><path d="M5 18H3"></path></svg>`,
    heartPulse: (size = 17, extraClass = '') =>
      `<svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-heart-pulse${extraClass ? ' ' + extraClass : ''}" aria-hidden="true"><path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z"></path><path d="M3.22 12H9.5l.5-1 2 4.5 2-7 1.5 3.5h5.27"></path></svg>`,
    sprout: (size = 17, extraClass = '') =>
      `<svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-sprout${extraClass ? ' ' + extraClass : ''}" aria-hidden="true"><path d="M7 20h10"></path><path d="M10 20c5.5-2.5.8-6.4 3-10"></path><path d="M9.5 9.4c1.1.8 1.8 2.2 2.3 3.7-2 .4-3.5.4-4.8-.3-1.2-.6-2.3-1.9-3-4.2 2.8-.5 4.4 0 5.5.8z"></path><path d="M14.1 6a7 7 0 0 0-1.1 4c1.9-.1 3.3-.6 4.3-1.4 1-1 1.6-2.3 1.7-4.6-2.7.1-4 1-4.9 2z"></path></svg>`,
    earth: (size = 17, extraClass = '') =>
      `<svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-earth${extraClass ? ' ' + extraClass : ''}" aria-hidden="true"><path d="M21.54 15H17a2 2 0 0 0-2 2v4.54"></path><path d="M7 3.34V5a3 3 0 0 0 3 3a2 2 0 0 1 2 2c0 1.1.9 2 2 2a2 2 0 0 0 2-2c0-1.1.9-2 2-2h3.17"></path><path d="M11 21.95V18a2 2 0 0 0-2-2a2 2 0 0 1-2-2v-1a2 2 0 0 0-2-2H2.05"></path><circle cx="12" cy="12" r="10"></circle></svg>`,
    accessibility: (size = 17, extraClass = '') =>
      `<svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-accessibility${extraClass ? ' ' + extraClass : ''}" aria-hidden="true"><circle cx="16" cy="4" r="1"></circle><path d="m18 19 1-7-6 1"></path><path d="m5 8 3-3 5.5 3-2.36 3.5"></path><path d="M4.24 14.5a5 5 0 0 0 6.88 6"></path><path d="M13.76 17.5a5 5 0 0 0-6.88-6"></path></svg>`,
    users: (size = 17, extraClass = '') =>
      `<svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-users${extraClass ? ' ' + extraClass : ''}" aria-hidden="true"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"></path><path d="M16 3.128a4 4 0 0 1 0 7.744"></path><path d="M22 21v-2a4 4 0 0 0-3-3.87"></path><circle cx="9" cy="7" r="4"></circle></svg>`,
    chevronRight: (size = 15) =>
      `<svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-chevron-right" aria-hidden="true"><path d="m9 18 6-6-6-6"></path></svg>`,
    mail: (size = 17) =>
      `<svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-mail" aria-hidden="true"><path d="m22 7-8.991 5.727a2 2 0 0 1-2.009 0L2 7"></path><rect x="2" y="4" width="20" height="16" rx="2"></rect></svg>`,
    circleCheck: (size = 40) =>
      `<svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-circle-check" aria-hidden="true"><circle cx="12" cy="12" r="10"></circle><path d="m9 12 2 2 4-4"></path></svg>`,
    menu: (size = 24) =>
      `<svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-menu" aria-hidden="true"><path d="M4 12h16"></path><path d="M4 18h16"></path><path d="M4 6h16"></path></svg>`,
    close: (size = 24) =>
      `<svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-x" aria-hidden="true"><path d="M18 6 6 18"></path><path d="m6 6 12 12"></path></svg>`,
  };

  const FOCUS_AREAS = [
    {
      id: 'education',
      num: '01',
      name: 'Education',
      icon: 'sparkles',
      nodeClass: 'signal-node-1',
      challenge: 'Learning support should not depend on a postcode.',
      howAiHelps:
        'An adaptive learning copilot maps what each learner knows, then makes the next lesson feel possible.',
      shift: 'Personalised pathways for every classroom.',
      image:
        'https://images.unsplash.com/photo-1509062522246-3755977927d7?auto=format&fit=crop&w=1000&q=85',
    },
    {
      id: 'healthcare',
      num: '02',
      name: 'Healthcare',
      icon: 'heartPulse',
      nodeClass: 'signal-node-2',
      challenge: 'Early care is often limited by distance, cost, and capacity.',
      howAiHelps:
        'Risk-aware triage and multilingual guidance help frontline teams act earlier.',
      shift: 'More informed decisions, closer to home.',
      image:
        'https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&w=1000&q=85',
    },
    {
      id: 'agriculture',
      num: '03',
      name: 'Agriculture',
      icon: 'sprout',
      nodeClass: 'signal-node-3',
      challenge: 'Small growers face changing weather and shrinking resources.',
      howAiHelps:
        'Computer vision and local signals turn crop stress into a clear, timely action.',
      shift: 'Resilient harvests with less waste.',
      image:
        'https://images.unsplash.com/photo-1560493676-04071c5f467b?auto=format&fit=crop&w=1000&q=85',
    },
    {
      id: 'environment',
      num: '04',
      name: 'Environment',
      icon: 'earth',
      nodeClass: 'signal-node-4',
      challenge: 'Climate data is abundant. Local action is not.',
      howAiHelps:
        'Models translate complex environmental patterns into decisions communities can use.',
      shift: 'Cleaner systems, measured in the real world.',
      image:
        'https://images.unsplash.com/photo-1466611653911-95081537e5b7?auto=format&fit=crop&w=1000&q=85',
    },
    {
      id: 'accessibility',
      num: '05',
      name: 'Accessibility',
      icon: 'accessibility',
      nodeClass: 'signal-node-5',
      challenge: 'Too many digital spaces still make people work harder.',
      howAiHelps:
        'Language, vision, and interaction layers adapt experiences to people—not the other way around.',
      shift: 'More ways to participate and belong.',
      image:
        'https://images.unsplash.com/photo-1593113646773-028c64a8f1b8?auto=format&fit=crop&w=1000&q=85',
    },
    {
      id: 'communities',
      num: '06',
      name: 'Communities',
      icon: 'users',
      nodeClass: 'signal-node-6',
      challenge: 'Local knowledge is powerful, but hard to connect at scale.',
      howAiHelps:
        'A community signal layer spots shared needs and routes resources where they matter.',
      shift: 'Stronger neighbourhoods, together.',
      image:
        'https://images.unsplash.com/photo-1556761175-b413da4baf72?auto=format&fit=crop&w=1000&q=85',
    },
  ];

  const SCALE_TEXT = {
    neighbourhood: 'neighbourhood scale',
    region: 'regional scale',
    network: 'network scale',
  };

  const GOAL_TEXT = {
    access: 'remove the first barrier',
    resilience: 'prepare before the pressure arrives',
    efficiency: 'make every resource count',
  };

  const state = {
    route: '/',
    menuOpen: false,
    activeSignal: null,
    activeSolutionId: 'education',
    planner: {
      area: 'education',
      scale: 'neighbourhood',
      goal: 'access',
    },
    contactSubmitted: false,
    contactSubmitting: false,
    contactError: '',
  };

  const isFileProtocol = window.location.protocol === 'file:';

  function getRouteFromLocation() {
    if (isFileProtocol) {
      const h = window.location.hash.replace(/^#/, '');
      return h && h.startsWith('/') ? h : '/';
    }
    const path = window.location.pathname || '/';
    const known = ['/', '/solutions', '/challenge', '/impact', '/about', '/contact'];
    return known.includes(path) ? path : '/';
  }

  function linkAttrs(path) {
    const href = isFileProtocol ? `#${path}` : path;
    return `href="${href}" data-route="${path}" data-discover="true"`;
  }

  function logoHtml() {
    return `<a class="logo" data-testid="brand-logo" ${linkAttrs('/')}>
      <span class="logo-mark">${ICONS.leaf(15, 2.5)}</span>
      <span>sentient<span class="logo-dot">.</span>eco</span>
    </a>`;
  }

  function ctaBannerHtml() {
    return `<section class="cta page-wrap">
      <div class="cta-glow"></div>
      <div class="eyebrow">THE NEXT SIGNAL IS YOURS</div>
      <h2>Let’s build something<br /><span>worth passing on.</span></h2>
      <a class="button button-light" data-testid="cta-contact-button" ${linkAttrs('/contact')}>Start a conversation ${ICONS.arrowUpRight(17)}</a>
    </section>`;
  }

  function renderHeader() {
    const header = document.getElementById('site-header');
    const r = state.route;
    header.innerHTML = `
      ${logoHtml()}
      <nav class="nav-links${state.menuOpen ? ' open' : ''}">
        <a data-testid="nav-solutions" class="${r === '/solutions' ? 'active' : ''}" ${linkAttrs('/solutions')}>Solutions</a>
        <a data-testid="nav-challenge" class="${r === '/challenge' ? 'active' : ''}" ${linkAttrs('/challenge')}>The challenge</a>
        <a data-testid="nav-impact" class="${r === '/impact' ? 'active' : ''}" ${linkAttrs('/impact')}>Impact</a>
        <a data-testid="nav-about" class="${r === '/about' ? 'active' : ''}" ${linkAttrs('/about')}>About</a>
        <a class="nav-cta${r === '/contact' ? ' active' : ''}" data-testid="nav-contact" ${linkAttrs('/contact')}>Let’s connect ${ICONS.arrowUpRight(15)}</a>
      </nav>
      <button class="menu-toggle" aria-label="Toggle menu" data-testid="mobile-menu-button">
        ${state.menuOpen ? ICONS.close(24) : ICONS.menu(24)}
      </button>
    `;
  }

  function renderFooter() {
    const footer = document.getElementById('site-footer');
    footer.innerHTML = `
      ${logoHtml()}
      <span>AI for social impact &amp; sustainability · GenXCode Tech Fest</span>
      <span>© 2025 Sentient</span>
    `;
  }

  function renderHome() {
    const principles = [
      'DESIGN FOR DIGNITY',
      'BUILD WITH COMMUNITIES',
      'MEASURE WHAT MATTERS',
      'LEAVE NO ONE BEHIND',
    ];
    const marqueeSpans = [...principles, ...principles]
      .map((item) => `<span>${item} <b>✦</b></span>`)
      .join('');

    const signalNodes = FOCUS_AREAS.map(
      (item) => `
      <button class="signal-node ${item.nodeClass}${state.activeSignal === item.id ? ' active' : ''}" data-testid="signal-node-${item.id}" data-signal-id="${item.id}">
        ${ICONS[item.icon](17)}
        <span>${item.name}</span>
      </button>`
    ).join('');

    const activeSignalObj = FOCUS_AREAS.find((f) => f.id === state.activeSignal);
    const signalCaptionHtml = activeSignalObj
      ? `<div class="signal-caption">
          <span class="eyebrow">ACTIVE SIGNAL / <span>${activeSignalObj.num}</span></span>
          <strong>${activeSignalObj.shift}</strong>
        </div>`
      : '';

    const previewCards = FOCUS_AREAS.slice(0, 3)
      .map(
        (item, idx) => `
      <div class="reveal-up" style="transition-delay: ${idx * 0.08}s">
        <a class="challenge-card" data-testid="challenge-card-${item.id}" ${linkAttrs('/challenge')}>
          <div class="card-top">
            <span>${item.num}</span>
            ${ICONS[item.icon](20)}
          </div>
          <h3>${item.name}</h3>
          <p>${item.challenge}</p>
          <span class="card-link">See the signal ${ICONS.chevronRight(15)}</span>
        </a>
      </div>`
      )
      .join('');

    return `
      <section class="hero page-wrap">
        <div class="hero-copy">
          <div class="eyebrow reveal-line"><span class="eyebrow-dot"></span> GENXCODE TECH FEST · AI FOR SOCIAL IMPACT</div>
          <h1 data-testid="hero-heading">
            <span class="line-mask"><span>intelligence</span></span>
            <span class="line-mask"><span class="gradient-text">with a human</span></span>
            <span class="line-mask"><span>purpose.</span></span>
          </h1>
          <p class="hero-sub">Sentient is a practical AI platform for the problems that shape everyday life—built with people, not just for them.</p>
          <div class="hero-actions">
            <a class="button button-primary" data-testid="hero-explore-button" ${linkAttrs('/solutions')}>Explore the atlas ${ICONS.arrowUpRight(17)}</a>
            <a class="button button-ghost" data-testid="hero-impact-button" ${linkAttrs('/impact')}>
              <span class="play-icon">${ICONS.play(11)}</span> See the impact
            </a>
          </div>
        </div>
        <div class="hero-art" data-testid="hero-interactive-art">
          <div class="orbit orbit-one"></div>
          <div class="orbit orbit-two"></div>
          <div class="hero-orb" style="transform: none;">
            <div class="orb-core"></div>
            <div class="orb-ring"></div>
            <div class="orb-label label-top">LIVE SIGNAL <span>●</span></div>
            <div class="orb-label label-bottom">PEOPLE × PLANET</div>
          </div>
          <div class="hero-photo" style="transform: rotate(5deg);">
            <img alt="Futuristic green architecture" src="https://images.unsplash.com/photo-1565599573128-ae3ef5c9f478?auto=format&fit=crop&w=1200&q=85" />
            <div class="photo-glow"></div>
          </div>
          <div class="floating-note note-one">
            <span class="note-index">01</span>
            <span>listening<b>before acting</b></span>
          </div>
          <div class="floating-note note-two">
            <span class="note-index">◎</span>
            <span>6 focus<b>areas</b></span>
          </div>
        </div>
        <div class="hero-foot">
          <span>Move through the signal</span>
          <span class="scroll-line"></span>
          <span>01 / 06</span>
        </div>
      </section>

      <div class="marquee" aria-label="Project principles">
        <div class="marquee-track">${marqueeSpans}</div>
      </div>

      <section class="intro-section page-wrap">
        <div class="section-intro">
          <div class="eyebrow">WHY SENTIENT</div>
          <h2>The future is not a <em>destination.</em><br />It’s a shared responsibility.</h2>
          <p>We connect the dots between what communities need and what technology can do—making advanced AI feel clear, accountable, and useful in the places that matter most.</p>
        </div>
        <div class="stats-grid">
          <div class="reveal-up" style="transition-delay: 0s">
            <div class="stat-card stat-feature">
              <span class="stat-number">06</span>
              <span class="stat-label">focus areas,<br />one shared future</span>
              <div class="mini-constellation">✦　·　✧　·　✦　·</div>
            </div>
          </div>
          <div class="reveal-up" style="transition-delay: 0.08s">
            <div class="stat-card">
              <span class="stat-number">01→∞</span>
              <span class="stat-label">small signals<br />to systemic change</span>
            </div>
          </div>
          <div class="reveal-up" style="transition-delay: 0.16s">
            <div class="stat-card">
              <span class="stat-number">100%</span>
              <span class="stat-label">designed around<br />human agency</span>
            </div>
          </div>
        </div>
      </section>

      <section class="signal-field page-wrap">
        <div class="section-intro">
          <div class="eyebrow">ONE SYSTEM, SIX SIGNALS</div>
          <h2>Every challenge is<br /><span class="gradient-text">connected.</span></h2>
          <p>Hover a signal to see where care, context, and computation meet.</p>
        </div>
        <div class="signal-canvas" data-testid="signal-field">
          <div class="signal-core">
            <span>human<br />agency</span>
            <i></i>
          </div>
          ${signalNodes}
          <div class="signal-orbit orbit-a"></div>
          <div class="signal-orbit orbit-b"></div>
        </div>
        <div id="signal-caption-slot">${signalCaptionHtml}</div>
      </section>

      <section class="challenge-preview page-wrap">
        <div class="section-intro">
          <div class="eyebrow">THE CHALLENGE</div>
          <h2>Big systems. <span class="muted-text">Close-to-home</span><br />stakes.</h2>
          <p>The challenges are connected. So are the people closest to solving them.</p>
        </div>
        <div class="challenge-grid">${previewCards}</div>
        <a class="text-link" data-testid="challenge-view-all" ${linkAttrs('/challenge')}>View all challenges ${ICONS.arrowUpRight(16)}</a>
      </section>

      ${ctaBannerHtml()}
    `;
  }

  function renderSolutionDetailHtml(item) {
    return `
      <div class="solution-image">
        <img alt="${item.name}" src="${item.image}" />
        <div class="image-badge"><span>${item.num}</span> / 06 <span>ACTIVE PATHWAY</span></div>
      </div>
      <div class="solution-content">
        <div class="eyebrow"><span>${item.name}</span> / FIELD NOTE</div>
        <h2>${item.challenge}</h2>
        <div class="detail-row">
          <span class="detail-label">HOW AI HELPS</span>
          <p>${item.howAiHelps}</p>
        </div>
        <div class="detail-row">
          <span class="detail-label">THE SHIFT</span>
          <p class="impact-line">${item.shift}</p>
        </div>
      </div>
    `;
  }

  function renderPlannerResultHtml() {
    const areaObj = FOCUS_AREAS.find((f) => f.id === state.planner.area) || FOCUS_AREAS[0];
    const scaleStr = SCALE_TEXT[state.planner.scale] || SCALE_TEXT.neighbourhood;
    const goalStr = GOAL_TEXT[state.planner.goal] || GOAL_TEXT.access;
    return `
      <div class="result-top">
        <span class="result-number">${areaObj.num}</span>
        ${ICONS[areaObj.icon](22)}
      </div>
      <span class="eyebrow">RECOMMENDED FIRST BRIEF</span>
      <h3>Start with <span>${areaObj.id}</span> signal mapping.</h3>
      <p>At <span>${scaleStr}</span>, use local signals to <span>${goalStr}</span>—then test it with the people closest to the challenge.</p>
      <a class="text-link" data-testid="planner-start-link" ${linkAttrs('/contact')}>Discuss this brief ${ICONS.arrowUpRight(16)}</a>
    `;
  }

  function renderSolutions() {
    const activeItem =
      FOCUS_AREAS.find((f) => f.id === state.activeSolutionId) || FOCUS_AREAS[0];

    const tabsHtml = FOCUS_AREAS.map(
      (item) => `
      <button class="solution-tab${item.id === activeItem.id ? ' active' : ''}" data-testid="solution-tab-${item.id}" data-solution-id="${item.id}">
        <span><span class="tab-index">${item.num}</span>${item.name}</span>
        ${ICONS.arrowUpRight(15)}
      </button>`
    ).join('');

    const areaOptions = FOCUS_AREAS.map(
      (item) =>
        `<option value="${item.id}"${state.planner.area === item.id ? ' selected' : ''}>${item.name}</option>`
    ).join('');

    return `
      <section class="page-hero page-wrap">
        <div class="eyebrow">THE SOLUTION ATLAS</div>
        <h1>AI that moves at the<br /><span class="gradient-text">speed of care.</span></h1>
        <p>Six practical pathways from a real-world signal to an action people can feel.</p>
      </section>

      <section class="solutions-layout page-wrap">
        <div class="solution-tabs">${tabsHtml}</div>
        <div class="solution-detail" id="solution-detail-slot">
          ${renderSolutionDetailHtml(activeItem)}
        </div>
      </section>

      ${ctaBannerHtml()}

      <section class="planner page-wrap" data-testid="field-planner">
        <div class="planner-intro">
          <div class="eyebrow">FIELD PLANNER / BETA</div>
          <h2>Turn a concern<br />into a <span>next move.</span></h2>
          <p>Choose a starting point. Sentient will shape a practical first brief for your team.</p>
        </div>
        <div class="planner-workspace">
          <div class="planner-controls">
            <label>01 / FOCUS AREA
              <select data-testid="planner-area-select" id="planner-area">
                ${areaOptions}
              </select>
            </label>
            <label>02 / WORKING SCALE
              <select data-testid="planner-scale-select" id="planner-scale">
                <option value="neighbourhood"${state.planner.scale === 'neighbourhood' ? ' selected' : ''}>One neighbourhood</option>
                <option value="region"${state.planner.scale === 'region' ? ' selected' : ''}>A wider region</option>
                <option value="network"${state.planner.scale === 'network' ? ' selected' : ''}>A connected network</option>
              </select>
            </label>
            <label>03 / FIRST OUTCOME
              <select data-testid="planner-goal-select" id="planner-goal">
                <option value="access"${state.planner.goal === 'access' ? ' selected' : ''}>Improve access</option>
                <option value="resilience"${state.planner.goal === 'resilience' ? ' selected' : ''}>Build resilience</option>
                <option value="efficiency"${state.planner.goal === 'efficiency' ? ' selected' : ''}>Use resources better</option>
              </select>
            </label>
          </div>
          <div class="planner-result" id="planner-result-slot">
            ${renderPlannerResultHtml()}
          </div>
        </div>
      </section>
    `;
  }

  function renderChallenge() {
    const rowsHtml = FOCUS_AREAS.slice(0, 3)
      .map(
        (item, idx) => `
      <div class="reveal-up" style="transition-delay: ${idx * 0.08}s">
        <div class="challenge-row" data-testid="challenge-row-${item.id}">
          <span class="row-id">${item.num}</span>
          ${ICONS[item.icon](21, 'row-icon')}
          <h3>${item.name}</h3>
          <p>${item.challenge}</p>
          ${ICONS.arrowUpRight(20, 'row-arrow')}
        </div>
      </div>`
      )
      .join('');

    return `
      <section class="page-hero page-wrap">
        <div class="eyebrow">THE CHALLENGE</div>
        <h1>The signal is there.<br /><span class="gradient-text">Will we listen?</span></h1>
        <p>From classrooms to coastlines, people are already solving tomorrow’s problems. They need better tools, not louder promises.</p>
      </section>

      <section class="challenge-all page-wrap">
        <div class="challenge-list">${rowsHtml}</div>
        <div class="quote-panel">
          <span class="quote-mark">“</span>
          <p>Technology earns its place when it gives people more agency over the futures they are building.</p>
          <span class="quote-credit">— THE SENTIENT PRINCIPLE</span>
        </div>
      </section>

      ${ctaBannerHtml()}
    `;
  }

  function renderImpact() {
    const bars = '<i></i>'.repeat(7);
    const steps = [
      {
        phase: 'NOW',
        title: 'Listen',
        copy: 'Co-design with communities and make the first signals visible.',
      },
      {
        phase: 'NEXT',
        title: 'Learn',
        copy: 'Pilot locally. Measure honestly. Adapt without ego.',
      },
      {
        phase: 'THEN',
        title: 'Scale care',
        copy: 'Share what works so progress compounds beyond one place.',
      },
    ];

    const roadmapSteps = steps
      .map(
        (s, idx) => `
      <div class="reveal-up" style="transition-delay: ${idx * 0.12}s">
        <div class="roadmap-step">
          <span>${s.phase}</span>
          <div class="step-dot"></div>
          <h3>${s.title}</h3>
          <p>${s.copy}</p>
        </div>
      </div>`
      )
      .join('');

    return `
      <section class="page-hero page-wrap">
        <div class="eyebrow">IMPACT / 2025 → 2030</div>
        <h1>Measure the work.<br /><span class="gradient-text">Keep the hope.</span></h1>
        <p>We track the outcomes that matter to people and the planet—not vanity metrics.</p>
      </section>

      <section class="impact-section page-wrap">
        <div class="impact-metric">
          <span class="metric-big">+42<span>%</span></span>
          <span class="metric-label">projected learning<br />engagement</span>
          <div class="metric-chart">${bars}</div>
        </div>
        <div class="impact-metric green">
          <span class="metric-big">-18<span>%</span></span>
          <span class="metric-label">avoidable crop<br />resource use</span>
          <div class="metric-chart">${bars}</div>
        </div>
        <div class="impact-copy">
          <div class="eyebrow">A NORTH STAR, NOT A SCORECARD</div>
          <p>These are projected outcomes for pilot communities—an invitation to test, learn, and be held accountable to the people we serve.</p>
          <a class="text-link" data-testid="impact-collaborate-link" ${linkAttrs('/contact')}>Help shape the pilot ${ICONS.arrowUpRight(16)}</a>
        </div>
      </section>

      <section class="roadmap page-wrap">
        <div class="section-intro">
          <div class="eyebrow">THE LONG VIEW</div>
          <h2>A more useful kind of progress.</h2>
        </div>
        <div class="roadmap-line">${roadmapSteps}</div>
      </section>

      ${ctaBannerHtml()}
    `;
  }

  function renderAbout() {
    return `
      <section class="page-hero page-wrap">
        <div class="eyebrow">ABOUT SENTIENT</div>
        <h1>Built for the<br /><span class="gradient-text">long now.</span></h1>
        <p>We are a GenXCode Tech Fest team exploring what happens when AI is designed with humility, imagination, and a measurable sense of responsibility.</p>
      </section>

      <section class="about-grid page-wrap">
        <div class="about-statement">
          <div class="eyebrow">OUR VALUES</div>
          <h2>Progress is only progress when everyone can feel it.</h2>
        </div>
        <div class="values">
          <div class="reveal-up" style="transition-delay: 0s">
            <div class="value-item">
              <span>01</span>
              <div>
                <h3>Human agency</h3>
                <p>AI should expand a person’s choices, never quietly make them for them.</p>
              </div>
            </div>
          </div>
          <div class="reveal-up" style="transition-delay: 0.1s">
            <div class="value-item">
              <span>02</span>
              <div>
                <h3>Radical inclusion</h3>
                <p>The people closest to a challenge belong at the centre of its solution.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      ${ctaBannerHtml()}
    `;
  }

  function renderContactRightSlot() {
    if (state.contactSubmitted) {
      return `
        <div class="success-card" data-testid="contact-success">
          ${ICONS.circleCheck(40)}
          <h2>Signal received.</h2>
          <p>Thanks for reaching out. We’ll be in touch soon.</p>
          <a class="text-link" data-testid="contact-success-home" ${linkAttrs('/')}>Back to the beginning ${ICONS.arrowUpRight(16)}</a>
        </div>
      `;
    }

    return `
      <form class="contact-form" data-testid="contact-form" id="contact-form">
        <label>Name
          <input placeholder="Your name" required data-testid="contact-name-input" name="name" />
        </label>
        <label>Email
          <input placeholder="you@organisation.org" required data-testid="contact-email-input" type="email" name="email" />
        </label>
        <label>What are you exploring?
          <textarea name="message" placeholder="Tell us a little about the signal you’re following..." required data-testid="contact-message-input"></textarea>
        </label>
        ${state.contactError ? `<p class="form-error">${state.contactError}</p>` : ''}
        <button class="button button-primary" type="submit" data-testid="contact-submit-button" ${state.contactSubmitting ? 'disabled' : ''}>
          ${state.contactSubmitting ? 'Sending...' : 'Send the signal'} ${ICONS.arrowUpRight(17)}
        </button>
      </form>
    `;
  }

  function renderContact() {
    return `
      <section class="page-hero page-wrap">
        <div class="eyebrow">JOIN THE MOVEMENT</div>
        <h1>Bring a real<br /><span class="gradient-text">signal.</span></h1>
        <p>Have a challenge, a perspective, or a partnership in mind? We’d love to hear what the future looks like from where you stand.</p>
      </section>

      <section class="contact-layout page-wrap">
        <div class="contact-aside">
          <div class="eyebrow">START A CONVERSATION</div>
          <h2>Let’s make the next step feel possible.</h2>
          <div class="contact-meta">
            <span>${ICONS.mail(17)} hello@sentient.eco</span>
            <span><span class="green-dot"></span> Response within 48 hours</span>
          </div>
        </div>
        <div id="contact-form-slot">${renderContactRightSlot()}</div>
      </section>
    `;
  }

  function observeReveals() {
    const els = document.querySelectorAll('.reveal-up');
    if (!els.length) return;
    if (!('IntersectionObserver' in window)) {
      els.forEach((el) => el.classList.add('in-view'));
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('in-view');
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -30px 0px' }
    );
    els.forEach((el) => io.observe(el));
  }

  function bindHomeInteractions() {
    const heroArt = document.querySelector('[data-testid="hero-interactive-art"]');
    const heroOrb = document.querySelector('.hero-orb');
    const heroPhoto = document.querySelector('.hero-photo');
    if (heroArt && heroOrb && heroPhoto) {
      heroArt.addEventListener('mousemove', (e) => {
        const rect = heroArt.getBoundingClientRect();
        const x = (e.clientX - rect.left) / rect.width - 0.5;
        const y = (e.clientY - rect.top) / rect.height - 0.5;
        heroOrb.style.transform = `translate3d(${x * -24}px, ${y * -24}px, 0)`;
        heroPhoto.style.transform = `rotate(5deg) translate3d(${x * 16}px, ${y * 16}px, 0)`;
      });
      heroArt.addEventListener('mouseleave', () => {
        heroOrb.style.transform = 'none';
        heroPhoto.style.transform = 'rotate(5deg)';
      });
    }

    const signalNodes = document.querySelectorAll('.signal-node');
    const captionSlot = document.getElementById('signal-caption-slot');
    function activateSignal(id) {
      state.activeSignal = id;
      signalNodes.forEach((btn) => {
        btn.classList.toggle('active', btn.dataset.signalId === id);
      });
      const item = FOCUS_AREAS.find((f) => f.id === id);
      if (item && captionSlot) {
        captionSlot.innerHTML = `
          <div class="signal-caption">
            <span class="eyebrow">ACTIVE SIGNAL / <span>${item.num}</span></span>
            <strong>${item.shift}</strong>
          </div>
        `;
      }
    }

    signalNodes.forEach((btn) => {
      const id = btn.dataset.signalId;
      btn.addEventListener('mouseenter', () => activateSignal(id));
      btn.addEventListener('focus', () => activateSignal(id));
      btn.addEventListener('click', () => activateSignal(id));
    });
  }

  function bindSolutionsInteractions() {
    const tabs = document.querySelectorAll('.solution-tab');
    const detailSlot = document.getElementById('solution-detail-slot');
    tabs.forEach((tab) => {
      tab.addEventListener('click', () => {
        const id = tab.dataset.solutionId;
        state.activeSolutionId = id;
        tabs.forEach((t) => t.classList.toggle('active', t.dataset.solutionId === id));
        const item = FOCUS_AREAS.find((f) => f.id === id);
        if (item && detailSlot) {
          detailSlot.innerHTML = renderSolutionDetailHtml(item);
        }
      });
    });

    const areaSel = document.getElementById('planner-area');
    const scaleSel = document.getElementById('planner-scale');
    const goalSel = document.getElementById('planner-goal');
    const resultSlot = document.getElementById('planner-result-slot');

    function updatePlanner() {
      if (areaSel) state.planner.area = areaSel.value;
      if (scaleSel) state.planner.scale = scaleSel.value;
      if (goalSel) state.planner.goal = goalSel.value;
      if (resultSlot) resultSlot.innerHTML = renderPlannerResultHtml();
    }

    if (areaSel) areaSel.addEventListener('change', updatePlanner);
    if (scaleSel) scaleSel.addEventListener('change', updatePlanner);
    if (goalSel) goalSel.addEventListener('change', updatePlanner);
  }

  function bindContactInteractions() {
    const form = document.getElementById('contact-form');
    const slot = document.getElementById('contact-form-slot');
    if (!form || !slot) return;

    form.addEventListener('submit', async (e) => {
      e.preventDefault();
      state.contactSubmitting = true;
      state.contactError = '';
      const data = {
        name: form.elements.name.value.trim(),
        email: form.elements.email.value.trim(),
        message: form.elements.message.value.trim(),
      };

      try {
        if (!isFileProtocol) {
          const res = await fetch('/api/contact', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(data),
          });
          if (!res.ok && res.status !== 404 && res.status !== 405 && res.status !== 501) {
            throw new Error('Unable to send message right now.');
          }
        }
        state.contactSubmitted = true;
        state.contactSubmitting = false;
        slot.innerHTML = renderContactRightSlot();
      } catch (err) {
        state.contactSubmitting = false;
        state.contactError = err.message || 'Something went wrong. Please try again.';
        slot.innerHTML = renderContactRightSlot();
        bindContactInteractions();
      }
    });
  }

  function renderPage() {
    renderHeader();
    renderFooter();
    const main = document.getElementById('app-main');
    switch (state.route) {
      case '/solutions':
        main.innerHTML = renderSolutions();
        bindSolutionsInteractions();
        break;
      case '/challenge':
        main.innerHTML = renderChallenge();
        break;
      case '/impact':
        main.innerHTML = renderImpact();
        break;
      case '/about':
        main.innerHTML = renderAbout();
        break;
      case '/contact':
        main.innerHTML = renderContact();
        bindContactInteractions();
        break;
      default:
        main.innerHTML = renderHome();
        bindHomeInteractions();
        break;
    }
    observeReveals();
  }

  function navigate(path) {
    if (path !== '/contact') {
      state.contactSubmitted = false;
      state.contactError = '';
    }
    state.menuOpen = false;
    state.route = path;
    if (isFileProtocol) {
      window.location.hash = path;
    } else if (window.location.pathname !== path) {
      window.history.pushState({}, '', path);
    }
    renderPage();
    window.scrollTo({ top: 0, behavior: 'auto' });
  }

  document.addEventListener('click', (e) => {
    const toggle = e.target.closest('[data-testid="mobile-menu-button"]');
    if (toggle) {
      state.menuOpen = !state.menuOpen;
      renderHeader();
      return;
    }

    const link = e.target.closest('a[data-route]');
    if (link) {
      e.preventDefault();
      navigate(link.dataset.route);
    }
  });

  window.addEventListener('popstate', () => {
    state.route = getRouteFromLocation();
    state.menuOpen = false;
    renderPage();
  });

  window.addEventListener('hashchange', () => {
    if (isFileProtocol) {
      state.route = getRouteFromLocation();
      state.menuOpen = false;
      renderPage();
    }
  });

  state.route = getRouteFromLocation();
  renderPage();
})();
