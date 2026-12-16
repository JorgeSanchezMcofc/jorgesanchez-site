// Demo helpers for community.html: region rank and a made-up attendee roster.
(function () {
  window.demoRanking = function (name) {
    var d = window.DEMO_DATA, list = Object.keys(d.communities).filter(function (n) { return !d.sunset[n]; });
    var score = function (n) { var h = d.communities[n]; return Number(h[h.length - 1].Score_Total) || 0; };
    list.sort(function (a, b) { return score(b) - score(a); });
    return { rank: list.indexOf(name) + 1, total: list.length };
  };

  var FIRST = ['Ana', 'Luis', 'Sofia', 'Diego', 'Maya', 'Carlos', 'Elena', 'Marco', 'Priya', 'Sam', 'Jordan', 'Lucia',
    'Noah', 'Isabel', 'Omar', 'Grace', 'Mateo', 'Hannah', 'Ravi', 'Camila', 'Tyler', 'Valeria', 'Ben', 'Rosa'];
  var LAST = ['R.', 'M.', 'T.', 'G.', 'L.', 'P.', 'S.', 'H.', 'B.', 'C.', 'D.', 'V.'];

  window.demoRoster = function (name) {
    var seed = 0;
    for (var i = 0; i < name.length; i++) seed = (seed * 31 + name.charCodeAt(i)) % 2147483647;
    seed = seed || 7;
    var rnd = function () { seed = (seed * 16807) % 2147483647; return (seed - 1) / 2147483646; };
    var meetings = 16, dates = [];
    var today = new Date();
    for (var k = meetings - 1; k >= 0; k--) {
      var dt = new Date(today.getTime() - k * 7 * 86400000);
      dates.push(dt.toISOString().slice(0, 10));
    }
    var people = [], n = 18 + Math.floor(rnd() * 14);
    for (var p = 0; p < n; p++) {
      var rate = [0.9, 0.7, 0.45, 0.25, 0.08][Math.floor(rnd() * 5)];
      var pattern = '', attended = 0, first = null, last = null;
      dates.forEach(function (d) {
        var hit = rnd() < rate;
        pattern += hit ? '1' : '0';
        if (hit) { attended++; first = first || d; last = d; }
      });
      if (!attended) { pattern = pattern.slice(0, -1) + '1'; attended = 1; first = last = dates[dates.length - 1]; }
      var r = attended / meetings;
      var recent = pattern.slice(-4).split('1').length - 1, older = pattern.slice(-8, -4).split('1').length - 1;
      var type = attended === 1 ? 'One-time' : first >= dates[meetings - 4] ? 'New' : r >= 0.7 ? 'Core' : r >= 0.4 ? 'Regular' : 'Occasional';
      people.push([FIRST[(p * 7) % FIRST.length] + ' ' + LAST[(p * 5) % LAST.length], type, attended, meetings,
        Math.round(r * 100) / 100, recent > older ? 1 : recent < older ? -1 : 0, null, pattern, last, first]);
    }
    return { p: people, d: dates };
  };
})();
