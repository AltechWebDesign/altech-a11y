/*!
 * Altech Web Design - Accessibility Kit v1.0
 * Uso: <script src="URL/altech-a11y.js" defer></script>
 * Configuracion opcional por sitio (antes del script):
 *   <script>window.ALTECH_A11Y={contactEmail:"info@cliente.com",statementUrl:"/accessibility",position:"right",color:"#1a4fd8"};</script>
 */
(function () {
  "use strict";

  /* ---------- CONFIGURACION POR SITIO ---------- */
  var CONFIG = {
    statementUrl: "",   // Pagina de "Declaracion de accesibilidad" del sitio
    contactEmail: "",                 // Ej: "info@cliente.com" (se muestra en el panel)
    position: "right",                // "right" o "left" (el boton queda centrado verticalmente)
    color: "#1a4fd8",                 // Color del boton (contraste minimo 4.5:1 con blanco)
    audit: false                      // true = lista problemas en la consola (o usar ?a11y-audit en la URL)
  };

  var USER = window.ALTECH_A11Y || {};
  for (var key in USER) { if (Object.prototype.hasOwnProperty.call(USER, key)) CONFIG[key] = USER[key]; }

  if (window.__altechA11y) return;
  window.__altechA11y = true;

  var doc = document, html = doc.documentElement;
  var isES = (html.lang || navigator.language || "en").toLowerCase().indexOf("es") === 0;
  var T = isES ? {
    skip: "Saltar al contenido principal", open: "Opciones de accesibilidad",
    title: "Accesibilidad", text: "Tamaño de texto", contrast: "Alto contraste",
    links: "Subrayar enlaces", font: "Fuente legible", motion: "Detener animaciones",
    spacing: "Espaciado de texto", reset: "Restablecer", close: "Cerrar",
    statement: "Declaración de accesibilidad", contact: "¿Problemas de acceso? Escríbanos:"
  } : {
    skip: "Skip to main content", open: "Accessibility options",
    title: "Accessibility", text: "Text size", contrast: "High contrast",
    links: "Underline links", font: "Readable font", motion: "Stop animations",
    spacing: "Text spacing", reset: "Reset", close: "Close",
    statement: "Accessibility statement", contact: "Having trouble? Contact us:"
  };

  /* ---------- Almacenamiento seguro ---------- */
  var KEY = "altech_a11y_prefs";
  function load() { try { return JSON.parse(localStorage.getItem(KEY)) || {}; } catch (e) { return {}; } }
  function save(p) { try { localStorage.setItem(KEY, JSON.stringify(p)); } catch (e) {} }
  var prefs = load();

  /* ---------- Estilos ---------- */
  var css = [
    /* Foco visible para usuarios de teclado (WCAG 2.4.7) */
    ":focus-visible{outline:3px solid #ffbf47!important;outline-offset:2px!important;box-shadow:0 0 0 5px #000!important}",
    /* Enlace "saltar al contenido" (WCAG 2.4.1) */
    "#altech-skip{position:fixed;top:-100px;left:8px;z-index:2147483647;background:#000;color:#fff;padding:12px 18px;font:600 16px/1.2 Arial,sans-serif;border-radius:4px;text-decoration:underline}",
    "#altech-skip:focus{top:8px}",
    /* Respeta "reducir movimiento" del sistema (WCAG 2.3.3) */
    "@media (prefers-reduced-motion:reduce){*,*::before,*::after{animation-duration:.01ms!important;animation-iteration-count:1!important;transition-duration:.01ms!important;scroll-behavior:auto!important}}",
    /* Preferencias del usuario */
    "html.a11y-t1{font-size:115%!important}html.a11y-t2{font-size:130%!important}",
    "html.a11y-contrast body,html.a11y-contrast body *:not(#altech-a11y):not(#altech-a11y *){background-color:#000!important;color:#fff!important;border-color:#fff!important}",
    "html.a11y-contrast a:not(#altech-a11y *),html.a11y-contrast a:not(#altech-a11y *) *{color:#ffeb3b!important}",
    "html.a11y-links a:not(#altech-a11y *){text-decoration:underline!important;text-underline-offset:3px!important}",
    "html.a11y-font body *:not(#altech-a11y *):not(i):not([class*=icon]):not([class*=fa-]){font-family:Arial,Verdana,Helvetica,sans-serif!important}",
    "html.a11y-spacing body *:not(#altech-a11y *){line-height:1.5!important;letter-spacing:.12em!important;word-spacing:.16em!important}html.a11y-spacing p{margin-bottom:2em!important}",
    "html.a11y-motion *,html.a11y-motion *::before,html.a11y-motion *::after{animation:none!important;transition:none!important;scroll-behavior:auto!important}",
    /* Widget */
    "#altech-a11y{position:fixed;top:50%;transform:translateY(-50%);" + (CONFIG.position === "left" ? "left" : "right") + ":12px;z-index:2147483646;font:15px/1.4 Arial,Helvetica,sans-serif}",
    "#altech-a11y-btn{width:54px;height:54px;border-radius:50%;border:2px solid #fff;background:" + CONFIG.color + ";color:#fff;cursor:pointer;box-shadow:0 2px 10px rgba(0,0,0,.35);display:flex;align-items:center;justify-content:center;padding:0}",
    "#altech-a11y-btn svg{width:30px;height:30px}",
    "#altech-a11y-panel{position:absolute;top:50%;transform:translateY(-50%);" + (CONFIG.position === "left" ? "left" : "right") + ":66px;width:280px;max-width:calc(100vw - 90px);max-height:calc(100vh - 40px);overflow-y:auto;background:#fff;color:#111;border:2px solid #111;border-radius:10px;padding:14px;box-shadow:0 6px 24px rgba(0,0,0,.3)}",
    "#altech-a11y-panel[hidden]{display:none}",
    "#altech-a11y h2{font-size:18px;margin:0 0 10px;color:#111;font-family:Arial,sans-serif}",
    "#altech-a11y .a11y-opt{display:flex;width:100%;justify-content:space-between;align-items:center;margin:0 0 6px;padding:10px 12px;border:2px solid #555;border-radius:6px;background:#fff;color:#111;font:inherit;cursor:pointer;text-align:left}",
    "#altech-a11y .a11y-opt[aria-pressed=true]{background:#111;color:#fff;border-color:#111}",
    "#altech-a11y .a11y-row{display:flex;gap:6px;margin-top:8px}",
    "#altech-a11y .a11y-row button{flex:1;padding:9px;border:2px solid #111;border-radius:6px;background:#f2f2f2;color:#111;font:inherit;cursor:pointer}",
    "#altech-a11y a{color:#0b3cc1;text-decoration:underline}",
    "#altech-a11y p{margin:10px 0 0;font-size:13px;color:#222}"
  ].join("");
  var style = doc.createElement("style");
  style.id = "altech-a11y-css";
  style.textContent = css;
  doc.head.appendChild(style);

  /* ---------- Correcciones seguras ---------- */
  if (!html.getAttribute("lang")) html.setAttribute("lang", isES ? "es" : "en"); // WCAG 3.1.1

  // Destino del "saltar al contenido" (se busca al hacer clic, sirve tambien en sitios React/SPA)
  function findMain() {
    var sels = ["main", "[role=main]", "#main", "#content", "#main-content", ".main-content", "h1", "#root", "#app"];
    for (var i = 0; i < sels.length; i++) { var m = doc.querySelector(sels[i]); if (m) return m; }
    return null;
  }
  var skip = doc.createElement("a");
  skip.id = "altech-skip";
  skip.href = "#";
  skip.textContent = T.skip;
  skip.addEventListener("click", function (e) {
    e.preventDefault();
    var main = findMain(); if (!main) return;
    if (!main.hasAttribute("tabindex")) main.setAttribute("tabindex", "-1");
    main.focus(); main.scrollIntoView();
  });
  doc.body.insertBefore(skip, doc.body.firstChild);

  // Correcciones que se repiten cuando la pagina cambia (sitios React/SPA)
  function fixPage() {
  // Iframes sin titulo (WCAG 4.1.2)
  [].forEach.call(doc.querySelectorAll("iframe:not([title])"), function (f) {
    var s = (f.getAttribute("src") || "").toLowerCase();
    var t = s.indexOf("youtube") > -1 ? "YouTube video" : s.indexOf("vimeo") > -1 ? "Vimeo video" :
            s.indexOf("google.com/maps") > -1 ? (isES ? "Mapa de ubicación" : "Location map") : (isES ? "Contenido incrustado" : "Embedded content");
    f.setAttribute("title", t);
  });

  // Enlaces que abren en nueva pestaña: avisar a lectores de pantalla (WCAG 3.2.5)
  [].forEach.call(doc.querySelectorAll('a[target="_blank"]'), function (a) {
    if (!a.querySelector(".altech-sr")) {
      var sr = doc.createElement("span");
      sr.className = "altech-sr";
      sr.style.cssText = "position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0);white-space:nowrap";
      sr.textContent = isES ? " (se abre en una nueva pestaña)" : " (opens in a new tab)";
      a.appendChild(sr);
    }
    var rel = (a.getAttribute("rel") || "");
    if (rel.indexOf("noopener") === -1) a.setAttribute("rel", (rel + " noopener").trim());
  });
  }
  fixPage();
  var fixTimer;
  if (window.MutationObserver) {
    new MutationObserver(function () { clearTimeout(fixTimer); fixTimer = setTimeout(fixPage, 400); })
      .observe(doc.body, { childList: true, subtree: true });
  }

  /* ---------- Widget de preferencias ---------- */
  var OPTS = [
    { k: "contrast", label: T.contrast },
    { k: "links", label: T.links },
    { k: "font", label: T.font },
    { k: "spacing", label: T.spacing },
    { k: "motion", label: T.motion }
  ];

  function apply() {
    html.classList.remove("a11y-t1", "a11y-t2");
    if (prefs.text === 1) html.classList.add("a11y-t1");
    if (prefs.text === 2) html.classList.add("a11y-t2");
    OPTS.forEach(function (o) { html.classList.toggle("a11y-" + o.k, !!prefs[o.k]); });
    if (prefs.motion) [].forEach.call(doc.querySelectorAll("video[autoplay]"), function (v) { try { v.pause(); } catch (e) {} });
  }

  var wrap = doc.createElement("div");
  wrap.id = "altech-a11y";
  var icon = '<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false" fill="currentColor"><circle cx="12" cy="4" r="2"/><path d="M20 8.5c0 .6-.4 1-1 1.1l-4.5.6V13l1.9 7.2a1 1 0 0 1-1.9.6L12.6 15h-1.2l-1.9 5.8a1 1 0 0 1-1.9-.6L9.5 13v-2.8L5 9.6a1 1 0 0 1 .2-2c2.3.3 4.5.5 6.8.5s4.5-.2 6.8-.5c.7-.1 1.2.4 1.2.9z"/></svg>';
  var panelHTML = '<div id="altech-a11y-panel" role="dialog" aria-modal="false" aria-labelledby="altech-a11y-title" hidden>' +
    '<h2 id="altech-a11y-title">' + T.title + '</h2>' +
    '<button type="button" class="a11y-opt" data-k="text">' + T.text + ' <span aria-hidden="true" class="a11y-val"></span></button>' +
    OPTS.map(function (o) { return '<button type="button" class="a11y-opt" data-k="' + o.k + '" aria-pressed="false">' + o.label + '</button>'; }).join("") +
    '<div class="a11y-row"><button type="button" data-act="reset">' + T.reset + '</button><button type="button" data-act="close">' + T.close + '</button></div>' +
    (CONFIG.statementUrl ? '<p><a href="' + CONFIG.statementUrl + '">' + T.statement + '</a></p>' : "") +
    (CONFIG.contactEmail ? '<p>' + T.contact + ' <a href="mailto:' + CONFIG.contactEmail + '">' + CONFIG.contactEmail + '</a></p>' : "") +
    '</div>';
  wrap.innerHTML = panelHTML +
    '<button type="button" id="altech-a11y-btn" aria-expanded="false" aria-controls="altech-a11y-panel" aria-label="' + T.open + '" title="' + T.open + '">' + icon + '</button>';
  doc.body.appendChild(wrap);

  var btn = doc.getElementById("altech-a11y-btn");
  var panel = doc.getElementById("altech-a11y-panel");
  var sizes = ["100%", "115%", "130%"];

  function refresh() {
    [].forEach.call(panel.querySelectorAll(".a11y-opt"), function (b) {
      var k = b.getAttribute("data-k");
      if (k === "text") {
        var lvl = prefs.text || 0;
        b.querySelector(".a11y-val").textContent = sizes[lvl];
        b.setAttribute("aria-label", T.text + ": " + sizes[lvl]);
      } else {
        b.setAttribute("aria-pressed", prefs[k] ? "true" : "false");
      }
    });
  }

  function openPanel() { panel.hidden = false; btn.setAttribute("aria-expanded", "true"); panel.querySelector("button").focus(); }
  function closePanel() { panel.hidden = true; btn.setAttribute("aria-expanded", "false"); btn.focus(); }

  btn.addEventListener("click", function () { panel.hidden ? openPanel() : closePanel(); });
  panel.addEventListener("click", function (e) {
    var b = e.target.closest("button"); if (!b) return;
    var k = b.getAttribute("data-k"), act = b.getAttribute("data-act");
    if (k === "text") prefs.text = ((prefs.text || 0) + 1) % 3;
    else if (k) prefs[k] = !prefs[k];
    else if (act === "reset") prefs = {};
    else if (act === "close") return closePanel();
    save(prefs); apply(); refresh();
  });
  doc.addEventListener("keydown", function (e) {
    if (e.key === "Escape" && !panel.hidden) closePanel();
  });

  apply(); refresh();

  /* ---------- Auditoria en consola (solo para el equipo) ---------- */
  setTimeout(function () {
  if (CONFIG.audit || /[?&]a11y-audit/.test(location.search)) {
    var issues = [];
    [].forEach.call(doc.querySelectorAll("img:not([alt])"), function (el) { issues.push(["Imagen sin alt", el]); });
    [].forEach.call(doc.querySelectorAll("input:not([type=hidden]):not([type=submit]):not([type=button]), select, textarea"), function (el) {
      var ok = el.getAttribute("aria-label") || el.getAttribute("aria-labelledby") || el.getAttribute("title") ||
               (el.id && doc.querySelector('label[for="' + el.id + '"]')) || el.closest("label");
      if (!ok) issues.push(["Campo de formulario sin etiqueta", el]);
    });
    [].forEach.call(doc.querySelectorAll("button, a[href], [role=button]"), function (el) {
      if (el.closest("#altech-a11y")) return;
      var name = (el.textContent || "").trim() || el.getAttribute("aria-label") || el.getAttribute("title") ||
                 (el.querySelector("img[alt]:not([alt=''])"));
      if (!name) issues.push(["Botón/enlace sin nombre accesible", el]);
    });
    if (!doc.querySelector("h1")) issues.push(["La página no tiene H1", doc.body]);
    if (doc.querySelectorAll("h1").length > 1) issues.push(["Más de un H1 en la página", doc.body]);
    [].forEach.call(doc.querySelectorAll("video"), function (v) {
      if (!v.querySelector("track[kind=captions], track[kind=subtitles]")) issues.push(["Video sin subtítulos", v]);
    });
    console.group("%cAltech A11y audit: " + issues.length + " problema(s)", "color:#fff;background:#1a4fd8;padding:2px 6px");
    issues.forEach(function (i) { console.warn(i[0], i[1]); });
    console.info("Esto es una revisión automática parcial. Complementar con WAVE / axe DevTools y prueba manual con teclado y lector de pantalla.");
    console.groupEnd();
  }
  }, 2500);
})();
