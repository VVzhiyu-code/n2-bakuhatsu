/* 离线缓存。外壳文件在安装时全部缓存；录音和字体用到时才缓存，避免第一次打开就下载几十 MB */
const VERSION = "mvyw30fp";
const BASE = "/n2-bakuhatsu";
const SHELL = ["/n2-bakuhatsu/_next/static/chunks/093czmi0_vesj.js","/n2-bakuhatsu/_next/static/chunks/0_t84qivoyd50.js","/n2-bakuhatsu/_next/static/chunks/0b00li5fq2w98.js","/n2-bakuhatsu/_next/static/chunks/0cz1d0mv5g_q7.js","/n2-bakuhatsu/_next/static/chunks/0eb1mnimdkfnz.css","/n2-bakuhatsu/_next/static/chunks/0gygfz99dzzfu.js","/n2-bakuhatsu/_next/static/chunks/0kcnti2uoos8t.js","/n2-bakuhatsu/_next/static/chunks/0krt0ez6qmmuq.js","/n2-bakuhatsu/_next/static/chunks/0pp0fmwn5afwv.js","/n2-bakuhatsu/_next/static/chunks/0ps9ttb54-g-i.js","/n2-bakuhatsu/_next/static/chunks/0qkjtodgt7wg8.js","/n2-bakuhatsu/_next/static/chunks/0qpzf79n7i_5o.js","/n2-bakuhatsu/_next/static/chunks/0rac1oh-rn_1r.js","/n2-bakuhatsu/_next/static/chunks/0s4lf-4ui9339.js","/n2-bakuhatsu/_next/static/chunks/11x315d_ctgju.js","/n2-bakuhatsu/_next/static/chunks/15e4x64axblml.js","/n2-bakuhatsu/_next/static/chunks/15j9kfut8qdv_.js","/n2-bakuhatsu/_next/static/chunks/17sfw05l46wpu.js","/n2-bakuhatsu/_next/static/chunks/1__nyvbd02p91.js","/n2-bakuhatsu/_next/static/chunks/1m0ocl1bsjhup.js","/n2-bakuhatsu/_next/static/chunks/1ptq5hi197kl9.js","/n2-bakuhatsu/_next/static/chunks/1qffrtzavl7sf.js","/n2-bakuhatsu/_next/static/chunks/1t-r51rpast8g.js","/n2-bakuhatsu/_next/static/chunks/1ve5_nuvmsm1w.js","/n2-bakuhatsu/_next/static/chunks/1x6obpmlu1_c2.js","/n2-bakuhatsu/_next/static/chunks/1y0x7t-wuryj4.js","/n2-bakuhatsu/_next/static/chunks/22-m993gxr7pp.js","/n2-bakuhatsu/_next/static/chunks/233jy-wtelqii.js","/n2-bakuhatsu/_next/static/chunks/23ge3eg56uw52.js","/n2-bakuhatsu/_next/static/chunks/23w22ry7hx3oy.js","/n2-bakuhatsu/_next/static/chunks/26sf25-8gg3b2.js","/n2-bakuhatsu/_next/static/chunks/27ekygti_li69.js","/n2-bakuhatsu/_next/static/chunks/2c3jrcyra_n16.js","/n2-bakuhatsu/_next/static/chunks/2h86jgi5j6vsb.js","/n2-bakuhatsu/_next/static/chunks/2hb7-h8a-iuy4.js","/n2-bakuhatsu/_next/static/chunks/2qde9fbcqc51_.js","/n2-bakuhatsu/_next/static/chunks/30r46e-k6yxh1.js","/n2-bakuhatsu/_next/static/chunks/32q38sj5zo3jz.js","/n2-bakuhatsu/_next/static/chunks/33vbglkbcj74y.js","/n2-bakuhatsu/_next/static/chunks/3abkjvw660i0x.js","/n2-bakuhatsu/_next/static/chunks/3atcsqoupwfqn.js","/n2-bakuhatsu/_next/static/chunks/3ay71u9tbj5fn.js","/n2-bakuhatsu/_next/static/chunks/3cg8xe8ovqb4x.js","/n2-bakuhatsu/_next/static/chunks/3crljvjvgxnmk.js","/n2-bakuhatsu/_next/static/chunks/3gz80tbh7iyq8.js","/n2-bakuhatsu/_next/static/chunks/3h2_8_bi4nzct.js","/n2-bakuhatsu/_next/static/chunks/3iryidaqeygvl.js","/n2-bakuhatsu/_next/static/chunks/3lajfd7qmvbri.js","/n2-bakuhatsu/_next/static/chunks/3q9giy0a_1pi8.js","/n2-bakuhatsu/_next/static/chunks/3s2nmxzo9b8qz.js","/n2-bakuhatsu/_next/static/chunks/3scvewuva_vk1.js","/n2-bakuhatsu/_next/static/chunks/3w33h1_e6te-v.js","/n2-bakuhatsu/_next/static/chunks/3xutnx4ff4665.js","/n2-bakuhatsu/_next/static/chunks/406somemfgxbm.js","/n2-bakuhatsu/_next/static/chunks/41w-7sliga-f1.js","/n2-bakuhatsu/_next/static/chunks/42onvq6nokjl2.js","/n2-bakuhatsu/_next/static/chunks/43xcbnuanc11j.js","/n2-bakuhatsu/_next/static/chunks/turbopack-1_7sw-_hvv2ca.js","/n2-bakuhatsu/_next/static/media/boku_regular-s.3tvd-7izr3m6h.woff2","/n2-bakuhatsu/_next/static/media/decol_bold-s.26svq2bscu02-.woff2","/n2-bakuhatsu/_next/static/media/dela_regular-s.37zdjg1xd960-.woff2","/n2-bakuhatsu/_next/static/media/gothic_bold-s.1oq2lb3qzxljp.woff2","/n2-bakuhatsu/_next/static/media/gothic_regular-s.0pfjuvyp09ut9.woff2","/n2-bakuhatsu/_next/static/media/hud_semibold-s.p.212tao9ig26e2.woff2","/n2-bakuhatsu/_next/static/media/klee_semibold-s.0dzxzia-gpaw7.woff2","/n2-bakuhatsu/_next/static/media/mincho_bold-s.2iu59kf-cu2y1.woff2","/n2-bakuhatsu/_next/static/media/mincho_regular-s.0ubwhwxsi-8aq.woff2","/n2-bakuhatsu/_next/static/oDOW-_LUjxZui2uNgAOId/_buildManifest.js","/n2-bakuhatsu/_next/static/oDOW-_LUjxZui2uNgAOId/_clientMiddlewareManifest.js","/n2-bakuhatsu/_next/static/oDOW-_LUjxZui2uNgAOId/_ssgManifest.js","/n2-bakuhatsu/_not-found/","/n2-bakuhatsu/dashboard/boss/","/n2-bakuhatsu/dashboard/cantonese/","/n2-bakuhatsu/dashboard/cards/","/n2-bakuhatsu/dashboard/composition/","/n2-bakuhatsu/dashboard/coop/","/n2-bakuhatsu/dashboard/dictation/","/n2-bakuhatsu/dashboard/exam/","/n2-bakuhatsu/dashboard/galaxy/","/n2-bakuhatsu/dashboard/galgame/","/n2-bakuhatsu/dashboard/honorific/","/n2-bakuhatsu/dashboard/import/","/n2-bakuhatsu/dashboard/","/n2-bakuhatsu/dashboard/kana/","/n2-bakuhatsu/dashboard/kanji/","/n2-bakuhatsu/dashboard/ladder/","/n2-bakuhatsu/dashboard/lessons/","/n2-bakuhatsu/dashboard/lines/","/n2-bakuhatsu/dashboard/manga/","/n2-bakuhatsu/dashboard/pitch/","/n2-bakuhatsu/dashboard/podcast/","/n2-bakuhatsu/dashboard/reader/","/n2-bakuhatsu/dashboard/report/","/n2-bakuhatsu/dashboard/settings/","/n2-bakuhatsu/dashboard/shadowing/","/n2-bakuhatsu/dashboard/shop/","/n2-bakuhatsu/dashboard/story/","/n2-bakuhatsu/dashboard/syntax/","/n2-bakuhatsu/dashboard/traps/","/n2-bakuhatsu/dashboard/tutor/","/n2-bakuhatsu/demo/shadow-demo.ja.vtt","/n2-bakuhatsu/demo/shadow-demo.webm","/n2-bakuhatsu/demo/shadow-demo.zh.srt","/n2-bakuhatsu/icons/icon-192.png","/n2-bakuhatsu/icons/icon-512.png","/n2-bakuhatsu/icons/icon-maskable-512.png","/n2-bakuhatsu/","/n2-bakuhatsu/manifest.json"];
const SHELL_CACHE = `n2b-shell-${VERSION}`;
const MEDIA_CACHE = "n2b-media-v1";

