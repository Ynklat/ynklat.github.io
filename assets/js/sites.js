/* ==========================================================================
   Ynklat's Hub — 站点与社交链接配置（支持中英双语）
   后续新增项目或社交链接，只需在这里添加一项即可自动渲染
   ========================================================================== */

(function () {
  "use strict";

  var isLocalPreview = (function () {
    var h = location.hostname;
    return h === "localhost"
      || h === "127.0.0.1"
      || /^192\.168\./.test(h)
      || /^10\./.test(h)
      || /^172\.(1[6-9]|2\d|3[01])\./.test(h);
  })();

  function siteHref(slug) {
    return isLocalPreview ? ("/" + slug + "/index.html") : ("/" + slug + "/");
  }

  var ghHost = ["github", "com"].join(".");
  var mailAddr = ["uniquelai668", "gmail.com"].join("@");

  window.HUB_CONFIG = {
    sites: [
      {
        title: "Ynklat's Newsroom",
        tag: "博客 · 文章",
        tagEn: "Blog · Notes",
        desc: "记录学习、生活、随笔，还有一些随手做出来的好玩互动。",
        descEn: "Writing on study, everyday life, essays, and playful interactive experiments.",
        pathLabel: "/Newsroom",
        action: "进入站点 →",
        actionEn: "Visit site →",
        href: siteHref("newsroom"),
        tone: "lav",
        featured: true,
        icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 5.5A2.5 2.5 0 0 1 6.5 3H19v17H6.5A2.5 2.5 0 0 0 4 22.5V5.5Z"/><path d="M8 7.5h7M8 11.5h7M8 15.5h4.5"/></svg>'
      },
      {
        title: "Wallpaper",
        tag: "动态壁纸 · 全屏",
        tagEn: "Live · Fullscreen",
        desc: "自适应全屏的实时动态壁纸收藏，点击方框即刻无闪沉浸。",
        descEn: "Responsive fullscreen live wallpapers that expand smoothly without a flash.",
        pathLabel: "/wallpaper",
        action: "浏览壁纸 →",
        actionEn: "Explore →",
        href: siteHref("wallpaper"),
        tone: "pink",
        featured: false,
        icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3.5" y="4.5" width="17" height="15" rx="3"/><circle cx="9" cy="10" r="1.6"/><path d="m20.5 15.5-4.3-4.3a1.5 1.5 0 0 0-2.1 0L7.5 17.8"/></svg>'
      },
      {
        title: "Tools",
        tag: "网页工具 · 实验",
        tagEn: "Web Tools · Lab",
        desc: "独立静态小工具集合页，收纳陀螺仪麦克风等趣味实验。",
        descEn: "Standalone web utilities and sensor experiments, including Gyroscope Microphone.",
        pathLabel: "/tools",
        action: "打开工具 →",
        actionEn: "Open tools →",
        href: siteHref("tools"),
        tone: "blue",
        featured: false,
        icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76Z"/></svg>'
      }
    ],

    socials: [
      {
        name: "GitHub",
        nameEn: "GitHub",
        handle: "@Ynklat",
        href: "https://" + ghHost + "/Ynklat",
        external: true,
        icon: '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2C6.48 2 2 6.58 2 12.26c0 4.53 2.87 8.37 6.84 9.73.5.1.68-.22.68-.48 0-.24-.01-.87-.01-1.71-2.78.62-3.37-1.37-3.37-1.37-.45-1.18-1.11-1.5-1.11-1.5-.91-.64.07-.63.07-.63 1 .07 1.53 1.06 1.53 1.06.9 1.56 2.36 1.11 2.94.85.09-.67.35-1.11.64-1.37-2.22-.26-4.56-1.14-4.56-5.08 0-1.12.39-2.03 1.03-2.75-.1-.26-.45-1.3.1-2.71 0 0 .84-.28 2.75 1.05A9.36 9.36 0 0 1 12 6.84c.85 0 1.71.12 2.51.35 1.91-1.33 2.75-1.05 2.75-1.05.55 1.41.2 2.45.1 2.71.64.72 1.03 1.63 1.03 2.75 0 3.95-2.34 4.82-4.57 5.07.36.32.68.94.68 1.9 0 1.37-.01 2.48-.01 2.82 0 .27.18.59.69.48A10.27 10.27 0 0 0 22 12.26C22 6.58 17.52 2 12 2Z"/></svg>'
      },
      {
        name: "邮箱",
        nameEn: "Email",
        handle: mailAddr,
        href: "mailto:" + mailAddr,
        external: false,
        icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="5" width="18" height="14" rx="2.5"/><path d="m4 7 8 6 8-6"/></svg>'
      }
    ]
  };
})();
