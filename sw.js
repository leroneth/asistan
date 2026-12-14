// Asistan service worker: only shows the reminders the Cloudflare service sends, and opens the app when one is tapped. No caching.
self.addEventListener('install', function () { self.skipWaiting(); });
self.addEventListener('activate', function (e) { e.waitUntil(self.clients.claim()); });
self.addEventListener('push', function (e) {
    let d = {}; try { d = e.data ? e.data.json() : {}; } catch (x) { d = { body: e.data ? e.data.text() : '' }; }
    e.waitUntil(self.registration.showNotification(d.title || 'Asistan', { body: d.body || '', tag: d.tag || undefined, data: { url: d.url || './' } }));
});
self.addEventListener('notificationclick', function (e) {
    e.notification.close();
    const url = new URL((e.notification.data && e.notification.data.url) || './', self.registration.scope).href;
    e.waitUntil(self.clients.matchAll({ type: 'window', includeUncontrolled: true }).then(function (cs) {
        for (const c of cs) if (c.url.split('#')[0].split('?')[0] === url && 'focus' in c) return c.focus();
        return self.clients.openWindow(url);
    }));
});
