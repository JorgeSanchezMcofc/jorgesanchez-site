// Demo data for the 1MC West admin demo. Community names and every score are made up.
// Only the map points reuse real locations, so the map has a realistic shape.
(function () {
  var COORDS = {"Sandia Mesa, NM": [35.0844, -106.6504], "Cedar Bend, TX": [26.2223, -98.2961], "Laguna Vista, TX": [32.7357, -97.1081], "Big Sky Crossing, MT": [45.7833, -108.5007], "Mesquite Hills, TX": [30.1671, -96.3978], "Palo Alto Creek, TX": [25.9017, -97.4975], "Redwood Flats, CA": [39.7285, -121.8375], "Riverbend, TX": [30.628, -96.3344], "Aspen Ridge, CO": [38.8339, -104.8214], "Prairie Gate, TX": [32.7767, -96.797], "Pikes Hollow, CO": [39.7392, -104.9903], "Sabal Point, TX": [31.7619, -106.485], "Front Range North, CO": [40.5853, -105.0844], "Twin Oaks, TX": [32.7555, -97.3308], "Bluebonnet Park, TX": [32.8555, -97.2308], "Lone Star Commons, TX": [33.1507, -96.8236], "Rogue Pines, OR": [42.439, -123.3284], "Pecan Grove, TX": [29.8833, -97.9414], "Foothill Plains, CO": [40.4233, -104.7091], "Prairie Village, MO": [39.0997, -94.5786], "Live Oak, TX": [33.5779, -101.8552], "Caliche Springs, TX": [26.2034, -98.23], "Brazos Landing, TX": [32.9998, -97.2641], "Canyon Falls, UT": [40.1969, -111.6946], "Red Rock, UT": [40.3969, -111.6946], "Coastal Bend, TX": [29.5635, -95.286], "Hill Country, TX": [33.0198, -96.6989], "Gulf Breeze, TX": [30.5083, -97.6789], "Silver Coast, CA": [38.5816, -121.4944], "Wasatch Valley, UT": [40.7608, -111.891], "Rio Vista, TX": [29.4241, -98.4936], "Harbor Lights, CA": [32.7157, -117.1611], "Desert Arch, UT": [37.1041, -113.5841], "Columbia Bend, WA": [47.4235, -120.3103], "Hudson Point, NJ": [40.9274, -74.0059], "Desert Bloom, CA": [34.5362, -117.2928], "Trinity Crossing, TX": [33.9137, -98.4934]};
  var seed = 21;
  function rnd() { seed = (seed * 16807) % 2147483647; return (seed - 1) / 2147483646; }
  function ri(a, b) { return a + Math.floor(rnd() * (b - a + 1)); }
  function clamp(v, lo, hi) { return Math.max(lo, Math.min(hi, v)); }
  var MONTHS = ['June', 'July', 'August', 'September', 'October', 'November'];
  var names = Object.keys(COORDS);
  var sunset = { 'Hudson Point, NJ': 1, 'Prairie Village, MO': 1 };
  var isNew = { 'Trinity Crossing, TX': 1 };
  function status(t) { return t >= 11 ? 'Healthy' : t >= 9 ? 'Monitor' : 'High Risk'; }
  var communities = {}, tokens = {}, sunsetMap = {}, orgCounts = {}, viewlog = [];
  names.forEach(function (n, idx) {
    var months = sunset[n] ? MONTHS.slice(0, 3) : isNew[n] ? MONTHS.slice(-2) : MONTHS;
    var lvl = ri(0, 2);
    var s = { Sponsors: clamp(ri(0, 2), 1, 2), Organizers: clamp(lvl + ri(0, 1), 1, 3), Meetings: clamp(lvl + ri(0, 2), 1, 3),
      Attendance: clamp(lvl + ri(-1, 1), 0, 3), Logins: clamp(ri(1, 3), 1, 3), Presentations: clamp(lvl + ri(0, 1), 1, 3) };
    var rows = [];
    months.forEach(function (m, i) {
      if (i) Object.keys(s).forEach(function (k) {
        if (rnd() < 0.3) s[k] = clamp(s[k] + (rnd() < 0.55 ? 1 : -1), k === 'Attendance' ? 0 : 1, k === 'Sponsors' ? 2 : 3);
      });
      var total = s.Sponsors + s.Organizers + s.Meetings + s.Attendance + s.Logins + s.Presentations;
      var orgs = [2, 4, 6, 9][s.Organizers];
      var row = { Community: n, Month: m, Year: 2026, Score_Total: total,
        Quantitative_Status: isNew[n] && i === 0 ? 'New' : status(total) };
      Object.keys(s).forEach(function (k) { row['Score_' + k] = s[k]; });
      row.Raw_W_Sponsors = [0, 1, 4][s.Sponsors] + ' active sponsors';
      row.Raw_W_Organizers = orgs + ' active organizers, ' + Math.round(orgs * [0.3, 0.5, 0.7, 0.9][s.Organizers]) + ' certified';
      row.Raw_W_Meetings = ['', 'Monthly', 'Every other week', 'Every Wednesday'][s.Meetings];
      row.Raw_W_Attendance = 'Avg ' + [0, 7, 16, 28][s.Attendance] + ' attendees';
      row.Raw_W_Logins = [0, 40, 65, 85][s.Logins] + '% of organizers logged in';
      row.Raw_W_Presentations = [0, 3, 7, 12][s.Presentations] + ' founders in pipeline';
      row.Raw_Organizers = orgs;
      row.Raw_Certification_Pct = Math.round([0.3, 0.5, 0.7, 0.9][s.Organizers] * 100);
      row.Raw_Certified_N = Math.round(orgs * [0.3, 0.5, 0.7, 0.9][s.Organizers]);
      rows.push(row);
    });
    communities[n] = rows;
    tokens[n] = 'community.html?c=' + encodeURIComponent(n);
    sunsetMap[n] = !!sunset[n];
    orgCounts[n] = rows[rows.length - 1].Raw_Organizers;
    var views = ri(0, 6);
    for (var v = 0; v < views; v++) viewlog.push({ community: n, timestamp: new Date(Date.now() - ri(0, 40) * 86400000 - ri(0, 12) * 3600000).toString() });
  });
  window.DEMO_COORDS = COORDS;
  window.DEMO_DATA = { communities: communities, tokens: tokens, sunset: sunsetMap, viewlog: viewlog, orgCounts: orgCounts };
})();
