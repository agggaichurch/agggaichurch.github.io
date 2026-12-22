(function () {
  "use strict";

  var DATA = window.AGGG_DATA;
  var I18N = window.AGGG_I18N;
  var LANGS = ["zh", "en", "ja"];
  var GROUPS = ["rev", "gospels", "ot"];
  var GROUP_KEY = { rev: "fRev", gospels: "fGospels", ot: "fOt" };
  var BOOK_ORDER = ["gen", "matt", "mark", "rev"];

  var root = document.documentElement;
  var $ = function (id) { return document.getElementById(id); };

  var state = {
    lang: LANGS.indexOf(root.getAttribute("data-lang")) >= 0 ? root.getAttribute("data-lang") : "zh",
    filter: "all",
    playlist: [],
    index: -1
  };

  function store(key, value) { try { localStorage.setItem(key, value); } catch (e) {} }
  function stored(key) { try { return localStorage.getItem(key); } catch (e) { return null; } }

  /* ── 文字 ───────────────────────────────────────────── */
  function t(key, vars) {
    var s = (I18N[state.lang] && I18N[state.lang][key]) || I18N.zh[key] || "";
    if (vars) Object.keys(vars).forEach(function (k) { s = s.split("{" + k + "}").join(vars[k]); });
    return s;
  }

  function el(tag, cls, text) {
    var n = document.createElement(tag);
    if (cls) n.className = cls;
    if (text != null) n.textContent = text;
    return n;
  }

  function videos() { return DATA.videos[state.lang] || []; }
  function channel(lang) { return DATA.channels[lang || state.lang]; }
  function channelUrl(lang) { return "https://www.youtube.com/" + channel(lang).handle; }

  function codeOf(v) {
    var b = DATA.books[v.book];
    return b.code + " · " + (v.ch == null ? t("special") : String(v.ch).padStart(2, "0"));
  }
  function longCodeOf(v) {
    var b = DATA.books[v.book];
    return b[state.lang] + " · " + (v.ch == null ? t("special") : t("chapter", { c: v.ch }));
  }

  function thumb(img, id, big) {
    img.alt = "";
    img.loading = "lazy";
    img.decoding = "async";
    // 缺圖時 YouTube 會回傳 120x90 的灰色佔位圖（不會觸發 error），所以載入後也要檢查尺寸
    var fallback = function () {
      img.onload = img.onerror = null;
      img.removeAttribute("srcset");
      img.removeAttribute("sizes");
      img.src = "https://i.ytimg.com/vi/" + id + "/hqdefault.jpg";
    };
    img.onerror = fallback;
    img.onload = function () { if (img.naturalWidth <= 120) fallback(); };
    img.src = "https://i.ytimg.com/vi/" + id + (big ? "/maxresdefault.jpg" : "/mqdefault.jpg");
    if (!big) {
      img.srcset = "https://i.ytimg.com/vi/" + id + "/mqdefault.jpg 320w, https://i.ytimg.com/vi/" + id + "/hq720.jpg 1280w";
      img.sizes = "(max-width: 640px) 100vw, 380px";
    }
    return img;
  }

  function player(id) {
    var f = document.createElement("iframe");
    f.src = "https://www.youtube-nocookie.com/embed/" + encodeURIComponent(id) +
      "?autoplay=1&rel=0&playsinline=1&hl=" + (state.lang === "zh" ? "zh-TW" : state.lang);
    f.title = "YouTube video player";
    f.allow = "accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share";
    f.referrerPolicy = "strict-origin-when-cross-origin";
    f.allowFullscreen = true;
    return f;
  }

  /* ── 靜態文字套用 ───────────────────────────────────── */
  function applyStrings() {
    var L = I18N[state.lang];
    root.lang = L.htmlLang;
    root.setAttribute("data-lang", state.lang);
    document.title = L.docTitle;
    var desc = document.querySelector('meta[name="description"]');
    if (desc) desc.setAttribute("content", L.docDesc);

    document.querySelectorAll("[data-i18n]").forEach(function (n) { n.textContent = t(n.getAttribute("data-i18n")); });
    document.querySelectorAll("[data-i18n-html]").forEach(function (n) { n.innerHTML = t(n.getAttribute("data-i18n-html")); });
    document.querySelectorAll("[data-i18n-aria]").forEach(function (n) { n.setAttribute("aria-label", t(n.getAttribute("data-i18n-aria"))); });
    document.querySelectorAll("[data-lang-btn]").forEach(function (b) {
      b.setAttribute("aria-pressed", String(b.getAttribute("data-lang-btn") === state.lang));
    });
    syncThemeLabel();
  }

  /* ── 首屏 ───────────────────────────────────────────── */
  function renderHero() {
    var v = videos()[0];
    var frame = $("stageFrame");
    frame.textContent = "";
    $("heroChannel").href = channelUrl();
    if (!v) { $("heroNow").textContent = ""; return; }

    $("heroNow").textContent = longCodeOf(v) + t("sep") + v.title;

    var b = el("button", "poster");
    b.type = "button";
    b.setAttribute("aria-label", t("play") + t("colon") + v.title);
    var img = thumb(document.createElement("img"), v.id, true);
    img.loading = "eager";
    b.appendChild(img);
    b.appendChild(el("span", "poster-play"));
    b.addEventListener("click", playHero);
    frame.appendChild(b);
  }

  function playHero() {
    var v = videos()[0];
    if (!v) return;
    var frame = $("stageFrame");
    var hadFocus = frame.contains(document.activeElement);
    var f = player(v.id);
    frame.textContent = "";
    frame.appendChild(f);
    if (hadFocus) f.focus();
    $("stage").scrollIntoView({ block: "center", behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" });
  }

  /* ── 啟示錄章節 ─────────────────────────────────────── */
  function renderChapters() {
    var total = DATA.books.rev.total;
    var byCh = {};
    videos().forEach(function (v) { if (v.book === "rev" && v.ch != null && !byCh[v.ch]) byCh[v.ch] = v; });
    var released = Object.keys(byCh).map(Number).sort(function (a, b) { return a - b; });
    var list = released.map(function (c) { return byCh[c]; });

    var ol = $("chapters");
    ol.textContent = "";
    for (var c = 1; c <= total; c++) {
      var li = document.createElement("li");
      var v = byCh[c];
      var cell;
      if (v) {
        cell = el("button", "chap");
        cell.type = "button";
        cell.title = v.title;
        cell.setAttribute("aria-label", t("revPlay", { c: c, title: v.title }));
        var img = document.createElement("img");
        img.alt = ""; img.loading = "lazy"; img.decoding = "async";
        img.src = "https://i.ytimg.com/vi/" + v.id + "/mqdefault.jpg";
        cell.appendChild(img);
        cell.appendChild(el("span", null, String(c)));
        cell.addEventListener("click", openTheater.bind(null, list, list.indexOf(v)));
      } else {
        cell = el("span", "chap", String(c));
        cell.title = t("revSoon", { c: c });
        cell.setAttribute("aria-label", t("revSoon", { c: c }));
        cell.setAttribute("role", "img");
      }
      li.appendChild(cell);
      ol.appendChild(li);
    }

    $("revCount").textContent = t("revCount", { n: released.length, t: total });
    $("revMeter").style.width = (released.length / total * 100).toFixed(1) + "%";

    var pl = channel().playlist;
    $("revMore").hidden = !pl;
    if (pl) $("revPlaylist").href = "https://www.youtube.com/playlist?list=" + pl;
  }

  /* ── 影片庫 ─────────────────────────────────────────── */
  function groupOf(v) { return DATA.books[v.book].group; }

  function filtered() {
    var all = videos();
    if (state.filter === "all") return all.slice();
    return all
      .filter(function (v) { return groupOf(v) === state.filter; })
      .sort(function (a, b) {
        var d = BOOK_ORDER.indexOf(a.book) - BOOK_ORDER.indexOf(b.book);
        if (d) return d;
        return (a.ch == null ? 999 : a.ch) - (b.ch == null ? 999 : b.ch);
      });
  }

  function renderFilters() {
    var all = videos();
    var counts = {};
    all.forEach(function (v) { counts[groupOf(v)] = (counts[groupOf(v)] || 0) + 1; });
    if (state.filter !== "all" && !counts[state.filter]) state.filter = "all";

    var box = $("filters");
    box.textContent = "";
    var items = [["all", t("fAll"), all.length]].concat(
      GROUPS.filter(function (g) { return counts[g]; }).map(function (g) { return [g, t(GROUP_KEY[g]), counts[g]]; })
    );
    items.forEach(function (it) {
      var b = el("button", null, it[1]);
      b.type = "button";
      b.setAttribute("aria-pressed", String(state.filter === it[0]));
      b.appendChild(el("small", null, String(it[2])));
      b.addEventListener("click", function () {
        state.filter = it[0];
        // 只更新狀態、不重建按鈕，鍵盤焦點才不會消失
        box.querySelectorAll("button").forEach(function (o) { o.setAttribute("aria-pressed", String(o === b)); });
        renderGrid();
      });
      box.appendChild(b);
    });
  }

  function renderGrid() {
    var list = filtered();
    var grid = $("grid");
    var ver = channel().version;
    grid.textContent = "";
    list.forEach(function (v, i) {
      var li = document.createElement("li");
      var card = el("button", "card");
      card.type = "button";
      card.setAttribute("aria-label", t("play") + t("colon") + longCodeOf(v) + t("sep") + v.title);

      var th = el("span", "thumb");
      th.appendChild(thumb(document.createElement("img"), v.id, false));
      th.appendChild(el("span", "go"));
      th.appendChild(el("span", "dur", v.len));
      card.appendChild(th);

      var meta = el("span", "card-meta");
      meta.appendChild(el("span", "card-code", codeOf(v)));
      meta.appendChild(el("span", "card-ver", ver ? DATA.books[v.book][state.lang] + " · " + ver : DATA.books[v.book][state.lang]));
      card.appendChild(meta);
      card.appendChild(el("span", "card-title", v.title));

      card.addEventListener("click", openTheater.bind(null, list, i));
      li.appendChild(card);
      grid.appendChild(li);
    });
    $("libCount").textContent = t(list.length === 1 ? "libCountOne" : "libCount", { n: list.length });
  }

  /* ── 頻道 ───────────────────────────────────────────── */
  function renderChannels() {
    var ul = $("channelList");
    ul.textContent = "";
    LANGS.forEach(function (lang) {
      var c = channel(lang);
      var li = document.createElement("li");
      var a = el("a", "chan" + (lang === state.lang ? " current" : ""));
      a.href = channelUrl(lang);
      a.target = "_blank";
      a.rel = "noopener";
      a.lang = I18N[lang].htmlLang;

      var flag = el("span", "chan-flag");
      flag.appendChild(el("span", null, c.label));
      if (lang === state.lang) {
        var note = el("em", null, t("chCurrent"));
        note.lang = I18N[state.lang].htmlLang;
        flag.appendChild(note);
      }
      a.appendChild(flag);
      a.appendChild(el("span", "chan-name", c.name));
      a.appendChild(el("span", "chan-handle", "youtube.com/" + c.handle));
      var go = el("span", "chan-go", t("chVisit") + " ↗");
      go.lang = I18N[state.lang].htmlLang;
      a.appendChild(go);

      li.appendChild(a);
      ul.appendChild(li);
    });
  }

  /* ── 播放視窗 ───────────────────────────────────────── */
  var theater = $("theater");

  function openTheater(list, i) {
    state.playlist = list;
    showInTheater(i);
    if (!theater.open) {
      if (typeof theater.showModal === "function") theater.showModal();
      else theater.setAttribute("open", "");
    }
    // 首屏若正在播放，先停掉，避免兩邊同時出聲
    if ($("stageFrame").querySelector("iframe")) renderHero();
  }

  function showInTheater(i) {
    var list = state.playlist;
    if (i < 0 || i >= list.length) return;
    state.index = i;
    var v = list[i];
    $("thCode").textContent = longCodeOf(v) + "  ·  " + (i + 1) + " / " + list.length;
    $("thTitle").textContent = v.title;
    $("thYt").href = "https://www.youtube.com/watch?v=" + encodeURIComponent(v.id);
    $("thPrev").disabled = i === 0;
    $("thNext").disabled = i === list.length - 1;
    // 焦點若停在剛被停用的按鈕上，移到還能用的按鈕，方向鍵才會繼續有效
    var active = document.activeElement;
    if (active && active.disabled && theater.contains(active)) {
      var alt = !$("thPrev").disabled ? $("thPrev") : !$("thNext").disabled ? $("thNext") : $("thClose");
      alt.focus();
    }
    var frame = $("thFrame");
    frame.textContent = "";
    frame.appendChild(player(v.id));
  }

  function closeTheater() {
    if (theater.open && typeof theater.close === "function") theater.close();
    else theater.removeAttribute("open");
  }

  theater.addEventListener("close", function () { $("thFrame").textContent = ""; state.index = -1; });
  theater.addEventListener("click", function (e) { if (e.target === theater) closeTheater(); });
  $("thClose").addEventListener("click", closeTheater);
  $("thPrev").addEventListener("click", function () { showInTheater(state.index - 1); });
  $("thNext").addEventListener("click", function () { showInTheater(state.index + 1); });
  theater.addEventListener("keydown", function (e) {
    if (e.target && e.target.tagName === "IFRAME") return;
    if (e.key === "ArrowLeft") showInTheater(state.index - 1);
    if (e.key === "ArrowRight") showInTheater(state.index + 1);
  });

  /* ── 日間／夜間 ─────────────────────────────────────── */
  function syncThemeLabel() {
    var dark = root.getAttribute("data-theme") !== "light";
    $("themeBtn").setAttribute("aria-label", t(dark ? "themeToLight" : "themeToDark"));
    var meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.setAttribute("content", dark ? "#08090f" : "#f7f2e8");
  }

  $("themeBtn").addEventListener("click", function () {
    var next = root.getAttribute("data-theme") === "light" ? "dark" : "light";
    root.setAttribute("data-theme", next);
    store("aggg-theme", next);
    syncThemeLabel();
  });

  if (window.matchMedia) {
    var mq = matchMedia("(prefers-color-scheme: light)");
    var onScheme = function (e) {
      if (stored("aggg-theme")) return; // 使用者手動選過就不再跟隨系統
      root.setAttribute("data-theme", e.matches ? "light" : "dark");
      syncThemeLabel();
    };
    if (mq.addEventListener) mq.addEventListener("change", onScheme);
    else if (mq.addListener) mq.addListener(onScheme);
  }

  /* ── 語言 ───────────────────────────────────────────── */
  function renderAll() {
    applyStrings();
    renderHero();
    renderChapters();
    renderFilters();
    renderGrid();
    renderChannels();
  }

  function setLang(lang) {
    if (LANGS.indexOf(lang) < 0 || lang === state.lang) return;
    state.lang = lang;
    store("aggg-lang", lang);
    closeTheater();
    if (/[?&]lang=/.test(location.search) && window.history && history.replaceState) {
      var url = new URL(location.href);
      url.searchParams.set("lang", lang);
      history.replaceState(null, "", url);
    }
    renderAll();
  }

  document.querySelectorAll("[data-lang-btn]").forEach(function (b) {
    b.addEventListener("click", function () { setLang(b.getAttribute("data-lang-btn")); });
  });

  $("heroPlay").addEventListener("click", playHero);

  /* ── 導覽列目前位置 ─────────────────────────────────── */
  function initSpy() {
    if (!("IntersectionObserver" in window)) return;
    var links = {};
    document.querySelectorAll("[data-nav]").forEach(function (a) { links[a.getAttribute("data-nav")] = a; });
    var visible = {};
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) { visible[e.target.id] = e.isIntersecting; });
      var current = null;
      ["revelation", "films", "about", "channels"].forEach(function (id) { if (visible[id]) current = current || id; });
      Object.keys(links).forEach(function (id) {
        links[id].classList.toggle("on", id === current);
        if (id === current) links[id].setAttribute("aria-current", "true");
        else links[id].removeAttribute("aria-current");
      });
    }, { rootMargin: "-45% 0px -50% 0px" });
    Object.keys(links).forEach(function (id) { var s = $(id); if (s) io.observe(s); });
  }

  /* ── 進場動畫 ───────────────────────────────────────── */
  function initReveal() {
    var nodes = document.querySelectorAll(".sec .wrap");
    if (!("IntersectionObserver" in window) || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); }
      });
    }, { rootMargin: "0px 0px -8% 0px" });
    nodes.forEach(function (n) { n.classList.add("reveal"); io.observe(n); });
  }

  $("year").textContent = String(new Date().getFullYear());
  renderAll();
  initSpy();
  initReveal();
})();
