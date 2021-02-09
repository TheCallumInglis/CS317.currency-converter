'use strict';
/*global self, caches*/

const webRoot = "";
const cache = "cache";
const resources = [
    '/~prb18125/CS317/madcurrency-prb18125/',
    `${webRoot}assets/img/flags/AUD.svg`,
    `${webRoot}assets/img/flags/BGN.svg`,
    `${webRoot}assets/img/flags/BRL.svg`,
    `${webRoot}assets/img/flags/CAD.svg`,
    `${webRoot}assets/img/flags/CHF.svg`,
    `${webRoot}assets/img/flags/CNY.svg`,
    `${webRoot}assets/img/flags/CZK.svg`,
    `${webRoot}assets/img/flags/DKK.svg`,
    `${webRoot}assets/img/flags/EUR.svg`,
    `${webRoot}assets/img/flags/GBP.svg`,
    `${webRoot}assets/img/flags/HKD.svg`,
    `${webRoot}assets/img/flags/HRK.svg`,
    `${webRoot}assets/img/flags/HUF.svg`,
    `${webRoot}assets/img/flags/IDR.svg`,
    `${webRoot}assets/img/flags/ILS.svg`,
    `${webRoot}assets/img/flags/INR.svg`,
    `${webRoot}assets/img/flags/ISK.svg`,
    `${webRoot}assets/img/flags/JPY.svg`,
    `${webRoot}assets/img/flags/KRW.svg`,
    `${webRoot}assets/img/flags/MXN.svg`,
    `${webRoot}assets/img/flags/MYR.svg`,
    `${webRoot}assets/img/flags/NOK.svg`,
    `${webRoot}assets/img/flags/NZD.svg`,
    `${webRoot}assets/img/flags/PHP.svg`,
    `${webRoot}assets/img/flags/PLN.svg`,
    `${webRoot}assets/img/flags/RON.svg`,
    `${webRoot}assets/img/flags/RUB.svg`,
    `${webRoot}assets/img/flags/SEK.svg`,
    `${webRoot}assets/img/flags/SGD.svg`,
    `${webRoot}assets/img/flags/THB.svg`,
    `${webRoot}assets/img/flags/TRY.svg`,
    `${webRoot}assets/img/flags/USD.svg`,
    `${webRoot}assets/img/flags/ZAR.svg`,
    `${webRoot}script/controller.js`,
    `${webRoot}script/model.js`,
    `${webRoot}script/view.js`,
    `${webRoot}style/style.css`,
    `${webRoot}favicon.ico`,
    `${webRoot}index.html`
];

self.addEventListener('install', event => {
    console.log('Service Worker: Installed');
    event.waitUntil(
        caches.open(cache)
            .then(cache => cache.addAll(resources))
    );
});

self.addEventListener('fetch', function(event) {
    // console.log(event.request.url);

    event.respondWith(
        caches.match(event.request).then(function(response) {
            return response || fetch(event.request);
        })
    );
});