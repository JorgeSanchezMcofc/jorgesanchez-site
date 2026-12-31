/* El ambiente de los juegos de fiestas: música original sintetizada aquí mismo (sin archivos ni canciones ajenas) y la mejor voz que tenga el navegador.
   Lo usan la Sala de juegos y los que se vayan sumando. Cada pieza apunta un compás completo de notas y se repite hasta que cambie el momento. */
window.Fiesta = (function () {
  const hz = n => 440 * Math.pow(2, (n - 69) / 12);
  let siseo = null;
  function banda(ac, sale, t0, vel) {      /* los instrumentos; vel acelera la pieza completa */
    if (!siseo || siseo.sampleRate !== ac.sampleRate) { siseo = ac.createBuffer(1, ac.sampleRate, ac.sampleRate); const d = siseo.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1; }
    const T = x => t0 + x / vel, env = (t, a, d, v) => { const g = ac.createGain(); g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(v, t + a); g.gain.exponentialRampToValueAtTime(.0008, t + d); return g; };
    return {
      bombo(x, v) { const t = T(x), o = ac.createOscillator(), g = env(t, .003, .3, v); o.frequency.setValueAtTime(165, t); o.frequency.exponentialRampToValueAtTime(46, t + .11); o.connect(g); g.connect(sale); o.start(t); o.stop(t + .32); },
      golpe(x, d, v, tipo, fr, q) { const t = T(x), s = ac.createBufferSource(), f = ac.createBiquadFilter(), g = env(t, .002, d, v); s.buffer = siseo; f.type = tipo; f.frequency.value = fr; f.Q.value = q || .8; s.connect(f); f.connect(g); g.connect(sale); s.start(t, Math.random() * .5); s.stop(t + d + .02); },
      tono(x, n, d, v, tipo, corte, hasta) {
        const t = T(x), o = ac.createOscillator(), g = env(t, .006, d, v); o.type = tipo; o.frequency.setValueAtTime(hz(n), t); if (hasta) o.frequency.exponentialRampToValueAtTime(hz(hasta), t + d * .8);
        if (corte) { const f = ac.createBiquadFilter(); f.type = 'lowpass'; f.Q.value = 5; f.frequency.setValueAtTime(corte, t); f.frequency.exponentialRampToValueAtTime(Math.max(90, corte * .25), t + d); o.connect(f); f.connect(g); } else o.connect(g);
        g.connect(sale); o.start(t); o.stop(t + d + .02);
      },
      silbido(x, n, d, v) {      /* silbido con vibrato, como de película de vaqueros */
        const t = T(x), o = ac.createOscillator(), l = ac.createOscillator(), lg = ac.createGain(), g = ac.createGain(); o.type = 'sine'; o.frequency.setValueAtTime(hz(n - 1), t); o.frequency.exponentialRampToValueAtTime(hz(n), t + .07);
        l.frequency.value = 5.5; lg.gain.value = hz(n) * .012; l.connect(lg); lg.connect(o.frequency); g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(v, t + .06); g.gain.setValueAtTime(v, t + d * .7); g.gain.linearRampToValueAtTime(0, t + d); o.connect(g); g.connect(sale); o.start(t); l.start(t); o.stop(t + d + .02); l.stop(t + d + .02);
      },
      sucio(x, n, d, v) {
        const t = T(x), f = ac.createBiquadFilter(), g = env(t, .006, d, v); f.type = 'lowpass'; f.frequency.value = 620; f.Q.value = 3;
        [['sawtooth', 12, .8], ['sine', 0, 1]].forEach(k => { const o = ac.createOscillator(), m = ac.createGain(); m.gain.value = k[2]; o.type = k[0]; o.frequency.setValueAtTime(hz(n + k[1]), t); o.frequency.setValueAtTime(hz(n + k[1]), t + d * .6); o.frequency.exponentialRampToValueAtTime(hz(n + k[1] - 3), t + d); o.connect(m); m.connect(f); o.start(t); o.stop(t + d + .02); });
        f.connect(g); g.connect(sale);
      },
      raya(x, d, v) {
        const t = T(x), s = ac.createBufferSource(), f = ac.createBiquadFilter(), g = env(t, .008, d, v); s.buffer = siseo; f.type = 'bandpass'; f.Q.value = 3; f.frequency.setValueAtTime(700, t); f.frequency.exponentialRampToValueAtTime(3400, t + d * .45); f.frequency.exponentialRampToValueAtTime(600, t + d); s.connect(f); f.connect(g); g.connect(sale); s.start(t); s.stop(t + d + .02);
      }
    };
  }
  const en = (l, i) => l.indexOf(i) >= 0;
  const ROLA = {
    punchis(b) {      /* la sala de espera y los finales: 130 por minuto */
      const q = 60 / 130, raiz = [45, 45, 41, 43], riff = [12, 0, 15, 12, 0, 19, 0, 15, 12, 0, 15, 17, 0, 15, 12, 10];
      for (let c = 0; c < 8; c++) for (let i = 0; i < 16; i++) {
        const x = (c * 4 + i / 4) * q, r = raiz[c % 4];
        if (i % 4 === 0) b.bombo(x, .5); if (i % 4 === 2) { b.golpe(x, .09, .13, 'highpass', 7500); b.tono(x, r, q * .46, .2, 'sawtooth', 900); }
        if (i === 4 || i === 12) b.golpe(x, .15, .22, 'bandpass', 1700);
        if (c >= 4 && riff[i]) b.tono(x, r + 12 + riff[i], .17, .055, 'square', 3200);
      }
      return 32 * q;
    },
    reggaeton(b) {      /* 90 por minuto */
      const s = 60 / 90 / 4, raiz = [38, 38, 34, 33], mel = {0: 62, 3: 65, 6: 63, 8: 62, 11: 58, 14: 57};
      for (let c = 0; c < 4; c++) for (let i = 0; i < 16; i++) {
        const x = (c * 16 + i) * s; if (i % 4 === 0) b.bombo(x, .55);
        if (en([3, 6, 11, 14], i)) { b.golpe(x, .13, .34, 'bandpass', i % 8 === 3 ? 1500 : 2100, 1.1); b.tono(x, 55, .07, .12, 'triangle', 0, 45); }
        if (i % 2 === 0) b.golpe(x, .035, .055, 'highpass', 8200);
        if (en([0, 3, 6, 8, 11, 14], i)) b.sucio(x, raiz[c], s * (i === 0 || i === 8 ? 2.7 : 1.9), .3);
        if (mel[i]) b.tono(x, mel[i] + (c === 3 && i > 6 ? -1 : 0), s * 2.2, .07, 'square', 1900);
      }
      return 64 * s;
    },
    dj(b) {      /* base con scratches: 104 por minuto */
      const s = 60 / 104 / 4, bajo = {0: 0, 3: 0, 6: 3, 7: 5, 10: 0, 13: -2}, raiz = [40, 40, 45, 43], ac = [[64, 67, 71, 74], [64, 67, 71, 74], [64, 67, 69, 72], [62, 66, 67, 71]];
      for (let c = 0; c < 4; c++) for (let i = 0; i < 16; i++) {
        const x = (c * 16 + i + (i % 2 ? .18 : 0)) * s; if (en([0, 7, 10], i)) b.bombo(x, .5);
        if (i === 4 || i === 12) { b.golpe(x, .16, .3, 'bandpass', 1900); b.golpe(x, .1, .1, 'highpass', 5000); }
        if (i % 2 === 0) b.golpe(x, i === 14 ? .13 : .035, .07, 'highpass', 8000);
        if (bajo[i] != null) b.tono(x, raiz[c] + bajo[i], s * 2.3, .3, 'sawtooth', 700);
        if (i === 2 || i === 9) ac[c].forEach(n => b.tono(x, n, .3, .05, 'triangle'));
        if (c === 3 && en([8, 10, 11, 12, 14], i)) b.raya(x, s * (i === 12 || i === 8 ? 1.8 : .95), .28);
      }
      return 64 * s;
    },
    vaquero(b) {      /* la noche en Pueblo Chico: galope, cuerda grave y un silbido */
      const s = 60 / 96 / 4, raiz = [40, 40, 36, 38, 40, 45, 47, 40], mel = [[0, 0, 71, 6], [0, 8, 76, 6], [1, 0, 74, 3], [1, 4, 71, 9], [2, 0, 72, 6], [2, 8, 76, 6], [3, 0, 74, 13], [4, 0, 71, 6], [4, 8, 76, 6], [5, 0, 79, 4], [5, 5, 76, 9], [6, 0, 75, 6], [6, 8, 71, 6], [7, 0, 76, 13]];
      for (let c = 0; c < 8; c++) for (let i = 0; i < 16; i++) {
        const x = (c * 16 + i) * s;
        if (en([0, 2, 3], i % 4)) b.golpe(x, .05, i % 4 ? .07 : .13, 'bandpass', i % 4 ? 900 : 520, 4);
        if (i === 0 || i === 6 || i === 10) b.tono(x, raiz[c] + (i === 6 ? 7 : 0), .5, .22, 'sawtooth', 1100);
        if (i === 12) b.tono(x, raiz[c] + 12, .35, .1, 'triangle');
      }
      mel.forEach(m => b.silbido((m[0] * 16 + m[1]) * s, m[2], m[3] * s, .085));
      return 128 * s;
    },
    tension(b) {      /* votaciones y momentos de nervios: corazón, reloj y cuerdas */
      const q = 60 / 112;
      for (let c = 0; c < 4; c++) for (let i = 0; i < 8; i++) {
        const x = (c * 4 + i / 2) * q; if (i === 0 || i === 1) b.bombo(x, i ? .28 : .45);
        b.golpe(x, .03, i % 2 ? .06 : .12, 'bandpass', i % 2 ? 2600 : 3400, 6);
        b.tono(x, [38, 38, 39, 37][c] + (i % 2 ? 12 : 0), q * .42, .15, 'sawtooth', 700);
        if (i === 6) b.tono(x, [62, 63, 65, 61][c], q * .9, .06, 'square', 1500);
      }
      return 16 * q;
    },
    pensar(b) {      /* tranquilo, para pensar o platicar encima */
      const s = 60 / 82 / 4, ac = [[57, 60, 64, 67], [53, 57, 60, 64], [48, 55, 59, 64], [55, 59, 62, 65]], baj = [45, 41, 36, 43], mel = {0: 76, 5: 72, 10: 74};
      for (let c = 0; c < 4; c++) for (let i = 0; i < 16; i++) {
        const x = (c * 16 + i + (i % 2 ? .3 : 0)) * s; if (i === 0 || i === 7 || i === 10) b.bombo(x, .34); if (i === 4 || i === 12) b.golpe(x, .12, .15, 'bandpass', 1500);
        if (i % 2 === 0) b.golpe(x, .03, .035, 'highpass', 7000); if (i === 0 || i === 10) b.tono(x, baj[c], .7, .22, 'triangle');
        if (i === 0 || i === 9) ac[c].forEach((n, k) => b.tono(x + k * .02, n, 1.1, .05, 'sine'));
        if (c % 2 && mel[i]) b.tono(x, mel[i], .6, .05, 'triangle');
      }
      return 64 * s;
    },
    cumbia(b) {      /* güiro, bajo saltado y acordeón: 96 por minuto */
      const s = 60 / 96 / 4, baj = [[45, 52, 45], [45, 52, 45], [40, 47, 44], [45, 52, 45]], ac = [[57, 60, 64], [57, 60, 64], [56, 59, 64], [57, 60, 64]], mel = [[0, 0, 76], [0, 3, 76], [0, 6, 74], [0, 8, 72], [0, 12, 71], [1, 0, 72], [1, 4, 69], [1, 10, 71], [1, 12, 72], [2, 0, 74], [2, 3, 74], [2, 6, 72], [2, 8, 71], [2, 12, 68], [3, 0, 69], [3, 8, 76], [3, 10, 74], [3, 12, 72], [3, 14, 71]];
      for (let c = 0; c < 4; c++) for (let i = 0; i < 16; i++) {
        const x = (c * 16 + i) * s; if (i % 8 === 0) b.bombo(x, .45);
        if (i % 4 === 0) b.golpe(x, .16, .1, 'bandpass', 5200, 2); else if (i % 4 > 1) b.golpe(x, .045, .08, 'bandpass', 6000, 2);      /* güiro: largo, corto, corto */
        if (i === 0 || i === 8 || i === 12) b.tono(x, baj[c][i === 0 ? 0 : i === 8 ? 1 : 2], .36, .3, 'triangle');
        if (i % 8 === 4) ac[c].forEach(n => b.tono(x, n, .16, .045, 'sawtooth', 2400));
        if (i === 14 && c % 2) { b.tono(x, 74, .08, .1, 'sine', 0, 66); b.tono(x + s, 67, .1, .1, 'sine', 0, 60); }
      }
      mel.forEach(m => { const x = (m[0] * 16 + m[1]) * s; b.tono(x, m[2], .3, .055, 'square', 3000); b.tono(x, m[2] + .12, .3, .04, 'sawtooth', 2600); });
      return 64 * s;
    },
    traviesa(b) {      /* pasitos de caricatura para escribir y dibujar */
      const e = 60 / 126 / 2, baj = [48, 55, 48, 55, 53, 57, 55, 50], mel = [72, 0, 76, 75, 76, 0, 79, 0, 77, 76, 74, 0, 71, 0, 67, 0, 72, 0, 76, 75, 76, 0, 81, 0, 79, 77, 74, 71, 72, 0, 0, 0];
      for (let i = 0; i < 32; i++) {
        const x = i * e; if (i % 4 === 0) { b.tono(x, baj[i / 4], .22, .26, 'triangle'); b.bombo(x, .2); } if (i % 4 === 2) b.golpe(x, .05, .12, 'bandpass', 2400, 3);
        if (mel[i]) { b.tono(x, mel[i], .16, .1, 'triangle'); b.tono(x, mel[i] + 12, .07, .03, 'square', 3000); }
        if (i % 8 === 7) b.golpe(x, .04, .09, 'bandpass', 1100, 8);
      }
      return 32 * e;
    },
    concurso(b) {      /* programa de concursos: metales, bajo caminando y tarola */
      const e = 60 / 138 / 2, baj = [48, 52, 55, 57, 53, 57, 60, 57, 50, 53, 57, 59, 55, 53, 52, 50], ac = [[60, 64, 67, 70], [60, 65, 69, 72], [62, 65, 69, 72], [59, 62, 65, 67]], g = [0, 3, 6];
      for (let i = 0; i < 32; i++) {
        const x = i * e, c = i >> 3, k = i % 8; if (i % 2 === 0) { b.tono(x, baj[i >> 1], .24, .26, 'triangle'); b.golpe(x, .05, .06, 'highpass', 7000); }
        if (k === 0 || k === 5) b.bombo(x, .4); if (k === 2 || k === 6) b.golpe(x, .12, .22, 'bandpass', 1900);
        if (g.indexOf(k) >= 0) ac[c].forEach(n => b.tono(x, n, k === 6 ? .3 : .13, .045, 'sawtooth', 3200));
        if (c === 3 && k > 3) b.tono(x, 72 + [0, 2, 4, 7][k - 4], .14, .07, 'square', 3600);
      }
      return 32 * e;
    }
  };
  const NIVEL = {punchis: .7, reggaeton: .55, dj: .6, vaquero: .8, tension: .7, pensar: .8, cumbia: .75, traviesa: .9, concurso: .7};

  let act = null, abajo = false, turno = 0, reloj = 0;
  const nivel = a => a.vol * (abajo ? .38 : 1);
  /* toca una pieza hasta nuevo aviso. Si ya está sonando, solo ajusta el volumen: se puede llamar en cada redibujo */
  function toca(ac, sale, k, o) {
    o = o || {}; const vol = o.vol || 1; if (!ac || ac.state !== 'running' || !ROLA[k]) return;
    if (act && act.k === k && act.ac === ac) { act.prisa = o.prisa; if (act.vol !== vol) { act.vol = vol; act.g.gain.setTargetAtTime(nivel(act), ac.currentTime, .3); } return; }
    para(o.seco); const g = ac.createGain(), m = ac.createGain(), a = act = {k: k, ac: ac, g: g, vol: vol, prisa: o.prisa, reloj: 0}; m.gain.value = NIVEL[k]; g.gain.value = nivel(a); g.connect(m); m.connect(sale);
    let t0 = ac.currentTime + .08 + (o.tras || 0);
    const vuelta = () => { if (act !== a) return; const v = a.prisa && a.prisa() ? 1.3 : 1; t0 = Math.max(t0, ac.currentTime + .03); t0 += ROLA[k](banda(ac, g, t0, v)) / v; a.reloj = setTimeout(vuelta, Math.max(50, (t0 - ac.currentTime - .5) * 1000)); };
    try { vuelta(); } catch (e) {}
  }
  function para(seco) {      /* se va bajando; con seco se corta de golpe, como cuando apagan la bocina */
    const a = act; if (!a) return; act = null; clearTimeout(a.reloj); const t = a.ac.currentTime; a.g.gain.cancelScheduledValues(t); a.g.gain.setTargetAtTime(0, t, seco ? .012 : .2); setTimeout(() => { try { a.g.disconnect(); } catch (e) {} }, 1400);
  }
  function baja(si) { abajo = si; if (act) act.g.gain.setTargetAtTime(nivel(act), act.ac.currentTime, .12); }

  /* ---------- la voz ----------
     Las voces neuronales suenan a persona y las viejas a robot. En español va primero la colombiana (Edge trae a Salomé y a Gonzalo). */
  const natural = v => /natural|neural|premium|enhanced|mejorada|siri/i.test(v.name + ' ' + v.voiceURI) ? 2 : /google/i.test(v.name) ? 1 : 0;
  const region = v => (v.lang || '').replace('_', '-').toLowerCase(), esCO = v => region(v) === 'es-co';
  function voces(todas, lang) {
    const ing = lang === 'en', lat = ['es-ve', 'es-ec', 'es-pe', 'es-mx', 'es-us', 'es-419', 'es-cr', 'es-pa'];
    const pts = v => (!ing && esCO(v) ? 100 : 0) + natural(v) * 20 + (ing ? (region(v) === 'en-us' ? 5 : 0) : lat.indexOf(region(v)) >= 0 ? 12 - lat.indexOf(region(v)) : 0);
    return todas.filter(v => region(v).slice(0, 2) === (ing ? 'en' : 'es')).map((v, i) => [pts(v), i, v]).sort((a, b) => b[0] - a[0] || a[1] - b[1]).map(x => x[2]);
  }
  const nomVoz = v => String(v.name).replace(/^(Microsoft|Google)\s+/i, '').replace(/\s*(Online)?\s*\((Natural|Enhanced|Premium)\).*$/i, '').replace(/\s+-\s+.*$/, '') + ' (' + region(v).slice(3).toUpperCase() + ')';
  let cual = null;
  function di(v, txt, animo) {      /* animo: 1 emocionado, -1 con sueño. Mientras habla, la música baja */
    if (!v) return; txt = String(txt).replace(/[“”"]/g, '');
    try {
      speechSynthesis.cancel(); const yo = ++turno, listo = () => { if (yo === turno) baja(false); }; baja(true);
      (natural(v) === 2 && txt.length < 240 ? [txt] : txt.match(/[^.!?…:]+[.!?…:]*/g) || []).map(x => x.trim()).filter(Boolean).forEach(s => { const u = cual = new SpeechSynthesisUtterance(s); u.voice = v; u.lang = v.lang; u.rate = animo < 0 ? .86 : animo ? 1.16 : 1.1; u.pitch = animo < 0 ? .85 : animo ? 1.3 : 1.15; u.volume = 1; speechSynthesis.speak(u); });
      if (cual) { cual.onend = listo; cual.onerror = listo; } clearTimeout(reloj); reloj = setTimeout(listo, 1500 + txt.length * 95);
    } catch (e) { baja(false); }
  }
  function calla() { try { speechSynthesis.cancel(); } catch (e) {} turno++; baja(false); }
  return {toca, para, voces, nomVoz, esCO, di, calla, banda, ROLA, NIVEL, sonando: () => act ? act.k : ''};
})();