self.addEventListener("install", (e) => {
  e.waitUntil(
    (async () => {
      const cache = await caches.open(SHELL_CACHE);
      /* 逐个加入，一个文件失败不影响其他 */
      await Promise.allSettled(SHELL.map((u) => cache.add(u)));
      await self.skipWaiting();
    })(),
  );
});

self.addEventListener("activate", (e) => {
  e.waitUntil(
    (async () => {
      for (const key of await caches.keys()) if (key.startsWith("n2b-shell-") && key !== SHELL_CACHE) await caches.delete(key);
      await self.clients.claim();
    })(),
  );
});

self.addEventListener("fetch", (e) => {
  const url = new URL(e.request.url);
  if (e.request.method !== "GET") return;

  /* 本地语音识别的运行库在 CDN 上，文件名带版本号，缓存后断网也能加载 */
  if (url.hostname === "cdn.jsdelivr.net") {
    e.respondWith(
      (async () => {
        const cache = await caches.open(MEDIA_CACHE);
        const hit = await cache.match(e.request);
        if (hit) return hit;
        const res = await fetch(e.request);
        if (res.ok) await cache.put(e.request, res.clone());
        return res;
      })(),
    );
    return;
  }
  if (url.origin !== location.origin) return;

  /* 录音文件名由内容决定，同名就是同一条，缓存优先 */
  if (url.pathname.startsWith(`${BASE}/audio/`) || url.pathname.startsWith(`${BASE}/ocr/`)) {
    e.respondWith(
      (async () => {
        const cache = await caches.open(MEDIA_CACHE);
        const hit = await cache.match(url.pathname);
        if (hit) return hit;
        const res = await fetch(url.pathname);
        if (res.ok && res.status === 200) await cache.put(url.pathname, res.clone());
        return res;
      })(),
    );
    return;
  }

  /* 页面和脚本：缓存优先，构建换版本时整个外壳一起换 */
  e.respondWith(
    (async () => {
      const cache = await caches.open(SHELL_CACHE);
      const hit = await cache.match(e.request, { ignoreSearch: true });
      if (hit) return hit;
      try {
        return await fetch(e.request);
      } catch {
        return (await cache.match(`${BASE}/dashboard/`)) ?? Response.error();
      }
    })(),
  );
});
