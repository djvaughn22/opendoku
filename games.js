/* OpenDoku games registry — the ONE list that every game's 🧩 menu, footer
   nav, and the About page games list are built from. To add a game, add one
   line to the array — or publish through the StepInTheRing Game Engine,
   which inserts the new game above the __DOKU_GAMES_END__ marker itself.
   group: "photo" marks the signature photo games (listed first); everything
   else is an Original.
   Each page keeps static links in its HTML as a fallback; this script
   replaces them once it loads. */
window.OPENDOKU_GAMES = [
  { slug: "face-regions", emoji: "🎨", name: "Face Regions", blurb: "Add someone's photo, then place them once in every row, every column, and every color.", group: "photo" },
  { slug: "face-slide", emoji: "🖼️", name: "Face Slide", blurb: "Add someone's photo, then slide the tiles until their picture is whole again.", group: "photo" },
  { slug: "picture-sudoku", emoji: "🍓", name: "Picture Sudoku", blurb: "Sudoku with pictures instead of numbers. Start on 4×4, then try 6×6." },
  { slug: "mega-slide", emoji: "🌄", name: "Mega Slide", blurb: "Big slide puzzles with built-in pictures: 5×5, 6×6, and 7×7." },
  { slug: "slopedoku", emoji: "🏔️", name: "SlopeDoku", blurb: "Winter brain games in Roman numerals — bunny slope to double black diamond, plus Avalanche." },
  { slug: "surfdoku", emoji: "🌞", name: "SurfDoku", blurb: "Beach brain games in Roman numerals — kiddie pool to double red flag, plus Riptide." },
  { slug: "minedoku", emoji: "⛏️", name: "MineDoku", blurb: "Mine the numbers that don't belong — every row and column adds to its target. Surface Dig to The Core, plus Lantern memory digs and Cave-In." },
  // __DOKU_GAMES_END__ — the Game Engine inserts new games above this line.
];

