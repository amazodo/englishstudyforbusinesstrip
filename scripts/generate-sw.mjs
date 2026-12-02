// 빌드 후 Service Worker 생성: out/의 모든 파일을 미리 캐시해 오프라인에서도 전체 앱이 동작하게 한다.
// 실행: next build 이후 node scripts/generate-sw.mjs
import { createHash } from "node:crypto";
import { readFileSync, readdirSync, statSync, writeFileSync } from "node:fs";
import { join, relative, sep } from "node:path";

const OUT_DIR = join(import.meta.dirname, "..", "out");
const SW_FILE = "sw.js";
const HASH_LENGTH = 12;
const EXCLUDED = new Set([SW_FILE, "404.html", "404/index.html"]);
// SW 동작 로직을 바꾸면 올려서 캐시 이름이 바뀌게 한다
const SW_REVISION = "2";

/** 폴더 안 모든 파일 경로 (재귀) */
function walk(dir) {
  return readdirSync(dir).flatMap((name) => {
    const full = join(dir, name);
    return statSync(full).isDirectory() ? walk(full) : [full];
  });
}

/**
 * 파일 경로 → 캐시할 URL
 * index.html은 폴더 URL(/study/)로만 캐시한다.
 * Vercel은 /study/index.html 같은 주소에 404를 돌려주므로, 그대로 넣으면 설치 전체가 실패한다.
 */
function toUrl(file) {
  // 브라우저는 [id] 같은 문자를 %5Bid%5D로 인코딩해 요청하므로 캐시 키도 인코딩한다
  const path = "/" + relative(OUT_DIR, file).split(sep).map(encodeURIComponent).join("/");
  return path.endsWith("/index.html") ? path.slice(0, -"index.html".length) : path;
}

const files = walk(OUT_DIR).filter((f) => !EXCLUDED.has(relative(OUT_DIR, f).split(sep).join("/")));
const hash = createHash("sha256").update(SW_REVISION);
for (const f of files) hash.update(readFileSync(f));
const version = hash.digest("hex").slice(0, HASH_LENGTH);
const urls = files.map(toUrl);

const source = `// 자동 생성 파일 (scripts/generate-sw.mjs) — 직접 수정 금지
const CACHE = "audit-english-${version}";
const PRECACHE = ${JSON.stringify(urls)};
// 쿼리(?id=, ?_rsc=)와 Vary 헤더 차이는 무시하고 찾는다
const MATCH = { ignoreSearch: true, ignoreVary: true };

// 설치: 파일을 하나씩 캐시한다. 일부가 실패해도 나머지는 저장되고 설치는 끝까지 진행된다.
self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open(CACHE)
      .then((cache) => Promise.all(PRECACHE.map((url) => cache.add(url).catch(() => null))))
      .then(() => self.skipWaiting()),
  );
});

// 활성화: 이전 버전 캐시 삭제
self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((k) => k !== CACHE).map((k) => caches.delete(k))))
      .then(() => self.clients.claim()),
  );
});

// 네트워크로 받은 정상 응답은 캐시에도 저장해서 다음 오프라인 때 쓴다
function fromNetwork(request) {
  return fetch(request).then((response) => {
    if (response.ok && response.type === "basic") {
      const copy = response.clone();
      caches.open(CACHE).then((cache) => cache.put(request, copy));
    }
    return response;
  });
}

// 오프라인인데 캐시에 없을 때: 페이지 이동이면 끝 슬래시를 붙여 다시 찾고, 그래도 없으면 홈 화면
function offlineFallback(request) {
  if (request.mode !== "navigate") return Response.error();
  const path = new URL(request.url).pathname;
  const withSlash = path.endsWith("/") ? path : path + "/";
  return caches.match(withSlash, MATCH).then((hit) => hit || caches.match("/", MATCH));
}

// 캐시 우선: 빠르고 오프라인에서도 동작. 없으면 네트워크, 네트워크도 안 되면 대체 화면
self.addEventListener("fetch", (event) => {
  const request = event.request;
  if (request.method !== "GET" || new URL(request.url).origin !== self.location.origin) return;
  event.respondWith(
    caches.match(request, MATCH).then(
      (cached) => cached || fromNetwork(request).catch(() => offlineFallback(request)),
    ),
  );
});
`;

writeFileSync(join(OUT_DIR, SW_FILE), source);
process.stdout.write(`✅ Service Worker 생성: ${urls.length}개 URL 사전 캐시 (버전 ${version})\n`);
