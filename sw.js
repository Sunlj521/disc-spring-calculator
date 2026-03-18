const CACHE_NAME = 'disc-spring-calc-v1';
// 需要缓存的文件列表
const ASSETS_TO_CACHE = [
  './',
  './index.html',
  './manifest.json',
  './style.css', 
  './script.js',
  './icon-192.png',
  './icon-512.png',
  './1773808238114.png' // 您的图片也要加进来
];

// 1. 安装阶段：缓存资源
self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => {
      console.log('缓存资源中...');
      return cache.addAll(ASSETS_TO_CACHE);
    })
  );
});

// 2. 激活阶段：清理旧缓存
self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((cacheNames) => {
      return Promise.all(
        cacheNames.map((cacheName) => {
          if (cacheName !== CACHE_NAME) {
            return caches.delete(cacheName);
          }
        })
      );
    })
  );
});

// 3. 拦截请求：优先读缓存，没有再联网
self.addEventListener('fetch', (event) => {
  event.respondWith(
    caches.match(event.request).then((response) => {
      return response || fetch(event.request);
    })
  );
});