// service worker mínimo — só existe pra satisfazer o critério de instalação
// do navegador (PWA). Não guarda nada em cache, sempre busca da rede.
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', () => self.clients.claim());
self.addEventListener('fetch', () => {});
