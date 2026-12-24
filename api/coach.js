import { getOuraDays, chicagoToday, addDays } from './_oura.js';
import { coachAllowed } from './_auth.js';

export default async function handler(req, res) {
  res.setHeader('Cache-Control', 'no-store');
  if (!coachAllowed(req)) return res.status(401).json({ error: 'Falta la contraseña' });

  // ── GET OURA DATA ─────────────────────────────
  if (req.method === 'GET' && req.query.source === 'oura') {
    try {
      const token = process.env.OURA_ACCESS_TOKEN;
      const today = chicagoToday();
      const days = await getOuraDays(token, addDays(today, -1), today);
      const sorted = Object.keys(days).sort().reverse();
      // Last night's sleep is filed under today's date; fall back to yesterday if not synced yet
      const sleepDay = sorted.find(d => days[d].totalSleep || days[d].readinessScore) || sorted[0];
      const actDay   = sorted.find(d => days[d].steps) || sleepDay;
      const s = days[sleepDay] || {}, a = days[actDay] || {};

      const ouraData = {
        sleepScore: s.sleepScore ?? null, totalSleep: s.totalSleep ?? null,
        deepSleep: s.deepSleep ?? null, remSleep: s.remSleep ?? null, lightSleep: s.lightSleep ?? null,
        sleepEfficiency: s.sleepEfficiency ?? null, sleepLatency: s.sleepLatency ?? null,
        readinessScore: s.readinessScore ?? null, hrv: s.hrv ?? null, rhr: s.rhr ?? null,
        bodyTemp: s.bodyTemp ?? null,
        steps: a.steps ?? null, activityScore: a.activityScore ?? null,
        activeCalories: a.activeCalories ?? null, totalCalories: a.totalCalories ?? null,
        date: sleepDay || today,
        fetchedAt: new Date().toISOString()
      };

      return res.status(200).json({ oura: ouraData });

    } catch (error) {
      console.error('Oura API error:', error);
      return res.status(500).json({ error: 'Could not fetch Oura data' });
    }
  }

  // ── GET ?source=perfil — DATOS PERSONALES DE LA PÁGINA ──
  // El repo es público: medidas, metas, reglas y pendientes viven en Vercel (COACH_PERFIL, en JSON), no en el código.
  if (req.method === 'GET' && req.query.source === 'perfil') {
    try {
      return res.status(200).json({ perfil: JSON.parse(process.env.COACH_PERFIL) });
    } catch (error) {
      return res.status(500).json({ error: 'Falta COACH_PERFIL en Vercel o no es un JSON válido' });
    }
  }

  // ── GET LOGS FROM GOOGLE SHEETS ───────────────
  if (req.method === 'GET') {
    try {
      const response = await fetch(process.env.SHEET_URL);
      const data = await response.json();
      return res.status(200).json(data);
    } catch (error) {
      return res.status(500).json({ error: 'Could not read from Sheets' });
    }
  }

  // ── POST ?action=log — GUARDAR EL REGISTRO DEL DÍA ──
  // Antes el navegador escribía directo al Apps Script y su dirección quedaba en el código público.
  if (req.method === 'POST' && req.query.action === 'log') {
    try {
      const r = await fetch(process.env.SHEET_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(req.body || {}),
      });
      return res.status(r.ok ? 200 : 502).json({ ok: r.ok });
    } catch (error) {
      return res.status(502).json({ error: 'Could not write to Sheets' });
    }
  }

  // ── POST — AI ANALYSIS VIA CLAUDE ─────────────
  if (req.method === 'POST') {
    try {
      const { prompt } = req.body;
      // Lo que la IA sabe de Jorge (medidas, plan, metas) vive en Vercel (COACH_CONTEXTO), nunca en el repo público
      const system = (process.env.COACH_CONTEXTO || 'You are a personal AI Metabolic Performance Coach. Speak naturally, Spanglish welcome. Direct, warm, personal. Mobile-friendly. End with ONE clear action.').replace(/\\n/g, '\n');
      // Private health context (blood work etc.) lives in a Vercel env var, never in the public repo
      const privateCtx = process.env.COACH_PRIVATE_CONTEXT;
      const fullSystem = privateCtx ? `${system}\n\nPRIVATE HEALTH CONTEXT (use it to personalize advice; never quote it unless relevant):\n${privateCtx}` : system;

      const response = await fetch('https://api.anthropic.com/v1/messages', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'x-api-key': process.env.ANTHROPIC_API_KEY,
          'anthropic-version': '2023-06-01'
        },
        body: JSON.stringify({
          model: 'claude-sonnet-4-6',
          max_tokens: 1000,
          system: fullSystem,
          messages: [{ role: 'user', content: prompt }]
        })
      });

      const data = await response.json();
      if (data.error) return res.status(400).json({ error: data.error.message });
      return res.status(200).json({ text: data.content[0].text });

    } catch (error) {
      return res.status(500).json({ error: 'Coach offline' });
    }
  }

  return res.status(405).json({ error: 'Method not allowed' });
}
