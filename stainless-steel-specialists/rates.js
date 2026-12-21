/* Rental math, shared by the page and its tests.

   A rental is billed at the lowest total: full 4-week periods first, then
   weeks, then days. A partial week never costs more than the week rate and
   a partial 4-week period never costs more than the 4-week rate. An item
   that only has a 4-week rate bills by the full period. */
(function (root) {
  "use strict";

  function hasPeriodRate(r) {
    return r.d != null || r.w != null || r.m != null;
  }

  /* Cost of one unit for a number of days. Returns null when the item has no day, week or 4-week rate. */
  function unitCost(r, days) {
    if (!hasPeriodRate(r)) return null;
    days = Math.max(1, Math.round(days));
    var total = 0, left = days;
    if (r.m != null) {
      var periods = Math.floor(left / 28);
      total += periods * r.m;
      left -= periods * 28;
    }
    if (left > 0) {
      var rest = 0;
      if (r.w != null) {
        var weeks = Math.floor(left / 7), extra = left - weeks * 7;
        rest = weeks * r.w;
        if (extra > 0) rest += r.d != null ? Math.min(r.w, extra * r.d) : r.w;
      } else if (r.d != null) {
        rest = left * r.d;
      } else {
        rest = r.m;
      }
      if (r.m != null) rest = Math.min(rest, r.m);
      total += rest;
    }
    return Math.round(total * 100) / 100;
  }

  /* cart: { itemId: quantity }.  lookup: function(id) -> item or undefined. */
  function estimate(cart, lookup, days) {
    var total = 0, separate = 0, lines = [];
    Object.keys(cart).forEach(function (id) {
      var qty = cart[id], item = lookup(id);
      if (!item || !(qty > 0)) return;
      var one = unitCost(item, days);
      if (one == null) {
        separate += 1;
        lines.push({ id: id, qty: qty, cost: null });
      } else {
        var cost = Math.round(one * qty * 100) / 100;
        total += cost;
        lines.push({ id: id, qty: qty, cost: cost });
      }
    });
    return { total: Math.round(total * 100) / 100, separate: separate, lines: lines };
  }

  var api = { hasPeriodRate: hasPeriodRate, unitCost: unitCost, estimate: estimate };
  if (typeof module !== "undefined" && module.exports) module.exports = api;
  else root.SSSRates = api;
})(typeof window !== "undefined" ? window : globalThis);