(function () {
  var GAMES = window.OPENDOKU_GAMES;
  var HOME = "https://opendoku.com/";
  function esc(s) { var d = document.createElement("div"); d.textContent = s; return d.innerHTML; }
  function fill() {
    var here = location.pathname;

    var menu = document.getElementById("gamesMenu");
    if (menu) {
      // Photo games first, then a divider, then the Originals.
      var h = '<a href="' + HOME + '">🧩 All games</a>', split = false;
      GAMES.forEach(function (g) {
        if (g.group !== "photo" && !split && GAMES.some(function (x) { return x.group === "photo"; })) {
          h += '<div class="sep" aria-hidden="true"></div>';
          split = true;
        }
        h += '<a href="/' + g.slug + '/">' + esc(g.emoji) + " " + esc(g.name) + "</a>";
      });
      h += '<div class="sep" aria-hidden="true"></div><a href="' + HOME + 'about/">About OpenDoku</a>';
      menu.innerHTML = h;
    }

    var foot = document.getElementById("gamesFootNav");
    if (foot) {
      var parts = ['<a href="' + HOME + '">🧩 All games</a>'];
      GAMES.forEach(function (g) {
        if (here !== "/" + g.slug + "/") parts.push('<a href="/' + g.slug + '/">' + esc(g.emoji) + " " + esc(g.name) + "</a>");
      });
      parts.push('<a href="' + HOME + 'about/">About OpenDoku</a>');
      foot.innerHTML = parts.join(" &nbsp;·&nbsp; ");
    }

    var list = document.getElementById("gamesAboutList");
    if (list) {
      list.innerHTML = GAMES.map(function (g) {
        return '<li><a href="/' + g.slug + '/">' + esc(g.emoji) + " " + esc(g.name) + "</a> — " + esc(g.blurb) + "</li>";
      }).join("");
    }
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", fill);
  else fill();
})();

/* Install app (Dec 5 2026). The same control as every Open Mirror site (the hub's
   packages/openmirror-ui/OpenMirrorInstall.tsx, rewritten here in plain JS for
   OpenDoku's static pages; port changes by hand). The browser's own install prompt
   where one exists (Chrome, Edge, Samsung Internet), short steps everywhere else,
   hidden inside the installed app, opens from #install. Stores nothing, adds no
   service worker: puzzles still load from the internet. */
(function () {
  var deferred = null;
  window.addEventListener("beforeinstallprompt", function (e) { e.preventDefault(); deferred = e; });
  window.addEventListener("appinstalled", function () { deferred = null; var b = document.getElementById("odInstallRow"); if (b) b.remove(); });

  function standalone() {
    return navigator.standalone === true || ["standalone", "window-controls-overlay", "minimal-ui", "fullscreen"].some(function (m) {
      return window.matchMedia && window.matchMedia("(display-mode: " + m + ")").matches;
    });
  }
  function platform() {
    var ua = navigator.userAgent, tp = navigator.maxTouchPoints || 0;
    if (/iPhone|iPad|iPod/.test(ua) || (/Macintosh/.test(ua) && tp > 1)) return /CriOS|FxiOS|EdgiOS|OPiOS|GSA\//.test(ua) ? "ios-other" : "ios-safari";
    if (/Android/.test(ua)) return "android";
    if (/Firefox\//.test(ua)) return "firefox-desktop";
    if (/Edg\/|Chrome\/|Chromium\//.test(ua)) return "desktop-chromium";
    if (/Macintosh/.test(ua) && /Safari\//.test(ua)) return "mac-safari";
    return "other";
  }
  var SHARE = '<svg aria-hidden="true" viewBox="0 0 24 24" width="18" height="18" style="vertical-align:-3px"><path d="M12 3v12M7.5 7.5 12 3l4.5 4.5" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/><path d="M8 10H6.5A1.5 1.5 0 0 0 5 11.5v8A1.5 1.5 0 0 0 6.5 21h11a1.5 1.5 0 0 0 1.5-1.5v-8a1.5 1.5 0 0 0-1.5-1.5H16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>';
  var K = function (t) { return "<b>" + t + "</b>"; };
  var STEPS = {
    "ios-safari": "<ol><li>Tap " + K(SHARE + " Share") + " in Safari's toolbar. If you don't see it, tap " + K("•••") + " first.</li><li>Scroll down and tap " + K("Add to Home Screen") + ".</li><li>Leave " + K("Open as Web App") + " on if you see it, then tap " + K("Add") + ".</li></ol>",
    "ios-other": "<ol><li>Tap " + K(SHARE + " Share") + ". In Chrome and Edge it's next to the address bar.</li><li>Tap " + K("Add to Home Screen") + ", then " + K("Add") + ".</li><li>Don't see it? Open this page in Safari and add it from there.</li></ol>",
    "android": "<ol><li>Open the browser menu " + K("⋮") + ". In Samsung Internet it's " + K("≡") + ".</li><li>Tap " + K("Install app") + " or " + K("Add to Home screen") + ". In Samsung Internet: " + K("Add page to") + ", then " + K("Home screen") + ".</li><li>Confirm. The icon appears with your other apps.</li></ol>",
    "desktop-chromium": "<ol><li>Click the install icon at the right end of the address bar, if you see one.</li><li>Or open the browser menu. Chrome: " + K("Cast, save and share") + ", then " + K("Install page as app") + ". Edge: " + K("Apps") + ", then " + K("Install this site as an app") + ".</li></ol>",
    "mac-safari": "<ol><li>In the menu bar, choose " + K("File") + ", then " + K("Add to Dock") + " (macOS Sonoma or later).</li><li>Click " + K("Add") + ". It opens from the Dock or Launchpad like any app.</li></ol>",
    "firefox-desktop": "<p>Firefox on a computer doesn't install websites as apps. Open this page in Chrome, Edge or Safari to install it, or bookmark it here.</p>",
    "other": "<p>Look in your browser's menu for " + K("Install app") + " or " + K("Add to Home Screen") + ". If there isn't one, bookmark this page.</p>"
  };
  var CSS = "#gamesMenu .odinstall{display:flex;align-items:center;gap:10px;width:100%;min-height:44px;padding:10px 14px;border-radius:12px;font:inherit;font-weight:600;font-size:.92rem;color:var(--ink);background:none;border:0;cursor:pointer;text-align:left}" +
    "#gamesMenu .odinstall:hover{background:var(--btn)}" +
    ".od-install{margin:auto;inset:0;width:min(28rem,calc(100vw - 2rem));max-height:calc(100dvh - 2rem);overflow:auto;border:1px solid var(--border);border-radius:16px;padding:20px;background:var(--panel);color:var(--ink);box-shadow:0 20px 40px rgba(0,0,0,.45)}" +
    ".od-install::backdrop{background:rgba(2,6,23,.6)}.od-install h2{margin:0 0 10px;font-size:18px;font-weight:900}" +
    ".od-install ol{margin:0 0 12px;padding-left:1.3em;display:grid;gap:8px;font-size:15px;line-height:1.5}.od-install p{margin:0 0 10px;font-size:14.5px;line-height:1.5}" +
    ".od-install .note{font-size:13.5px;color:var(--dim)}.od-install b{white-space:nowrap}" +
    ".od-install .acts{display:flex;flex-wrap:wrap;gap:8px;margin-top:14px}.od-install .acts button{font:inherit;min-height:44px;padding:0 18px;border-radius:999px;font-weight:800;cursor:pointer;border:1px solid var(--border);background:var(--panel2);color:var(--ink)}" +
    ".od-install .acts .primary{background:var(--accent);color:var(--accentInk);border-color:var(--accent)}";

  var dialog;
  function ensureDialog() {
    if (dialog) return dialog;
    var st = document.createElement("style"); st.textContent = CSS; document.head.appendChild(st);
    dialog = document.createElement("dialog");
    dialog.className = "od-install";
    dialog.setAttribute("aria-labelledby", "odInstallTitle");
    dialog.addEventListener("click", function (e) { if (e.target === dialog) dialog.close(); });
    dialog.addEventListener("close", function () { var b = document.getElementById("gamesBtn"); if (b) b.focus(); });
    document.body.appendChild(dialog);
    return dialog;
  }
  function prompt() {
    var e = deferred; deferred = null;
    e.prompt();
    return e.userChoice;
  }
  function showSteps() {
    var d = ensureDialog(), p = platform();
    var apple = p === "ios-safari" || p === "ios-other" || p === "mac-safari";
    d.innerHTML = '<h2 id="odInstallTitle">Install OpenDoku</h2>' +
      (deferred ? "<p>Your browser can install OpenDoku as an app, with its own icon and window.</p>" : STEPS[p]) +
      '<p class="note">The app needs an internet connection, just like the website.' +
      (apple ? " On " + (p === "mac-safari" ? "this Mac" : "iPhone and iPad") + ", the installed app keeps its own saved data, separate from the browser." : "") + "</p>" +
      '<p class="note">Already installed? Open it from your home screen or app list.</p>' +
      '<div class="acts">' + (deferred ? '<button type="button" class="primary" data-act="install">Install OpenDoku</button>' : "") +
      '<button type="button" data-act="close" autofocus>Close</button></div>';
    d.querySelector('[data-act="close"]').onclick = function () { d.close(); };
    var ib = d.querySelector('[data-act="install"]');
    if (ib) ib.onclick = function () { d.close(); prompt(); };
    if (!d.open && d.showModal) d.showModal();
  }
  function open() {
    if (deferred) { prompt(); return; }
    showSteps();
  }
  function addRow() {
    var menu = document.getElementById("gamesMenu");
    if (!menu || standalone() || document.getElementById("odInstallRow")) return;
    ensureDialog();
    var wrap = document.createElement("div");
    wrap.id = "odInstallRow";
    wrap.innerHTML = '<div class="sep" aria-hidden="true"></div><button type="button" class="odinstall"><span aria-hidden="true">📲</span> Install app</button>';
    wrap.querySelector("button").addEventListener("click", function () {
      menu.hidden = true;
      var b = document.getElementById("gamesBtn"); if (b) b.setAttribute("aria-expanded", "false");
      open();
    });
    menu.appendChild(wrap);
  }
  function fromHash() {
    if (location.hash !== "#install" || standalone()) return;
    history.replaceState(null, "", location.pathname + location.search);
    showSteps();
  }
  function start() { addRow(); fromHash(); window.addEventListener("hashchange", fromHash); }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", start);
  else start();
})();
