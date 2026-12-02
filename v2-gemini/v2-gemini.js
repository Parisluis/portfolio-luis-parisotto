(function() {
  /* =========================================================
     AUTO-RESOLUTION: RELATIVE PATHS IN REPO / RAW GITHUB IN PREVIEW
  ========================================================= */
  const IS_REPO_HOST = location.hostname === 'parisluis.github.io' || location.hostname === 'localhost' || location.hostname === '127.0.0.1';
  const ASSET_BASE = IS_REPO_HOST ? '../' : 'https://raw.githubusercontent.com/Parisluis/portfolio-luis-parisotto/portfolio-v2-gemini/';
  const PAGE_BASE = IS_REPO_HOST ? '../' : 'https://parisluis.github.io/portfolio-luis-parisotto/';

  const assetUrl = (relPath) => ASSET_BASE + relPath;
  const pageUrl = (htmlFile) => PAGE_BASE + htmlFile;

  /* =========================================================
     REAL REPO ASSETS & 17 REAL HTML PAGES (portfolio-v2-gemini)
  ========================================================= */
  const REEL_SCENES = [
    {
      video: "assets/24/barbie-campania.mp4",
      poster: "assets/24/barbie-poster.webp",
      label: "REEL 01 · 24 STREET",
      title: "Campaña Barbie — Dirección de marketing y despliegue audiovisual",
      desc: "Video real de campaña en 24 Street con poster WebP liviano y pausa automática en modo movimiento reducido."
    },
    {
      video: "assets/mr-johns/noche.mp4",
      poster: "assets/mr-johns/noche-poster.webp",
      label: "REEL 02 · MR JOHN'S & WARHOL",
      title: "Atmósfera nocturna, eventos y comunicación de marca",
      desc: "Producción real de Mr John's & Warhol integrada en la dirección de marketing 2026."
    },
    {
      video: "assets/24/centro.mp4",
      poster: "assets/24/centro-0.webp",
      label: "REEL 03 · 24 STREET CENTRO",
      title: "Presencia en sucursales, gráfica espacial y experiencia física",
      desc: "Despliegue de identidad y comunicación en sucursal Centro de 24 Street."
    },
    {
      video: "assets/qmb-inauguracion-teaser.mp4",
      poster: "assets/video-poster.jpg",
      label: "REEL 04 · QUÉ MILA / BOBO!",
      title: "Teaser de inauguración y posicionamiento comercial",
      desc: "Lanzamiento audiovisual y sistema de identidad comercial para Qué Mila / Bobo!."
    }
  ];

  const PROJECTS = {
    "24street": {
      name: "24 Street",
      page: "24-street.html",
      year: "2025–2026",
      accent: "#C89B3C",
      accentSoft: "rgba(200, 155, 60, 0.16)",
      code: "CASO 01 · PERSONALIDAD NOCTURNA / HOSPITALITY",
      personality: "Acento dinámico: #C89B3C · Atmósfera cálida de hospitalidad y eventos",
      cover: "assets/24/espacio-01.webp",
      gallery: ["assets/24/espacio-01.webp", "assets/24/abasto-1.webp", "assets/24/caja-mundial.webp"],
      caption: "Fotografía real de sucursales, packaging y campañas de 24 Street.",
      challenge: "Ordenar y conducir la comunicación integral de marca, promociones, eventos, packaging y presencia en sucursales bajo una línea comercial coherente.",
      decisions: "Evolución desde gestión de marketing en 2025 hacia dirección de marketing en 2026 (24 Street y Mr John's & Warhol): planificación promocional, coordinación de proveedores, contenidos y pauta práctica en Meta Ads.",
      tags: "Dirección de Marketing · Meta Ads · Packaging · Eventos · Sucursales",
      deliverables: [
        "Planificación integral de campañas promocionales y calendario de eventos.",
        "Dirección creativa y coordinación de piezas gráficas, audiovisuales y packaging.",
        "Operación práctica en Meta Ads para difusión de promociones y eventos.",
        "Estandarización visual en sucursales, cartas digitales y canales sociales."
      ]
    },
    "medrano": {
      name: "Artist Medrano",
      page: "artist-medrano.html",
      year: "2025–2026",
      accent: "#2A8C82",
      accentSoft: "rgba(42, 140, 130, 0.18)",
      code: "CASO 02 · PERSONALIDAD CLÍNICA / SISTEMA OPERATIVO IA",
      personality: "Acento dinámico: #2A8C82 · Precisión funcional, diagnóstico y tecnología aplicada",
      cover: "assets/artist-medrano/color.webp",
      gallery: ["assets/artist-medrano/color.webp"],
      caption: "Identidad visual y solución operativa con app de diagnóstico capilar (GitHub Pages + Google Sheets).",
      challenge: "Resolver una necesidad operativa concreta del salón: registrar diagnósticos capilares y recuperar el historial de atención de forma rápida sin depender de software costoso.",
      decisions: "Además de contenidos y producción audiovisual, diseñé e implementé una solución digital funcional sobre GitHub Pages y Google Sheets asistida por IA.",
      tags: "Innovación IA · GitHub Pages · Google Sheets · Contenidos · Audiovisual",
      deliverables: [
        "Aplicación web de diagnóstico capilar con buscador rápido e historial estructurado.",
        "Integración práctica con Google Sheets como base de registro accesible para el negocio.",
        "Producción de contenidos y piezas audiovisuales alineadas a la identidad del salón."
      ]
    },
    "crazyjump": {
      name: "Crazy Park / Jumpark",
      page: "crazy-park.html",
      year: "2025–2026",
      accent: "#D94E34",
      accentSoft: "rgba(217, 78, 52, 0.18)",
      code: "CASO 03 · PERSONALIDAD CINÉTICA / ENTRETENIMIENTO",
      personality: "Acento dinámico: #D94E34 · Energía espacial, gran formato y dirección de arte",
      cover: "assets/crazy-park/panorama.webp",
      gallery: ["assets/crazy-park/panorama.webp", "assets/crazy-park/entrada.webp", "assets/jumpark/mural.webp"],
      caption: "Panorámica real de Crazy Park, accesos, zona gamer y mural de gran formato de Jumpark.",
      challenge: "Construir sistemas visuales reconocibles y de alto impacto espacial para parques de entretenimiento, acelerando la exploración visual sin perder coherencia de marca.",
      decisions: "Dirección de arte, diseño de mural de gran formato, sistemas visuales y flujos de producción asistida por IA respetando composiciones aprobadas y criterios de marca.",
      tags: "Dirección de Arte · Mural Gran Formato · Sistemas Visuales · IA Generativa",
      deliverables: [
        "Dirección de arte y desarrollo de sistema visual para espacios y comunicación.",
        "Composición de mural de gran formato y piezas gráficas promocionales.",
        "Producción visual asistida por IA con preservación de identidad y control de calidad."
      ]
    },
    "quemila": {
      name: "Qué Mila / Bobo!",
      page: "que-mila-bobo.html",
      year: "2024–2025",
      accent: "#D4822A",
      accentSoft: "rgba(212, 130, 42, 0.18)",
      code: "CASO 04 · PERSONALIDAD COMERCIAL / BRANDING GASTRONÓMICO",
      personality: "Acento dinámico: #D4822A · Identidad directa orientada a visibilidad y venta",
      cover: "assets/dia.webp",
      gallery: ["assets/dia.webp", "assets/noche.webp", "assets/carta.webp"],
      caption: "Identidad visual diurna/nocturna, carta y despliegue comercial de Qué Mila / Bobo!.",
      challenge: "Diferenciar propuestas gastronómicas en un mercado local muy competitivo mediante identidades memorables y aplicables a piezas comerciales cotidianas.",
      decisions: "Diseño de identidad visual y sistemas de aplicación comercial pensados para sostener ritmo de publicación, claridad de oferta y reconocimiento inmediato.",
      tags: "Branding · Identidad Visual · Gráfica Comercial · Fotografía y Retoque",
      deliverables: [
        "Desarrollo de identidad visual y lenguaje gráfico comercial.",
        "Aplicaciones en piezas publicitarias, cartelería, redes sociales y material promocional.",
        "Criterio visual consistente para campañas de venta directa."
      ]
    }
  };

  // ALL 17 REAL HTML PAGES IN portfolio-v2-gemini
  const ARCHIVE_ITEMS = [
    { brand: "24 Street", cat: "marketing", area: "Gastronomía y eventos", focus: "Dirección de marketing integral, campañas, Meta Ads, packaging y sucursales", page: "24-street.html", thumb: "assets/24/espacio-01.webp" },
    { brand: "Mr John's & Warhol", cat: "marketing", area: "Hospitality y eventos", focus: "Dirección de marketing (2026), campañas, cartas, vinilos y audiovisual", page: "mr-johns.html", thumb: "assets/mr-johns/campaign-0-preview.webp" },
    { brand: "Artist Medrano", cat: "tech", area: "Servicios / Salón", focus: "App de diagnóstico capilar (GitHub Pages + Sheets), contenidos y audiovisual", page: "artist-medrano.html", thumb: "assets/artist-medrano/color.webp" },
    { brand: "Crazy Park / Crazy Jump", cat: "branding", area: "Entretenimiento", focus: "Dirección de arte, identidad espacial, zona gamer y producción asistida por IA", page: "crazy-park.html", thumb: "assets/crazy-park/panorama.webp" },
    { brand: "Jumpark", cat: "branding", area: "Entretenimiento", focus: "Mural de gran formato, señalética, banderas y gráfica integral de parque", page: "jumpark.html", thumb: "assets/jumpark/mural.webp" },
    { brand: "Qué Mila / Bobo!", cat: "branding", area: "Gastronomía", focus: "Identidad visual, teaser audiovisual, carta y despliegue comercial", page: "que-mila-bobo.html", thumb: "assets/dia.webp" },
    { brand: "Concilio & Sarralde", cat: "marketing", area: "Servicios profesionales", focus: "Comunicación institucional y diseño corporativo (período 2021–oct 2026)", page: "concilio-sarralde.html", thumb: "assets/concilio/pagina-1.webp" },
    { brand: "Liverpool Rooftop", cat: "marketing", area: "Hospitality", focus: "Comunicación de marca, cartas editoriales, fachada y renders", page: "liverpool.html", thumb: "assets/liverpool/ambiente.webp" },
    { brand: "Cocineros Tucumanos", cat: "marketing", area: "Cultura gastronómica", focus: "Marca, contenidos y difusión digital", page: "cocineros-tucumanos.html", thumb: "assets/cocineros/marca.webp" },
    { brand: "Cristo B", cat: "tech", area: "Gastronomía / Digital", focus: "Sistema de carta QR digital y aplicaciones de marca", page: "cristo-b.html", thumb: "assets/cristo-b/cristo-b-puerto-qr-2025.webp" },
    { brand: "Metalar", cat: "tech", area: "Industria / Fundición", focus: "Web corporativa, gráfica sectorial y comunicación industrial", page: "metalar.html", thumb: "assets/metalar/portada-fundicion.webp" },
    { brand: "Vigamix", cat: "tech", area: "Industria / Construcción", focus: "Identidad, isologo y arquitectura visual web de productos", page: "vigamix.html", thumb: "assets/vigamix/identidad.webp" },
    { brand: "Super Ya", cat: "branding", area: "Retail / Comercio", focus: "Identidad, catálogo promocional y gift cards", page: "super-ya.html", thumb: "assets/super-ya/identidad.webp" },
    { brand: "Terzo", cat: "branding", area: "Gastronomía / Bebidas", focus: "Identidad visual y fotografía de producto", page: "terzo.html", thumb: "assets/terzo/producto-tinto.webp" },
    { brand: "TGT", cat: "branding", area: "Comercio", focus: "Identidad comercial y gráfica de frente", page: "tgt.html", thumb: "assets/tgt/frente-nuevo.webp" },
    { brand: "Adán Reymundo", cat: "branding", area: "Marca personal / Eventos", focus: "Comunicación visual y piezas promocionales", page: "adan-reymundo.html", thumb: "assets/adan/placa-2.webp" },
    { brand: "CPA", cat: "marketing", area: "Institucional", focus: "Presentaciones institucionales y piezas de comunicación", page: "cpa.html", thumb: "assets/cpa/diapositiva-1.webp" }
  ];

  const AI_TABS = {
    ops: {
      title: "Aplicación de diagnóstico capilar con buscador e historial",
      desc: "Frente a una necesidad operativa real del salón Artist Medrano, diseñé e implementé una herramienta digital web sobre GitHub Pages y Google Sheets / Apps Script para registrar diagnósticos y consultar historiales de manera ágil.",
      human: "Relevamiento del flujo real del negocio, arquitectura de información, diseño de interfaz, pruebas de uso y validación operativa.",
      assist: "Asistencia en estructuración de código, depuración rápida y documentación técnica sin depender de un equipo de desarrollo externo.",
      img: "assets/artist-medrano/color.webp",
      badge: "assets/artist-medrano/color.webp",
      note: "Sugerencia: sumar captura anonimizada de la app junto a este recurso.",
      steps: [
        "Detección del cuello de botella operativo en la atención diaria del cliente.",
        "Diseño de estructura de datos en Google Sheets + interfaz web responsiva.",
        "Validación de búsqueda rápida e historial desde celular en el punto de atención."
      ]
    },
    visual: {
      title: "Producción visual asistida preservando la identidad de marca",
      desc: "Integro herramientas generativas en la exploración conceptual, retoque y adaptación de piezas comerciales (como Crazy Park / Jumpark y marcas gastronómicas), acelerando entregas sin perder dirección de arte.",
      human: "Dirección de arte, composición final en Photoshop/CorelDRAW, control de marca y decisión sobre qué piezas pasan a producción.",
      assist: "Generación de variantes controladas, iteración rápida de referencias visuales y restauración/adaptación de activos.",
      img: "assets/jumpark/propuesta-mural.webp",
      badge: "assets/jumpark/propuesta-mural.webp",
      note: "Recurso real de propuesta de mural en Jumpark.",
      steps: [
        "Definición de brief comercial, referencias visuales y restricciones de marca.",
        "Iteración controlada con IA preservando identidad y legibilidad.",
        "Postproducción y cierre final con estándares de imprenta o pauta digital."
      ]
    },
    strategy: {
      title: "Sistemas de trabajo y auditoría con ChatGPT Projects y Gemini",
      desc: "Utilizo IA a diario como infraestructura de análisis estratégico: documentación de procesos, auditorías de UX/comunicación, revisión de copy comercial y estructuración de campañas.",
      human: "Criterio comercial B2B, priorización de negocio, validación con evidencia real y decisión final frente a clientes o equipos.",
      assist: "Contraste de hipótesis, redacción iterativa, sistematización de hallazgos y aceleración de entregables ejecutivos.",
      img: "assets/liverpool/renders-editorial-2024.webp",
      badge: "assets/liverpool/renders-editorial-2024.webp",
      note: "Recurso real de dirección editorial y visualización.",
      steps: [
        "Definición de fuente de verdad y reglas de evidencia (cero datos inventados).",
        "Contraste de escenarios de campaña, mensajes y arquitectura digital.",
        "Documentación accionable lista para equipo, proveedores o dirección."
      ]
    }
  };

  /* =========================================================
     STATE & PERFORMANCE / MOTION CONTROLS
  ========================================================= */
  let activeProjectKey = "24street";
  let activeReelIdx = 0;
  let webglEnabled = true;
  let reducedMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const isSmallScreen = () => window.innerWidth < 980;

  if (isSmallScreen() || reducedMotion) {
    webglEnabled = false;
  }

  const toggleWebglBtn = document.getElementById('toggle-webgl');
  const toggleMotionBtn = document.getElementById('toggle-motion');
  const mobileMotionBtn = document.getElementById('mobile-toggle-motion');
  const telemetryEl = document.getElementById('perf-telemetry');
  const webglCanvas = document.getElementById('webgl-canvas');
  const reelVideoEl = document.getElementById('reel-video');

  function syncReelPlayback() {
    if (!reelVideoEl) return;
    if (reducedMotion) {
      reelVideoEl.pause();
      document.getElementById('reel-status').textContent = 'PAUSADO (MOVIMIENTO REDUCIDO)';
    } else {
      const p = reelVideoEl.play();
      if (p && p.catch) p.catch(() => {});
      document.getElementById('reel-status').textContent = 'MP4 + POSTER WEBP';
    }
  }

  function renderReelScene(idx) {
    const s = REEL_SCENES[idx];
    if (!s) return;
    activeReelIdx = idx;
    document.querySelectorAll('.reel-ch-btn').forEach((b, i) => b.classList.toggle('active', i === idx));
    document.getElementById('reel-path').textContent = s.video;
    document.getElementById('reel-scene-label').textContent = s.label;
    document.getElementById('reel-scene-title').textContent = s.title;
    document.getElementById('reel-scene-desc').textContent = s.desc;

    if (reelVideoEl) {
      reelVideoEl.poster = assetUrl(s.poster);
      reelVideoEl.src = assetUrl(s.video);
      reelVideoEl.load();
      syncReelPlayback();
    }
  }

  function updateControlUI() {
    document.body.classList.toggle('reduced-motion', reducedMotion);
    if (toggleWebglBtn) {
      toggleWebglBtn.setAttribute('aria-pressed', String(webglEnabled));
      toggleWebglBtn.textContent = webglEnabled ? 'WebGL: ON' : 'WebGL: OFF';
    }
    if (toggleMotionBtn) {
      toggleMotionBtn.setAttribute('aria-pressed', String(reducedMotion));
      toggleMotionBtn.textContent = reducedMotion ? 'Motion: REDUCED' : 'Motion: FULL';
    }
    if (mobileMotionBtn) {
      mobileMotionBtn.textContent = reducedMotion ? 'Movimiento: Reducido' : 'Movimiento: Completo';
    }
    if (webglCanvas) {
      webglCanvas.style.opacity = webglEnabled ? '0.55' : '0';
    }
    syncReelPlayback();
  }

  function showToast(msg) {
    const t = document.getElementById('toast');
    t.textContent = msg;
    t.classList.add('show');
    clearTimeout(t._timer);
    t._timer = setTimeout(() => t.classList.remove('show'), 2600);
  }

  /* =========================================================
     SURGICAL WEBGL SHADER (THREE.JS — LIGHTWEIGHT & TOGGLEABLE)
  ========================================================= */
  let renderer = null, scene = null, camera = null, mesh = null, rafId = null;
  let pointerX = 0.5, pointerY = 0.5;
  let fpsFrames = 0, fpsLast = performance.now(), currentFps = 60;

  function initWebGL() {
    if (!window.THREE || !webglCanvas) return false;
    try {
      renderer = new THREE.WebGLRenderer({ canvas: webglCanvas, alpha: true, antialias: false, powerPreference: 'low-power' });
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.5));
      resizeWebGL();

      scene = new THREE.Scene();
      camera = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);

      const uniforms = {
        u_time: { value: 0 },
        u_res: { value: new THREE.Vector2(webglCanvas.clientWidth || 1200, webglCanvas.clientHeight || 800) },
        u_mouse: { value: new THREE.Vector2(0.5, 0.5) }
      };

      const material = new THREE.ShaderMaterial({
        uniforms,
        transparent: true,
        vertexShader: `
          varying vec2 vUv;
          void main() {
            vUv = uv;
            gl_Position = vec4(position, 1.0);
          }
        `,
        fragmentShader: `
          uniform float u_time;
          uniform vec2 u_res;
          uniform vec2 u_mouse;
          varying vec2 vUv;

          void main() {
            vec2 st = vUv;
            float wave1 = sin(st.x * 5.0 + u_time * 0.25 + u_mouse.x * 1.4) * 0.5 + 0.5;
            float wave2 = cos(st.y * 4.0 - u_time * 0.18 + u_mouse.y * 1.2) * 0.5 + 0.5;
            float contour = smoothstep(0.46, 0.50, fract((wave1 * 0.6 + wave2 * 0.4) * 4.5))
                          - smoothstep(0.50, 0.54, fract((wave1 * 0.6 + wave2 * 0.4) * 4.5));
            vec3 baseColor = vec3(0.78, 0.61, 0.24);
            float vignette = smoothstep(1.15, 0.15, distance(st, vec2(0.68, 0.42)));
            float alpha = contour * 0.26 * vignette;
            gl_FragColor = vec4(baseColor, alpha);
          }
        `
      });

      mesh = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), material);
      scene.add(mesh);
      return true;
    } catch (e) {
      return false;
    }
  }

  function resizeWebGL() {
    if (!renderer || !webglCanvas) return;
    const w = webglCanvas.parentElement ? webglCanvas.parentElement.clientWidth : window.innerWidth;
    const h = webglCanvas.parentElement ? webglCanvas.parentElement.clientHeight : window.innerHeight;
    renderer.setSize(w, h, false);
    if (mesh && mesh.material.uniforms) {
      mesh.material.uniforms.u_res.value.set(w, h);
    }
  }

  function animateWebGL(now) {
    if (!webglEnabled || reducedMotion || !renderer) {
      rafId = null;
      return;
    }
    rafId = requestAnimationFrame(animateWebGL);
    mesh.material.uniforms.u_time.value = now * 0.001;
    mesh.material.uniforms.u_mouse.value.x += (pointerX - mesh.material.uniforms.u_mouse.value.x) * 0.05;
    mesh.material.uniforms.u_mouse.value.y += (pointerY - mesh.material.uniforms.u_mouse.value.y) * 0.05;
    renderer.render(scene, camera);

    fpsFrames++;
    if (now - fpsLast >= 1000) {
      currentFps = Math.round((fpsFrames * 1000) / (now - fpsLast));
      fpsFrames = 0;
      fpsLast = now;
      updateTelemetry();
    }
  }

  function startOrStopWebGL() {
    if (rafId) {
      cancelAnimationFrame(rafId);
      rafId = null;
    }
    if (webglEnabled && !reducedMotion) {
      if (!renderer) {
        const ok = initWebGL();
        if (!ok) {
          webglEnabled = false;
          updateControlUI();
          updateTelemetry();
          return;
        }
      }
      fpsLast = performance.now();
      fpsFrames = 0;
      rafId = requestAnimationFrame(animateWebGL);
    }
    updateTelemetry();
  }

  function updateTelemetry() {
    if (!telemetryEl) return;
    const mode = isSmallScreen() ? 'MÓVIL (FALLBACK LIVIANO)' : 'ESCRITORIO';
    const glStatus = webglEnabled && !reducedMotion ? `WEBGL ACTIVO (~${currentFps} FPS)` : 'WEBGL INACTIVO (0% GPU)';
    const motStatus = reducedMotion ? 'MOVIMIENTO REDUCIDO' : 'GSAP EDITORIAL';
    const pathMode = IS_REPO_HOST ? 'RUTAS RELATIVAS' : 'PREVIEW RAMA portfolio-v2-gemini';
    telemetryEl.textContent = `TELEMETRÍA: ${mode} · ${glStatus} · ${motStatus} · ${pathMode}`;
  }

  window.addEventListener('pointermove', (e) => {
    pointerX = e.clientX / Math.max(window.innerWidth, 1);
    pointerY = 1 - (e.clientY / Math.max(window.innerHeight, 1));
  }, { passive: true });

  window.addEventListener('resize', () => {
    resizeWebGL();
    updateTelemetry();
  });

  /* =========================================================
     INTERACTIVE HANDLERS
  ========================================================= */
  document.querySelectorAll('.reel-ch-btn').forEach((btn) => {
    btn.addEventListener('click', () => renderReelScene(Number(btn.dataset.reel)));
  });

  function renderActiveProject(key) {
    const p = PROJECTS[key];
    if (!p) return;
    activeProjectKey = key;
    document.documentElement.style.setProperty('--accent-project', p.accent);
    document.documentElement.style.setProperty('--accent-project-soft', p.accentSoft);

    document.querySelectorAll('.project-item').forEach((btn) => {
      const isAct = btn.dataset.project === key;
      btn.classList.toggle('active', isAct);
      btn.setAttribute('aria-selected', String(isAct));
    });

    const imgEl = document.getElementById('pv-img');
    imgEl.src = assetUrl(p.cover);
    imgEl.alt = `${p.name} — vista previa real`;

    document.getElementById('pv-code').textContent = p.code;
    document.getElementById('pv-asset-path').textContent = p.cover;
    document.getElementById('pv-personality').textContent = p.personality;
    document.getElementById('pv-caption').textContent = p.caption;
    document.getElementById('pv-challenge').textContent = p.challenge;
    document.getElementById('pv-decisions').textContent = p.decisions;
    document.getElementById('pv-tags').textContent = p.tags;

    const linkEl = document.getElementById('pv-page-link');
    linkEl.href = pageUrl(p.page);
    linkEl.textContent = `Abrir ${p.page} →`;

    if (window.gsap && !reducedMotion) {
      gsap.fromTo('#project-preview', { opacity: 0.45, y: 8 }, { opacity: 1, y: 0, duration: 0.35, ease: 'power2.out' });
    }
  }

  document.querySelectorAll('.project-item').forEach((btn) => {
    btn.addEventListener('click', () => renderActiveProject(btn.dataset.project));
  });

  function renderArchive(filter) {
    const tbody = document.getElementById('archive-tbody');
    const rows = filter === 'all' ? ARCHIVE_ITEMS : ARCHIVE_ITEMS.filter(i => i.cat === filter);
    tbody.innerHTML = rows.map(item => `
      <tr>
        <td>
          <div class="archive-brand-cell">
            <img class="archive-thumb" src="${assetUrl(item.thumb)}" alt="${item.brand}" loading="lazy">
            <span>${item.brand}</span>
          </div>
        </td>
        <td>${item.area}</td>
        <td>${item.focus}</td>
        <td>
          <a class="archive-link" href="${pageUrl(item.page)}" target="_blank" rel="noopener noreferrer">${item.page} &rarr;</a>
        </td>
      </tr>
    `).join('');
  }

  document.querySelectorAll('.filter-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      renderArchive(btn.dataset.filter);
    });
  });

  function renderAiTab(key) {
    const d = AI_TABS[key];
    if (!d) return;
    document.querySelectorAll('.ai-tab-btn').forEach((b) => {
      const act = b.dataset.ai === key;
      b.classList.toggle('active', act);
      b.setAttribute('aria-selected', String(act));
    });
    document.getElementById('ai-title').textContent = d.title;
    document.getElementById('ai-desc').textContent = d.desc;
    document.getElementById('ai-human').textContent = d.human;
    document.getElementById('ai-assist').textContent = d.assist;
    document.getElementById('ai-img').src = assetUrl(d.img);
    document.getElementById('ai-img').alt = d.title;
    document.getElementById('ai-badge').textContent = d.badge;
    document.getElementById('ai-note').textContent = d.note;
    document.getElementById('ai-steps').innerHTML = d.steps.map((st, i) => `
      <div class="ai-flow-step">
        <span class="ai-flow-idx">0${i + 1}</span>
        <span>${st}</span>
      </div>
    `).join('');
  }

  document.querySelectorAll('.ai-tab-btn').forEach((btn) => {
    btn.addEventListener('click', () => renderAiTab(btn.dataset.ai));
  });

  function openModal(id) {
    const el = document.getElementById(id);
    if (!el) return;
    el.classList.add('open');
    document.body.style.overflow = 'hidden';
  }

  function closeAllModals() {
    document.querySelectorAll('.modal-backdrop.open').forEach(m => m.classList.remove('open'));
    document.body.style.overflow = '';
  }

  document.getElementById('open-case-btn').addEventListener('click', () => {
    const p = PROJECTS[activeProjectKey];
    if (!p) return;
    document.getElementById('cm-kicker').textContent = p.code;
    document.getElementById('cm-title').textContent = p.name;
    document.getElementById('cm-meta').textContent = `${p.year} · ${p.tags}`;
    document.getElementById('cm-gallery').innerHTML = p.gallery.map(src => `<img src="${assetUrl(src)}" alt="${p.name}">`).join('');
    document.getElementById('cm-context').textContent = p.challenge;
    document.getElementById('cm-decisions').textContent = p.decisions;
    document.getElementById('cm-deliverables').innerHTML = p.deliverables.map(item => `<li>${item}</li>`).join('');
    document.getElementById('cm-page-note').textContent = `Página conectada en repositorio: ${p.page}`;
    document.getElementById('cm-page-link').href = pageUrl(p.page);
    openModal('case-modal');
  });

  ['open-cv-nav', 'open-cv-hero', 'open-cv-footer', 'open-cv-mobile'].forEach((id) => {
    const el = document.getElementById(id);
    if (el) el.addEventListener('click', () => {
      document.getElementById('mobile-drawer').classList.remove('open');
      openModal('cv-modal');
    });
  });

  document.querySelectorAll('[data-close-modal]').forEach((btn) => {
    btn.addEventListener('click', closeAllModals);
  });

  document.querySelectorAll('.modal-backdrop').forEach((backdrop) => {
    backdrop.addEventListener('click', (e) => {
      if (e.target === backdrop) closeAllModals();
    });
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeAllModals();
  });

  const menuToggle = document.getElementById('menu-toggle');
  const mobileDrawer = document.getElementById('mobile-drawer');
  menuToggle.addEventListener('click', () => {
    const open = mobileDrawer.classList.toggle('open');
    menuToggle.setAttribute('aria-expanded', String(open));
    menuToggle.textContent = open ? 'Cerrar' : 'Menú';
  });
  document.querySelectorAll('.mobile-nav-link').forEach((lnk) => {
    lnk.addEventListener('click', () => {
      mobileDrawer.classList.remove('open');
      menuToggle.setAttribute('aria-expanded', 'false');
      menuToggle.textContent = 'Menú';
    });
  });

  function copyText(text, successMsg) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(() => showToast(successMsg)).catch(() => fallbackCopy(text, successMsg));
    } else {
      fallbackCopy(text, successMsg);
    }
  }

  function fallbackCopy(text, successMsg) {
    const ta = document.createElement('textarea');
    ta.value = text;
    ta.style.position = 'fixed';
    ta.style.opacity = '0';
    document.body.appendChild(ta);
    ta.select();
    try { document.execCommand('copy'); showToast(successMsg); } catch (e) { showToast('No se pudo copiar automáticamente.'); }
    document.body.removeChild(ta);
  }

  document.getElementById('copy-email-btn').addEventListener('click', () => {
    copyText('parisottoluis@gmail.com', 'Correo copiado: parisottoluis@gmail.com');
  });

  document.getElementById('copy-cv-summary').addEventListener('click', () => {
    const summary = "Luis Germán Parisotto — Gerente / Director de Marketing | Estrategia Comercial B2B (DISCAR | Visa Argentina – Prisma Medios de Pago / LaPos, actualmente Payway), Dirección de Marketing y Comunicación (24 Street / Mr John's & Warhol / Concilio & Sarralde), Meta Ads, Dirección Creativa e IA Aplicada. Contacto: parisottoluis@gmail.com | +54 9 381 385 3435.";
    copyText(summary, 'Resumen ejecutivo copiado al portapapeles.');
  });

  toggleWebglBtn.addEventListener('click', () => {
    if (reducedMotion) {
      showToast('Desactivá "Motion: REDUCED" para habilitar el shader WebGL.');
      return;
    }
    webglEnabled = !webglEnabled;
    updateControlUI();
    startOrStopWebGL();
    showToast(webglEnabled ? 'Shader WebGL activado.' : 'Shader WebGL desactivado (0% GPU).');
  });

  function handleMotionToggle() {
    reducedMotion = !reducedMotion;
    if (reducedMotion) webglEnabled = false;
    updateControlUI();
    startOrStopWebGL();
    showToast(reducedMotion ? 'Modo movimiento reducido activado.' : 'Animaciones editoriales activadas.');
  }

  toggleMotionBtn.addEventListener('click', handleMotionToggle);
  mobileMotionBtn.addEventListener('click', handleMotionToggle);

  function initAnimations() {
    if (!window.gsap || reducedMotion) return;
    gsap.registerPlugin(ScrollTrigger);

    gsap.from('.reveal-hero', {
      y: 24,
      opacity: 0,
      duration: 0.8,
      stagger: 0.09,
      ease: 'power3.out',
      clearProps: 'transform,opacity'
    });

    document.querySelectorAll('.reveal-up').forEach((el) => {
      gsap.from(el, {
        y: 26,
        opacity: 0,
        duration: 0.72,
        ease: 'power2.out',
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: el,
          start: 'top 86%',
          once: true
        }
      });
    });
  }

  // Initial render
  renderReelScene(0);
  renderActiveProject('24street');
  renderArchive('all');
  renderAiTab('ops');
  updateControlUI();
  startOrStopWebGL();
  initAnimations();
})();
