// Browser-safe tools: same code runs in Node (tests) and in the workshop HTML.
const J = async (url) => { const r = await fetch(url); if (!r.ok) throw new Error(`${r.status} ${url}`); return r.json(); };

// Cricket: ESPN public scoreboard (no key, CORS *). Matches `query` against team/series; empty = anything live.
export async function cricket(query = "") {
  const j = await J("https://site.web.api.espn.com/apis/personalized/v2/scoreboard/header?sport=cricket");
  const all = j.sports[0].leagues.flatMap((l) => (l.events || []).map((e) => ({ l: l.name, e })));
  const q = query.toLowerCase();
  const hit = all.filter(({ l, e }) => `${l} ${e.name}`.toLowerCase().includes(q));
  const rows = (hit.length ? hit : all)   // nothing matched (e.g. "live scores")? show what's live instead
    .sort((a, b) => (b.e.status === "in") - (a.e.status === "in"))   // live first
    .slice(0, 3)
    .map(({ l, e }) => {
      const f = e.fullStatus || {};
      return `${e.name} (${l}) - ${e.status === "in" ? "LIVE" : e.status}${f.session ? ", " + f.session : ""}\n` +
        e.competitors.map((c) => `  ${c.displayName}: ${c.score || "yet to bat"}`).join("\n") +
        `\n  Status: ${f.longSummary || e.summary}`;   // ESPN's own "X lead by N runs" line, so the model never works out who is ahead
    })
    .join("\n\n");
  return rows || `No cricket matches found for "${query}".`;
}

// Weather: Open-Meteo geocode + current conditions (no key, CORS *).
const WMO = { 0: "clear", 1: "mostly clear", 2: "partly cloudy", 3: "overcast", 45: "fog", 51: "drizzle", 61: "rain", 63: "moderate rain", 65: "heavy rain", 80: "showers", 95: "thunderstorm" };
export async function weather(city) {
  const g = (await J(`https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(city)}&count=1`)).results?.[0];
  if (!g) return `Could not find ${city}.`;
  const c = (await J(`https://api.open-meteo.com/v1/forecast?latitude=${g.latitude}&longitude=${g.longitude}&current=temperature_2m,relative_humidity_2m,weather_code&timezone=auto`)).current;
  return `${g.name}: ${c.temperature_2m}°C, ${WMO[c.weather_code] ?? "code " + c.weather_code}, humidity ${c.relative_humidity_2m}%`;
}

// Calculator: only digits and + - * / ( ) . % are allowed through to Function().
export async function calc(expr) {
  if (!/^[\d+\-*/().%\s]+$/.test(expr)) return `Cannot calculate "${expr}".`;
  return `${expr} = ${Function(`"use strict";return (${expr})`)()}`;
}
