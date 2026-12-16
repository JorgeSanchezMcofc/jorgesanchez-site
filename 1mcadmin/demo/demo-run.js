// Demo stand-in for google.script.run: answers the admin's server calls in the browser,
// from the made-up data in demo-data.js. Nothing is sent anywhere and nothing is saved.
(function () {
  var MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July',
    'August', 'September', 'October', 'November', 'December'];
  var AREAS = ['Sponsors', 'Organizers', 'Meetings', 'Attendance', 'Logins', 'Presentations'];

  // Same logic as RegionInsights.gs, run on the demo data.
  function getRegionInsights() {
    var byMonth = {};
    var comms = window.DEMO_DATA.communities;
    Object.keys(comms).forEach(function (name) {
      comms[name].forEach(function (r) {
        var m = MONTHS.indexOf(r.Month), key = r.Year + '-' + ('0' + (m + 1)).slice(-2);
        var a = {};
        AREAS.forEach(function (k) { a[k] = Number(r['Score_' + k]) || 0; });
        (byMonth[key] = byMonth[key] || {})[name] = { score: Number(r.Score_Total), status: r.Quantitative_Status, areas: a };
      });
    });
    var keys = Object.keys(byMonth).sort();
    var label = function (k) { var p = k.split('-'); return MONTHS[parseInt(p[1], 10) - 1].slice(0, 3) + ' ' + p[0]; };
    var counts = function (s) { return ['Sunset', 'Pre-Launch', 'New'].indexOf(s) < 0; };
    var trend = keys.slice(-12).map(function (k) {
      var list = Object.keys(byMonth[k]).map(function (n) { return byMonth[k][n]; }).filter(function (x) { return counts(x.status); });
      var sum = list.reduce(function (s, x) { return s + x.score; }, 0);
      var st = { Healthy: 0, Monitor: 0, 'High Risk': 0 };
      list.forEach(function (x) { if (st.hasOwnProperty(x.status)) st[x.status]++; });
      return { key: k, label: label(k), avg: list.length ? Math.round(sum / list.length * 100) / 100 : null,
        n: list.length, healthy: st.Healthy, monitor: st.Monitor, highRisk: st['High Risk'] };
    });
    var cur = keys[keys.length - 1], prev = keys[keys.length - 2], prev3 = keys[keys.length - 4];
    var rows = Object.keys(byMonth[cur]).filter(function (n) { return byMonth[cur][n].status !== 'Sunset'; }).map(function (n) {
      var now = byMonth[cur][n], before = prev && byMonth[prev][n], b3 = prev3 && byMonth[prev3][n];
      var biggestDrop = null, biggestGain = null;
      if (before) Object.keys(now.areas).forEach(function (k) {
        var d = now.areas[k] - before.areas[k];
        if (d < 0 && (!biggestDrop || d < biggestDrop.d)) biggestDrop = { area: k, d: d };
        if (d > 0 && (!biggestGain || d > biggestGain.d)) biggestGain = { area: k, d: d };
      });
      var streak = 0;
      for (var j = keys.length - 1; j > 0; j--) {
        var a1 = byMonth[keys[j]][n], a0 = byMonth[keys[j - 1]][n];
        if (a1 && a0 && a1.score < a0.score) streak++; else break;
      }
      return { name: n, score: now.score, status: now.status,
        prevScore: before ? before.score : null, prevStatus: before ? before.status : null,
        delta: before ? Math.round((now.score - before.score) * 100) / 100 : null,
        delta3: b3 ? Math.round((now.score - b3.score) * 100) / 100 : null,
        gain: biggestGain, drop: biggestDrop, downStreak: streak, scored: counts(now.status) };
    });
    return { month: label(cur), prevMonth: prev ? label(prev) : '', trend: trend, rows: rows };
  }

  function plan(name, latest) {
    latest = latest || {};
    var weakest = AREAS.slice().sort(function (a, b) {
      return (Number(latest['Score_' + a]) || 0) - (Number(latest['Score_' + b]) || 0);
    })[0];
    return name + ' · 90-Day Coaching Plan (demo)\n\n' +
      'Month 1: Focus on ' + weakest + '. Pick one owner on the organizer team and set a weekly check-in.\n\n' +
      'Month 2: Keep every Wednesday on the calendar, invite two new founders to present, and ask each organizer to bring one guest.\n\n' +
      'Month 3: Review the score with the team, celebrate what moved, and choose the next area to work on.\n\n' +
      'In the real dashboard this plan is written by Claude from the community\'s own numbers.';
  }

  var API = {
    getRegionInsights: getRegionInsights,
    generateCoachingPlanServer: plan,
    generateAllCoachingPlans: function () {
      return Object.keys(window.DEMO_DATA.communities).map(function (n) {
        var h = window.DEMO_DATA.communities[n]; return plan(n, h[h.length - 1]);
      }).join('\n\n' + new Array(61).join('=') + '\n\n');
    }
  };

  function runner(ok, fail) {
    var target = {
      withSuccessHandler: function (f) { return runner(f, fail); },
      withFailureHandler: function (f) { return runner(ok, f); },
      withUserObject: function () { return runner(ok, fail); }
    };
    return new Proxy(target, {
      get: function (t, prop) {
        if (prop in t) return t[prop];
        return function () {
          var args = arguments;
          setTimeout(function () {
            if (!API[prop]) { if (fail) fail(new Error('Not available in the demo')); return; }
            try { var r = API[prop].apply(null, args); if (ok) ok(r); }
            catch (e) { if (fail) fail(e); }
          }, 400);
        };
      }
    });
  }
  window.google = window.google || {};
  window.google.script = { run: runner(null, null) };
})();
