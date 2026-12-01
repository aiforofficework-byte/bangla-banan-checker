/* বাংলা বানান পরীক্ষক — অফলাইন সাপোর্ট (Service Worker)
 * প্রথমবার ইন্টারনেট থাকা অবস্থায় প্যানেল খুললে সব ফাইল কম্পিউটারে জমা থাকে,
 * এরপর ইন্টারনেট ছাড়াও প্যানেল ও শব্দভান্ডার চলে।
 * নতুন সংস্করণ প্রকাশ করলে CACHE নামের সংখ্যা বাড়িয়ে দিন।
 */
var CACHE = "bnspell-v1.0.0";
var CORE = [
  "./",
  "taskpane.html",
  "commands.html",
  "help.html",
  "css/taskpane.css",
  "js/taskpane.js",
  "engine/bn-engine.js",
  "data/bn-data.js",
  "lib/bijoy-converter.js",
  "assets/icon-16.png",
  "assets/icon-32.png",
  "assets/icon-64.png",
  "assets/icon-80.png",
  "assets/icon-128.png"
];
var OFFICE_JS = "https://appsforoffice.microsoft.com/lib/1/hosted/office.js";

self.addEventListener("install", function (event) {
  event.waitUntil(
    caches.open(CACHE).then(function (cache) {
      return cache.addAll(CORE).then(function () {
        // office.js অন্য ডোমেইনের ফাইল, তাই no-cors হিসেবে রাখা হয়
        return fetch(new Request(OFFICE_JS, { mode: "no-cors" })).then(function (res) {
          return cache.put(OFFICE_JS, res);
        }).catch(function () {});
      });
    }).then(function () { return self.skipWaiting(); })
  );
});

self.addEventListener("activate", function (event) {
  event.waitUntil(
    caches.keys().then(function (keys) {
      return Promise.all(keys.map(function (k) { if (k !== CACHE && k.indexOf("bnspell-") === 0) return caches.delete(k); }));
    }).then(function () { return self.clients.claim(); })
  );
});

function isOfficeCdn(url) {
  return url.indexOf("appsforoffice.microsoft.com") >= 0 || url.indexOf("ajax.aspnetcdn.com") >= 0;
}

self.addEventListener("fetch", function (event) {
  var req = event.request;
  if (req.method !== "GET") return;
  var url = req.url;
  var sameOrigin = url.indexOf(self.location.origin) === 0;
  if (!sameOrigin && !isOfficeCdn(url)) return;

  // নেটওয়ার্ক থাকলে নতুন ফাইল আনা ও জমা রাখা; না থাকলে জমা রাখা ফাইল দেওয়া
  event.respondWith(
    caches.open(CACHE).then(function (cache) {
      return cache.match(req, { ignoreSearch: sameOrigin }).then(function (cached) {
        var network = fetch(req).then(function (res) {
          if (res && (res.ok || res.type === "opaque")) cache.put(req, res.clone());
          return res;
        }).catch(function () { return cached; });
        // শব্দভান্ডারের মতো বড় ফাইল আগে ক্যাশ থেকে (দ্রুত), পেছনে হালনাগাদ
        return cached || network;
      });
    })
  );
});
