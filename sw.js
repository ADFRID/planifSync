// Affiche les rappels, même quand PlanifySync est fermé.
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', (event) => event.waitUntil(self.clients.claim()));

self.addEventListener('push', (event) => {
    let data = {};
    try { data = event.data.json(); } catch (e) {}
    event.waitUntil(self.registration.showNotification(data.title || 'PlanifySync — Rappel', {
        body: data.body || "C'est l'heure.",
        tag: 'planifysync-reminder-' + (data.id || ''),
        renotify: true,
        requireInteraction: true,
        vibrate: [300, 150, 300, 150, 500]
    }));
});

self.addEventListener('notificationclick', (event) => {
    event.notification.close();
    event.waitUntil(self.clients.matchAll({ type: 'window', includeUncontrolled: true }).then((list) => {
        const open = list.find((c) => c.url.startsWith(self.registration.scope));
        return open ? open.focus() : self.clients.openWindow('./');
    }));
});
