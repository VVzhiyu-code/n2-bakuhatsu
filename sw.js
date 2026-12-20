/* 离线缓存。外壳文件在安装时全部缓存；录音和字体用到时才缓存，避免第一次打开就下载几十 MB */
const VERSION = "mxw1rxl6";
const BASE = "/n2-bakuhatsu";
const SHELL = ["/n2-bakuhatsu/__next.__PAGE__.txt","/n2-bakuhatsu/__next._full.txt","/n2-bakuhatsu/__next._tree.txt","/n2-bakuhatsu/_next/static/chunks/01td5w91540zj.js","/n2-bakuhatsu/_next/static/chunks/0285vxmatol18.js","/n2-bakuhatsu/_next/static/chunks/04ozenm8z2zdm.js","/n2-bakuhatsu/_next/static/chunks/093czmi0_vesj.js","/n2-bakuhatsu/_next/static/chunks/0__1_gshjteoc.js","/n2-bakuhatsu/_next/static/chunks/0b00li5fq2w98.js","/n2-bakuhatsu/_next/static/chunks/0cz1d0mv5g_q7.js","/n2-bakuhatsu/_next/static/chunks/0kcnti2uoos8t.js","/n2-bakuhatsu/_next/static/chunks/0mye612bq27od.js","/n2-bakuhatsu/_next/static/chunks/0pp0fmwn5afwv.js","/n2-bakuhatsu/_next/static/chunks/0ps9ttb54-g-i.js","/n2-bakuhatsu/_next/static/chunks/0qkjtodgt7wg8.js","/n2-bakuhatsu/_next/static/chunks/0rac1oh-rn_1r.js","/n2-bakuhatsu/_next/static/chunks/0sbc04_dp1p1o.js","/n2-bakuhatsu/_next/static/chunks/0vkpg7fu0-tcy.js","/n2-bakuhatsu/_next/static/chunks/11x315d_ctgju.js","/n2-bakuhatsu/_next/static/chunks/11ziewkzn-fyp.js","/n2-bakuhatsu/_next/static/chunks/15e4x64axblml.js","/n2-bakuhatsu/_next/static/chunks/15j9kfut8qdv_.js","/n2-bakuhatsu/_next/static/chunks/180b5_ffpxa6e.js","/n2-bakuhatsu/_next/static/chunks/1ebg9a_s43lm_.js","/n2-bakuhatsu/_next/static/chunks/1fhcy542t7oy_.js","/n2-bakuhatsu/_next/static/chunks/1hvyun_9xnqwk.css","/n2-bakuhatsu/_next/static/chunks/1m0ocl1bsjhup.js","/n2-bakuhatsu/_next/static/chunks/1nwj2fjx66fzw.js","/n2-bakuhatsu/_next/static/chunks/1r824lcpfczts.js","/n2-bakuhatsu/_next/static/chunks/1ve5_nuvmsm1w.js","/n2-bakuhatsu/_next/static/chunks/23ge3eg56uw52.js","/n2-bakuhatsu/_next/static/chunks/25c-w5mm7p7k3.js","/n2-bakuhatsu/_next/static/chunks/27ekygti_li69.js","/n2-bakuhatsu/_next/static/chunks/2c3jrcyra_n16.js","/n2-bakuhatsu/_next/static/chunks/2c44lrfa1mpfz.js","/n2-bakuhatsu/_next/static/chunks/2guimw-edhxcr.js","/n2-bakuhatsu/_next/static/chunks/2h86jgi5j6vsb.js","/n2-bakuhatsu/_next/static/chunks/2hb7-h8a-iuy4.js","/n2-bakuhatsu/_next/static/chunks/2m0fl4uxxgjoy.js","/n2-bakuhatsu/_next/static/chunks/2qde9fbcqc51_.js","/n2-bakuhatsu/_next/static/chunks/2qk_jguspgh4m.js","/n2-bakuhatsu/_next/static/chunks/308wwzf6rq-ry.js","/n2-bakuhatsu/_next/static/chunks/30r46e-k6yxh1.js","/n2-bakuhatsu/_next/static/chunks/32q38sj5zo3jz.js","/n2-bakuhatsu/_next/static/chunks/33vbglkbcj74y.js","/n2-bakuhatsu/_next/static/chunks/3abkjvw660i0x.js","/n2-bakuhatsu/_next/static/chunks/3atcsqoupwfqn.js","/n2-bakuhatsu/_next/static/chunks/3cg8xe8ovqb4x.js","/n2-bakuhatsu/_next/static/chunks/3crljvjvgxnmk.js","/n2-bakuhatsu/_next/static/chunks/3gz80tbh7iyq8.js","/n2-bakuhatsu/_next/static/chunks/3hhwd5ucrqkpa.js","/n2-bakuhatsu/_next/static/chunks/3iryidaqeygvl.js","/n2-bakuhatsu/_next/static/chunks/3q9giy0a_1pi8.js","/n2-bakuhatsu/_next/static/chunks/3s2nmxzo9b8qz.js","/n2-bakuhatsu/_next/static/chunks/3scvewuva_vk1.js","/n2-bakuhatsu/_next/static/chunks/3vep4jv6xqbva.js","/n2-bakuhatsu/_next/static/chunks/3vpmqqb7ibuio.js","/n2-bakuhatsu/_next/static/chunks/3w33h1_e6te-v.js","/n2-bakuhatsu/_next/static/chunks/3xutnx4ff4665.js","/n2-bakuhatsu/_next/static/chunks/43xcbnuanc11j.js","/n2-bakuhatsu/_next/static/chunks/turbopack-1_7sw-_hvv2ca.js","/n2-bakuhatsu/_next/static/k8WWWw-BI366Ihk0Hx5cA/_buildManifest.js","/n2-bakuhatsu/_next/static/k8WWWw-BI366Ihk0Hx5cA/_clientMiddlewareManifest.js","/n2-bakuhatsu/_next/static/k8WWWw-BI366Ihk0Hx5cA/_ssgManifest.js","/n2-bakuhatsu/_next/static/media/boku_regular-s.3tvd-7izr3m6h.woff2","/n2-bakuhatsu/_next/static/media/decol_bold-s.26svq2bscu02-.woff2","/n2-bakuhatsu/_next/static/media/dela_regular-s.37zdjg1xd960-.woff2","/n2-bakuhatsu/_next/static/media/gothic_bold-s.1oq2lb3qzxljp.woff2","/n2-bakuhatsu/_next/static/media/gothic_regular-s.0pfjuvyp09ut9.woff2","/n2-bakuhatsu/_next/static/media/hud_semibold-s.p.212tao9ig26e2.woff2","/n2-bakuhatsu/_next/static/media/klee_semibold-s.0dzxzia-gpaw7.woff2","/n2-bakuhatsu/_next/static/media/mincho_bold-s.2iu59kf-cu2y1.woff2","/n2-bakuhatsu/_next/static/media/mincho_regular-s.0ubwhwxsi-8aq.woff2","/n2-bakuhatsu/dashboard/__next._full.txt","/n2-bakuhatsu/dashboard/__next._tree.txt","/n2-bakuhatsu/dashboard/__next.dashboard.__PAGE__.txt","/n2-bakuhatsu/dashboard/boss/__next._full.txt","/n2-bakuhatsu/dashboard/boss/__next._tree.txt","/n2-bakuhatsu/dashboard/boss/__next.dashboard.boss.__PAGE__.txt","/n2-bakuhatsu/dashboard/boss/","/n2-bakuhatsu/dashboard/boss/index.txt","/n2-bakuhatsu/dashboard/cantonese/__next._full.txt","/n2-bakuhatsu/dashboard/cantonese/__next._tree.txt","/n2-bakuhatsu/dashboard/cantonese/__next.dashboard.cantonese.__PAGE__.txt","/n2-bakuhatsu/dashboard/cantonese/","/n2-bakuhatsu/dashboard/cantonese/index.txt","/n2-bakuhatsu/dashboard/cards/__next._full.txt","/n2-bakuhatsu/dashboard/cards/__next._tree.txt","/n2-bakuhatsu/dashboard/cards/__next.dashboard.cards.__PAGE__.txt","/n2-bakuhatsu/dashboard/cards/","/n2-bakuhatsu/dashboard/cards/index.txt","/n2-bakuhatsu/dashboard/composition/__next._full.txt","/n2-bakuhatsu/dashboard/composition/__next._tree.txt","/n2-bakuhatsu/dashboard/composition/__next.dashboard.composition.__PAGE__.txt","/n2-bakuhatsu/dashboard/composition/","/n2-bakuhatsu/dashboard/composition/index.txt","/n2-bakuhatsu/dashboard/coop/__next._full.txt","/n2-bakuhatsu/dashboard/coop/__next._tree.txt","/n2-bakuhatsu/dashboard/coop/__next.dashboard.coop.__PAGE__.txt","/n2-bakuhatsu/dashboard/coop/","/n2-bakuhatsu/dashboard/coop/index.txt","/n2-bakuhatsu/dashboard/dictation/__next._full.txt","/n2-bakuhatsu/dashboard/dictation/__next._tree.txt","/n2-bakuhatsu/dashboard/dictation/__next.dashboard.dictation.__PAGE__.txt","/n2-bakuhatsu/dashboard/dictation/","/n2-bakuhatsu/dashboard/dictation/index.txt","/n2-bakuhatsu/dashboard/exam/__next._full.txt","/n2-bakuhatsu/dashboard/exam/__next._tree.txt","/n2-bakuhatsu/dashboard/exam/__next.dashboard.exam.__PAGE__.txt","/n2-bakuhatsu/dashboard/exam/","/n2-bakuhatsu/dashboard/exam/index.txt","/n2-bakuhatsu/dashboard/galaxy/__next._full.txt","/n2-bakuhatsu/dashboard/galaxy/__next._tree.txt","/n2-bakuhatsu/dashboard/galaxy/__next.dashboard.galaxy.__PAGE__.txt","/n2-bakuhatsu/dashboard/galaxy/","/n2-bakuhatsu/dashboard/galaxy/index.txt","/n2-bakuhatsu/dashboard/galgame/__next._full.txt","/n2-bakuhatsu/dashboard/galgame/__next._tree.txt","/n2-bakuhatsu/dashboard/galgame/__next.dashboard.galgame.__PAGE__.txt","/n2-bakuhatsu/dashboard/galgame/","/n2-bakuhatsu/dashboard/galgame/index.txt","/n2-bakuhatsu/dashboard/honorific/__next._full.txt","/n2-bakuhatsu/dashboard/honorific/__next._tree.txt","/n2-bakuhatsu/dashboard/honorific/__next.dashboard.honorific.__PAGE__.txt","/n2-bakuhatsu/dashboard/honorific/","/n2-bakuhatsu/dashboard/honorific/index.txt","/n2-bakuhatsu/dashboard/import/__next._full.txt","/n2-bakuhatsu/dashboard/import/__next._tree.txt","/n2-bakuhatsu/dashboard/import/__next.dashboard.import.__PAGE__.txt","/n2-bakuhatsu/dashboard/import/","/n2-bakuhatsu/dashboard/import/index.txt","/n2-bakuhatsu/dashboard/","/n2-bakuhatsu/dashboard/index.txt","/n2-bakuhatsu/dashboard/kana/__next._full.txt","/n2-bakuhatsu/dashboard/kana/__next._tree.txt","/n2-bakuhatsu/dashboard/kana/__next.dashboard.kana.__PAGE__.txt","/n2-bakuhatsu/dashboard/kana/","/n2-bakuhatsu/dashboard/kana/index.txt","/n2-bakuhatsu/dashboard/kanji/__next._full.txt","/n2-bakuhatsu/dashboard/kanji/__next._tree.txt","/n2-bakuhatsu/dashboard/kanji/__next.dashboard.kanji.__PAGE__.txt","/n2-bakuhatsu/dashboard/kanji/","/n2-bakuhatsu/dashboard/kanji/index.txt","/n2-bakuhatsu/dashboard/ladder/__next._full.txt","/n2-bakuhatsu/dashboard/ladder/__next._tree.txt","/n2-bakuhatsu/dashboard/ladder/__next.dashboard.ladder.__PAGE__.txt","/n2-bakuhatsu/dashboard/ladder/","/n2-bakuhatsu/dashboard/ladder/index.txt","/n2-bakuhatsu/dashboard/lessons/__next._full.txt","/n2-bakuhatsu/dashboard/lessons/__next._tree.txt","/n2-bakuhatsu/dashboard/lessons/__next.dashboard.lessons.__PAGE__.txt","/n2-bakuhatsu/dashboard/lessons/","/n2-bakuhatsu/dashboard/lessons/index.txt","/n2-bakuhatsu/dashboard/lines/__next._full.txt","/n2-bakuhatsu/dashboard/lines/__next._tree.txt","/n2-bakuhatsu/dashboard/lines/__next.dashboard.lines.__PAGE__.txt","/n2-bakuhatsu/dashboard/lines/","/n2-bakuhatsu/dashboard/lines/index.txt","/n2-bakuhatsu/dashboard/manga/__next._full.txt","/n2-bakuhatsu/dashboard/manga/__next._tree.txt","/n2-bakuhatsu/dashboard/manga/__next.dashboard.manga.__PAGE__.txt","/n2-bakuhatsu/dashboard/manga/","/n2-bakuhatsu/dashboard/manga/index.txt","/n2-bakuhatsu/dashboard/pitch/__next._full.txt","/n2-bakuhatsu/dashboard/pitch/__next._tree.txt","/n2-bakuhatsu/dashboard/pitch/__next.dashboard.pitch.__PAGE__.txt","/n2-bakuhatsu/dashboard/pitch/","/n2-bakuhatsu/dashboard/pitch/index.txt","/n2-bakuhatsu/dashboard/podcast/__next._full.txt","/n2-bakuhatsu/dashboard/podcast/__next._tree.txt","/n2-bakuhatsu/dashboard/podcast/__next.dashboard.podcast.__PAGE__.txt","/n2-bakuhatsu/dashboard/podcast/","/n2-bakuhatsu/dashboard/podcast/index.txt","/n2-bakuhatsu/dashboard/reader/__next._full.txt","/n2-bakuhatsu/dashboard/reader/__next._tree.txt","/n2-bakuhatsu/dashboard/reader/__next.dashboard.reader.__PAGE__.txt","/n2-bakuhatsu/dashboard/reader/","/n2-bakuhatsu/dashboard/reader/index.txt","/n2-bakuhatsu/dashboard/report/__next._full.txt","/n2-bakuhatsu/dashboard/report/__next._tree.txt","/n2-bakuhatsu/dashboard/report/__next.dashboard.report.__PAGE__.txt","/n2-bakuhatsu/dashboard/report/","/n2-bakuhatsu/dashboard/report/index.txt","/n2-bakuhatsu/dashboard/settings/__next._full.txt","/n2-bakuhatsu/dashboard/settings/__next._tree.txt","/n2-bakuhatsu/dashboard/settings/__next.dashboard.settings.__PAGE__.txt","/n2-bakuhatsu/dashboard/settings/","/n2-bakuhatsu/dashboard/settings/index.txt","/n2-bakuhatsu/dashboard/shadowing/__next._full.txt","/n2-bakuhatsu/dashboard/shadowing/__next._tree.txt","/n2-bakuhatsu/dashboard/shadowing/__next.dashboard.shadowing.__PAGE__.txt","/n2-bakuhatsu/dashboard/shadowing/","/n2-bakuhatsu/dashboard/shadowing/index.txt","/n2-bakuhatsu/dashboard/shop/__next._full.txt","/n2-bakuhatsu/dashboard/shop/__next._tree.txt","/n2-bakuhatsu/dashboard/shop/__next.dashboard.shop.__PAGE__.txt","/n2-bakuhatsu/dashboard/shop/","/n2-bakuhatsu/dashboard/shop/index.txt","/n2-bakuhatsu/dashboard/story/__next._full.txt","/n2-bakuhatsu/dashboard/story/__next._tree.txt","/n2-bakuhatsu/dashboard/story/__next.dashboard.story.__PAGE__.txt","/n2-bakuhatsu/dashboard/story/","/n2-bakuhatsu/dashboard/story/index.txt","/n2-bakuhatsu/dashboard/syntax/__next._full.txt","/n2-bakuhatsu/dashboard/syntax/__next._tree.txt","/n2-bakuhatsu/dashboard/syntax/__next.dashboard.syntax.__PAGE__.txt","/n2-bakuhatsu/dashboard/syntax/","/n2-bakuhatsu/dashboard/syntax/index.txt","/n2-bakuhatsu/dashboard/traps/__next._full.txt","/n2-bakuhatsu/dashboard/traps/__next._tree.txt","/n2-bakuhatsu/dashboard/traps/__next.dashboard.traps.__PAGE__.txt","/n2-bakuhatsu/dashboard/traps/","/n2-bakuhatsu/dashboard/traps/index.txt","/n2-bakuhatsu/dashboard/tutor/__next._full.txt","/n2-bakuhatsu/dashboard/tutor/__next._tree.txt","/n2-bakuhatsu/dashboard/tutor/__next.dashboard.tutor.__PAGE__.txt","/n2-bakuhatsu/dashboard/tutor/","/n2-bakuhatsu/dashboard/tutor/index.txt","/n2-bakuhatsu/demo/shadow-demo.ja.vtt","/n2-bakuhatsu/demo/shadow-demo.webm","/n2-bakuhatsu/demo/shadow-demo.zh.srt","/n2-bakuhatsu/icons/icon-192.png","/n2-bakuhatsu/icons/icon-512.png","/n2-bakuhatsu/icons/icon-maskable-512.png","/n2-bakuhatsu/","/n2-bakuhatsu/index.txt","/n2-bakuhatsu/manifest.json","/n2-bakuhatsu/audio-index.json"];
const SHELL_CACHE = `n2b-shell-${VERSION}`;
const MEDIA_CACHE = "n2b-media-v1";

