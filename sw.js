// Cashy اتنقل على https://cashy-eg.web.app — الملف ده بيمسح النسخة القديمة ويحوّل المستخدم.
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', e => e.waitUntil((async () => {
  for (const k of await caches.keys()) await caches.delete(k);
  await self.registration.unregister();
  for (const c of await self.clients.matchAll({ type: 'window' })) { try { c.navigate('https://cashy-eg.web.app/'); } catch (x) {} }
})()));