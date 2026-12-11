/* Schuler-Apps: fertige PDFs unter ihrem richtigen Namen ansehen (Jan 11.12.2026).
   Vorher öffnete „Ansehen“ eine blob:-Adresse; wer daraus druckte oder speicherte, bekam eine
   Zufallskennung als Dateinamen. pdfFenster legt die Datei jetzt in den Zwischenspeicher dieses
   Geräts (nichts geht an einen Server) und öffnet …/schuler-ui/datei/<kennung>/<Dateiname>.pdf.
   Diese Adresse beantwortet nur dieser Service Worker, mit dem Dateinamen im Kopf der Antwort. */
'use strict';
var SPEICHER = 'schuler-pdf';

self.addEventListener('install', function () { self.skipWaiting(); });
self.addEventListener('activate', function (e) { e.waitUntil(self.clients.claim()); });

self.addEventListener('fetch', function (e) {
  var url = new URL(e.request.url);
  if (e.request.method !== 'GET' || url.origin !== self.location.origin) return;
  if (url.pathname.indexOf(new URL('datei/', self.registration.scope).pathname) !== 0) return;
  e.respondWith(
    caches.open(SPEICHER).then(function (c) { return c.match(url.origin + url.pathname); }).then(function (r) {
      return r || new Response(
        '<!doctype html><meta charset="utf-8"><meta name="viewport" content="width=device-width">' +
        '<body style="font:16px -apple-system,system-ui,sans-serif;padding:32px;color:#222">' +
        'Diese Datei ist auf diesem Gerät nicht mehr vorhanden. Bitte in der App neu erzeugen.',
        { status: 404, headers: { 'Content-Type': 'text/html; charset=utf-8' } });
    })
  );
});
