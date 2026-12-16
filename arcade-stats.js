/* Trocadero Arcade stats: one small script shared by the hub and every game.
 *
 * Add to a game, just before </body>:
 *   <script src="/arcade-stats.js" defer></script>
 *
 * It records, with no cookies and no personal details:
 *   game_open   a game page loaded (game, device, screen size, where the player came from)
 *   play_time   seconds the game tab was actually on screen, sent each time it is hidden or closed
 *   hub_view    the arcade home page loaded
 *   game_launch a game picked on the home page
 * Games can add their own moments, which show up in the dashboard by name:
 *   ArcadeStats.track('run_start')
 *   ArcadeStats.track('game_over', {score: 1200, level: 3})
 *   ArcadeStats.track('level_complete', {level: 2})
 *
 * A random player number is kept in this browser (localStorage) so returning players can be
 * counted. Visit any arcade page with ?nostats to switch tracking off in that browser,
 * and ?stats to switch it back on.
 *
 * Nothing is sent while KEY is empty. KEY is a public PostHog project key (it can only send events, not read them).
 */
(function () {
  'use strict';
  var KEY = 'phc_AappYg9QatPEe8NRiU8czepYJMckWPzPWFA4mg9kzKkn';                                 // PostHog project API key (phc_...), public by design
  // PostHog region: the project was created in the US region. Sent to both until confirmed;
  // the host for the wrong region rejects the key and nothing is stored there.
  var HOSTS = ['https://us.i.posthog.com', 'https://eu.i.posthog.com'];
  var ARCADE_HOSTS = ['phil526.github.io', 'trocaderoarcade.com', 'www.trocaderoarcade.com'];

  var queue = [];
  var api = window.ArcadeStats = {
    track: function (event, props) { queue.push([event, props]); flushQueue(); },
    enabled: false
  };

  function store(k, v) {
    try { if (v === undefined) return localStorage.getItem(k); if (v === null) localStorage.removeItem(k); else localStorage.setItem(k, v); } catch (e) {}
    return null;
  }

  if (/[?&]nostats\b/.test(location.search)) store('arcade.nostats', '1');
  if (/[?&]stats\b/.test(location.search)) store('arcade.nostats', null);

  var live = KEY && ARCADE_HOSTS.indexOf(location.hostname) >= 0 &&
    store('arcade.nostats') !== '1' && navigator.doNotTrack !== '1' && !/bot|crawl|spider|lighthouse/i.test(navigator.userAgent);
  api.enabled = !!live;

  function uuid() {
    if (window.crypto && crypto.randomUUID) return crypto.randomUUID();
    return 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, function (c) {
      var r = Math.random() * 16 | 0; return (c === 'x' ? r : (r & 3 | 8)).toString(16);
    });
  }

  var player = store('arcade.player');
  if (live && !player) { player = uuid(); store('arcade.player', player); }
  var firstVisit = live && !store('arcade.seen');
  if (live) store('arcade.seen', new Date().toISOString().slice(0, 10));

  var seg = location.pathname.split('/').filter(Boolean)[0] || '';
  var isHub = !seg || seg === 'index.html';
  var game = isHub ? '' : seg;
  var coarse = window.matchMedia && matchMedia('(pointer:coarse)').matches;
  var device = /\bXbox\b/i.test(navigator.userAgent) ? 'xbox' : coarse ? (Math.min(screen.width, screen.height) >= 700 ? 'tablet' : 'phone') : 'desktop';
  var ref = '';
  try { ref = document.referrer ? new URL(document.referrer).hostname : ''; } catch (e) {}

  function send(event, props) {
    var p = {
      token: KEY,
      distinct_id: player,
      $process_person_profile: false,             // anonymous events: cheaper, no person records
      $current_url: location.origin + location.pathname,
      $pathname: location.pathname,
      $host: location.hostname,
      $referring_domain: ref || '$direct',
      $screen_width: screen.width,
      $screen_height: screen.height,
      game: game || undefined,
      device: device,
      first_visit: firstVisit || undefined
    };
    for (var k in props) if (Object.prototype.hasOwnProperty.call(props, k)) p[k] = props[k];
    var body = JSON.stringify({ api_key: KEY, event: event, distinct_id: player, properties: p, timestamp: new Date().toISOString() });
    HOSTS.forEach(function (host) {
      try {
        if (!(navigator.sendBeacon && navigator.sendBeacon(host + '/e/', body))) {
          fetch(host + '/e/', { method: 'POST', body: body, keepalive: true, headers: { 'Content-Type': 'text/plain' } }).catch(function () {});
        }
      } catch (e) {}
    });
  }

  function flushQueue() {
    if (!live) { queue.length = 0; return; }
    while (queue.length) {
      var q = queue.shift(), props = {};
      if (q[1] && typeof q[1] === 'object') for (var k in q[1]) {
        var v = q[1][k];
        if (typeof v === 'number' || typeof v === 'boolean' || (typeof v === 'string' && v.length <= 200)) props[k] = v;
      }
      if (typeof q[0] === 'string' && q[0]) send(q[0].slice(0, 60), props);
    }
  }

  if (!live) return;

  send(isHub ? 'hub_view' : 'game_open', {});
  if (!isHub) {
    // Time on screen: counted only while the tab is visible, sent when it is hidden or closed.
    var shownAt = document.visibilityState === 'visible' ? Date.now() : 0, total = 0;
    var flushTime = function () {
      if (!shownAt) return;
      var s = Math.round((Date.now() - shownAt) / 1000); shownAt = 0;
      if (s >= 1 && s <= 6 * 3600) { total += s; send('play_time', { seconds: s, session_seconds: total }); }
    };
    document.addEventListener('visibilitychange', function () {
      if (document.visibilityState === 'hidden') flushTime(); else if (!shownAt) shownAt = Date.now();
    });
    addEventListener('pagehide', flushTime);
  }
  flushQueue();
})();
