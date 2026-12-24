"use strict";
// No business data, credentials, API responses or application files are cached.
// A network-first navigation preserves the current deployed code and cloud configuration.
self.addEventListener("install", event => event.waitUntil(self.skipWaiting()));
self.addEventListener("activate", event => event.waitUntil(self.clients.claim()));
self.addEventListener("fetch", event => {
  const request = event.request;
  if (request.method !== "GET" || request.mode !== "navigate") return;
  const url = new URL(request.url);
  if (url.origin !== self.location.origin || !url.href.startsWith(self.registration.scope)) return;
  event.respondWith(fetch(request).catch(() => new Response(
    '<!doctype html><html lang="es"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="theme-color" content="#073b65"><title>El Timón · Sin conexión</title><style>body{margin:0;min-height:100vh;display:grid;place-items:center;background:#f4f8fc;color:#172e42;font:16px system-ui}main{box-sizing:border-box;width:min(90%,420px);background:white;padding:28px;border-radius:20px;box-shadow:0 10px 24px #143f6420;text-align:center}h1{color:#073b65}a{display:block;background:#0078d7;color:white;padding:13px;border-radius:12px;text-decoration:none;font-weight:bold}</style><main><h1>El Timón</h1><h2>Sin conexión</h2><p>Conéctate a Internet para consultar o guardar tus pedidos en Supabase.</p><a href="./">Volver a intentar</a></main></html>',
    {headers: {"Content-Type": "text/html; charset=utf-8", "Cache-Control":"no-store"}}
  )));
});