/* 文件名带哈希的脚本和字体内容不会变，新版本直接从旧缓存里拿，更新时只下载真正变了的部分 */
async function addToShell(cache, url) {
  const old = url.includes("/_next/static/") ? await caches.match(url) : undefined;
  if (old) return cache.put(url, old);
  for (let i = 0; ; i++) {
    try {
      const res = await fetch(url, { cache: "no-cache" });
      if (!res.ok) throw new Error(`${res.status} ${url}`);
      return await cache.put(url, res);
    } catch (err) {
      if (i >= 2) throw err;
      await new Promise((r) => setTimeout(r, 500 * (i + 1)));
    }
  }
}

self.addEventListener("install", (e) => {
  e.waitUntil(
    (async () => {
      const cache = await caches.open(SHELL_CACHE);
      /* 分几路下载，重试后还缺文件就放弃这次安装，继续用完整的旧版本 */
      const queue = [...SHELL];
      await Promise.all(
        Array.from({ length: 8 }, async () => {
          for (let url = queue.shift(); url; url = queue.shift()) await addToShell(cache, url);
        }),
      );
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

/* iPhone 播放声音时只要一段（Range 请求），必须回 206 和对应的片段，回整个文件它会拒绝播放 */
async function ranged(req, res) {
  const m = /bytes=(\d*)-(\d*)/.exec(req.headers.get("range") ?? "");
  if (!m || res.status !== 200) return res;
  const body = await res.arrayBuffer();
  const start = m[1] ? Number(m[1]) : Math.max(0, body.byteLength - Number(m[2]));
  const end = m[1] && m[2] ? Math.min(Number(m[2]), body.byteLength - 1) : body.byteLength - 1;
  return new Response(body.slice(start, end + 1), {
    status: 206,
    headers: {
      "Content-Type": res.headers.get("Content-Type") ?? "audio/mpeg",
      "Content-Range": `bytes ${start}-${end}/${body.byteLength}`,
      "Content-Length": String(end - start + 1),
      "Accept-Ranges": "bytes",
    },
  });
}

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
        if (hit) return ranged(e.request, hit);
        const res = await fetch(url.pathname);
        if (res.ok && res.status === 200) await cache.put(url.pathname, res.clone());
        return ranged(e.request, res);
      })(),
    );
    return;
  }

  /* 页面、脚本和换页数据：缓存优先，构建换版本时整个外壳一起换 */
  e.respondWith(
    (async () => {
      const cache = await caches.open(SHELL_CACHE);
      /* 网址末尾少一个斜杠也要认得，否则断网时打不开 */
      const hit = (await cache.match(url.pathname)) ?? (await cache.match(`${url.pathname}/`));
      if (hit) return hit;
      try {
        return await fetch(e.request);
      } catch {
        /* 只有打开页面才退回首页，脚本和数据拿不到就如实报错 */
        return (e.request.mode === "navigate" && (await cache.match(`${BASE}/dashboard/`))) || Response.error();
      }
    })(),
  );
});
