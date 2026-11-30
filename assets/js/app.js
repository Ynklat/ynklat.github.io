/* ==========================================================================
   Ynklat's Hub — 卡片渲染、更多菜单、中英粒子切换入口与深浅色柔光过渡
   ========================================================================== */

(function () {
  "use strict";

  var HUB = window.Hub = window.Hub || {};
  var cfg = window.HUB_CONFIG || { sites: [], socials: [] };
  var topEl = document.getElementById("site-top");
  var themeBtn = document.getElementById("theme-toggle");
  var langBtn = document.getElementById("lang-toggle");
  var socialRow = document.getElementById("social-row");
  var siteGrid = document.getElementById("site-grid");
  var sitesCount = document.getElementById("sites-count");

  var LANG_KEY = "site-lang";
  var I18N = {
    zh: {
      skip: "跳到站点入口",
      "hero.title": '你好，我是 <span class="hl">Ynklat</span>。',
      "hero.lead": "把写下的文字、流动的光影与顺手的小工具，都收进同一片柔雾里。",
      "section.sites": "站点与项目"
    },
    en: {
      skip: "Skip to sites",
      "hero.title": 'Hi, I\'m <span class="hl">Ynklat</span>.',
      "hero.lead": "Gathering written notes, flowing light, and handy little web tools in one soft mist.",
      "section.sites": "Sites & Projects"
    }
  };

  var currentLang = "zh";
  try {
    var savedLang = localStorage.getItem(LANG_KEY);
    if (savedLang === "en" || savedLang === "zh") currentLang = savedLang;
  } catch (e) {}

  function scrollToInstant(y) {
    var root = document.documentElement;
    var prev = root.style.scrollBehavior;
    root.style.scrollBehavior = "auto";
    window.scrollTo(0, y);
    root.style.scrollBehavior = prev;
  }
  HUB.scrollToInstant = scrollToInstant;

  function syncScroll() {
    topEl.classList.toggle("is-scrolled", window.scrollY > 10);
  }
  window.addEventListener("scroll", syncScroll, { passive: true });
  syncScroll();

  /* ------------------------------------------------------------------------
     深浅色切换（380ms GPU opacity 柔光过渡）
     ------------------------------------------------------------------------ */
  function currentTheme() {
    return document.documentElement.getAttribute("data-theme") === "dark" ? "dark" : "light";
  }

  function syncThemeAria() {
    if (!themeBtn) return;
    var isDark = currentTheme() === "dark";
    themeBtn.setAttribute("aria-label", isDark
      ? (currentLang === "en" ? "Switch to light mode" : "切换到浅色模式")
      : (currentLang === "en" ? "Switch to dark mode" : "切换到深色模式"));
  }

  function applyTheme(next) {
    var sys = matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
    var veil = document.createElement("div");
    veil.className = "theme-veil";
    veil.style.background = currentTheme() === "dark" ? "#14111f" : "#fbf9fe";
    veil.style.opacity = "1";
    document.body.appendChild(veil);

    if (next === "dark") {
      document.documentElement.setAttribute("data-theme", "dark");
    } else {
      document.documentElement.removeAttribute("data-theme");
    }

    var metaTheme = document.querySelector('meta[name="theme-color"]');
    if (metaTheme) {
      metaTheme.content = next === "dark" ? "#14111f" : "#fbf9fe";
    }

    try {
      if (next === sys) {
        localStorage.removeItem("site-theme");
        localStorage.removeItem("site-theme-sys");
      } else {
        localStorage.setItem("site-theme", next);
        localStorage.setItem("site-theme-sys", sys);
      }
    } catch (e) {}

    syncThemeAria();

    requestAnimationFrame(function () {
      veil.style.transition = "opacity 380ms cubic-bezier(.22, 1, .36, 1)";
      veil.style.opacity = "0";
      setTimeout(function () {
        if (veil.parentNode) veil.parentNode.removeChild(veil);
      }, 420);
    });
  }

  if (themeBtn) {
    themeBtn.addEventListener("click", function () {
      applyTheme(currentTheme() === "dark" ? "light" : "dark");
    });
  }

  /* ------------------------------------------------------------------------
     右上角“更多”下拉胶囊菜单
     ------------------------------------------------------------------------ */
  var moreDropdown = document.querySelector(".nav-dropdown");
  if (moreDropdown) {
    var moreBtn = moreDropdown.querySelector(".nav-trigger");
    var closeMore = function () {
      if (moreDropdown.classList.contains("open")) {
        moreDropdown.classList.remove("open");
        if (moreBtn) moreBtn.setAttribute("aria-expanded", "false");
      }
    };
    if (moreBtn) {
      moreBtn.addEventListener("click", function (e) {
        e.stopPropagation();
        var willOpen = !moreDropdown.classList.contains("open");
        moreDropdown.classList.toggle("open", willOpen);
        moreBtn.setAttribute("aria-expanded", String(willOpen));
      });
    }
    document.addEventListener("click", function (e) {
      if (!moreDropdown.contains(e.target)) closeMore();
    });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape") closeMore();
    });
    window.addEventListener("scroll", closeMore, { passive: true });
  }

  /* ------------------------------------------------------------------------
     一次性构建社交胶囊与站点卡片（保留稳定 DOM 供粒子化重塑引擎原地采样）
     ------------------------------------------------------------------------ */
  function buildDom() {
    if (socialRow && cfg.socials.length) {
      var sFrag = document.createDocumentFragment();
      cfg.socials.forEach(function (item, idx) {
        I18N.zh["social." + idx + ".name"] = item.name;
        I18N.en["social." + idx + ".name"] = item.nameEn || item.name;

        var a = document.createElement("a");
        a.className = "social-pill";
        a.href = item.href;
        if (item.external) {
          a.target = "_blank";
          a.rel = "noopener noreferrer";
        }
        a.innerHTML =
          item.icon +
          '<span data-i18n="social.' + idx + '.name" data-i18n-morph>' + item.name + '</span>' +
          (item.handle ? '<span class="social-handle" data-i18n-morph>' + item.handle + '</span>' : '');
        sFrag.appendChild(a);
      });
      socialRow.appendChild(sFrag);
    }

    if (siteGrid && cfg.sites.length) {
      var gFrag = document.createDocumentFragment();
      cfg.sites.forEach(function (site, idx) {
        I18N.zh["site." + idx + ".tag"] = site.tag;
        I18N.en["site." + idx + ".tag"] = site.tagEn || site.tag;
        I18N.zh["site." + idx + ".desc"] = site.desc;
        I18N.en["site." + idx + ".desc"] = site.descEn || site.desc;
        I18N.zh["site." + idx + ".action"] = site.action;
        I18N.en["site." + idx + ".action"] = site.actionEn || site.action;

        var a = document.createElement("a");
        a.className = "site-card" + (site.featured ? " featured" : "");
        a.href = site.href;
        if (site.external) {
          a.target = "_blank";
          a.rel = "noopener noreferrer";
        }
        var toneClass = site.tone ? (" tone-" + site.tone) : "";
        a.innerHTML =
          '<div class="card-header">' +
            '<div class="card-title-group">' +
              '<span class="card-icon' + toneClass + '">' + site.icon + '</span>' +
              '<h3>' + site.title + '</h3>' +
            '</div>' +
            '<span class="card-tag" data-i18n="site.' + idx + '.tag">' + site.tag + '</span>' +
          '</div>' +
          '<div class="card-body">' +
            '<p data-i18n="site.' + idx + '.desc">' + site.desc + '</p>' +
          '</div>' +
          '<div class="card-foot">' +
            '<span class="card-path">' + site.pathLabel + '</span>' +
            '<span class="card-action" data-i18n="site.' + idx + '.action">' + site.action + '</span>' +
          '</div>';
        gFrag.appendChild(a);
      });
      siteGrid.appendChild(gFrag);
    }

    if (sitesCount) {
      I18N.zh["sites.count"] = "共 " + cfg.sites.length + " 个站点";
      I18N.en["sites.count"] = cfg.sites.length + (cfg.sites.length === 1 ? " site" : " sites");
      sitesCount.setAttribute("data-i18n", "sites.count");
    }
  }

  /* ------------------------------------------------------------------------
     原地更新语言文本（配合 lang-morph.js 粒子化重塑）
     ------------------------------------------------------------------------ */
  function applyLang(lang) {
    currentLang = lang === "en" ? "en" : "zh";
    var isEn = currentLang === "en";
    var dict = I18N[currentLang];
    document.documentElement.lang = isEn ? "en" : "zh-CN";

    document.querySelectorAll("[data-i18n]").forEach(function (el) {
      var key = el.getAttribute("data-i18n");
      if (dict[key] !== undefined) el.textContent = dict[key];
    });
    document.querySelectorAll("[data-i18n-html]").forEach(function (el) {
      var key = el.getAttribute("data-i18n-html");
      if (dict[key] !== undefined) el.innerHTML = dict[key];
    });

    if (langBtn) {
      var orbLang = langBtn.querySelector(".nav-orb-lang");
      var nextTxt = isEn ? "中" : "EN";
      if (orbLang && orbLang.textContent !== nextTxt) {
        orbLang.textContent = nextTxt;
        orbLang.classList.remove("is-flipping");
        void orbLang.offsetWidth;
        orbLang.classList.add("is-flipping");
      }
      langBtn.setAttribute("aria-label", isEn ? "切换到中文" : "Switch to English");
    }

    syncThemeAria();
    try { localStorage.setItem(LANG_KEY, currentLang); } catch (e) {}
  }

  HUB.applyLang = applyLang;

  /* 按需懒加载粒子切换引擎（与 newsroom 一致） */
  var morphLoading = false;
  var pendingLang = null;

  function loadAndSwitchLang(nextLang) {
    var reduced = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) {
      applyLang(nextLang);
      return;
    }
    if (typeof HUB.switchLangWithParticles === "function") {
      HUB.switchLangWithParticles(nextLang);
      return;
    }
    pendingLang = nextLang;
    if (morphLoading) return;
    morphLoading = true;

    var script = document.createElement("script");
    script.src = "assets/js/lang-morph.js";
    script.onload = function () {
      morphLoading = false;
      var target = pendingLang;
      pendingLang = null;
      if (typeof HUB.switchLangWithParticles === "function") {
        HUB.switchLangWithParticles(target);
      } else if (target) {
        applyLang(target);
      }
    };
    script.onerror = function () {
      morphLoading = false;
      var target = pendingLang;
      pendingLang = null;
      if (target) applyLang(target);
    };
    document.head.appendChild(script);
  }

  if (langBtn) {
    langBtn.addEventListener("click", function () {
      loadAndSwitchLang(currentLang === "zh" ? "en" : "zh");
    });
  }

  buildDom();
  applyLang(currentLang);
})();
