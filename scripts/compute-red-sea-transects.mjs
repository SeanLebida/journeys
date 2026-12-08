#!/usr/bin/env node
/**
 * One-off helper: sample ETOPO 2022 60s (ice surface, equals bed in the Red Sea)
 * transects for Exodus crossing candidate pins. Reads ERDDAP CSV on stdin or path.
 */
import { readFileSync, writeFileSync } from 'node:fs';

const GRID_DEG = 1 / 60;
const R = 6371;

const haversine = (lon1, lat1, lon2, lat2) => {
  const toR = (d) => (d * Math.PI) / 180;
  const dLat = toR(lat2 - lat1);
  const dLon = toR(lon2 - lon1);
  const a =
    Math.sin(dLat / 2) ** 2 +
    Math.cos(toR(lat1)) * Math.cos(toR(lat2)) * Math.sin(dLon / 2) ** 2;
  return 2 * R * Math.asin(Math.sqrt(a));
};

const dest = (lon, lat, bearingDeg, distKm) => {
  const br = (bearingDeg * Math.PI) / 180;
  const d = distKm / R;
  const lat1 = (lat * Math.PI) / 180;
  const lon1 = (lon * Math.PI) / 180;
  const lat2 = Math.asin(Math.sin(lat1) * Math.cos(d) + Math.cos(lat1) * Math.sin(d) * Math.cos(br));
  const lon2 =
    lon1 +
    Math.atan2(Math.sin(br) * Math.sin(d) * Math.cos(lat1), Math.cos(d) - Math.sin(lat1) * Math.sin(lat2));
  return [(lon2 * 180) / Math.PI, (lat2 * 180) / Math.PI];
};

const csvPath = process.argv[2] || '/tmp/etopo_redsea.csv';
const raw = readFileSync(csvPath, 'utf8');
const grid = new Map();
for (const line of raw.split('\n')) {
  if (!line || line.startsWith('latitude') || line.startsWith('degrees')) continue;
  const [latS, lonS, zS] = line.split(',');
  if (!latS || !lonS || !zS) continue;
  const lat = Number(latS);
  const lon = Number(lonS);
  const z = Number(zS);
  if (!Number.isFinite(z)) continue;
  grid.set(`${lat.toFixed(6)},${lon.toFixed(6)}`, z);
}

const sample = (lon, lat) => {
  let best;
  let bestD = Infinity;
  for (const [key, z] of grid) {
    const [la, lo] = key.split(',').map(Number);
    const d = (la - lat) ** 2 + (lo - lon) ** 2;
    if (d < bestD) {
      bestD = d;
      best = z;
    }
  }
  return bestD < (GRID_DEG * 2) ** 2 ? best : undefined;
};

const candidates = [
  { id: 'cand-crossing-ballah', lon: 32.3, lat: 30.7, bearing: 0, label: 'Ballah region (N-S across isthmus)' },
  { id: 'cand-crossing-great-bitter-lake', lon: 32.37461, lat: 30.33275, bearing: 90, label: 'Great Bitter Lake (E-W)' },
  { id: 'cand-crossing-lake-timsah', lon: 32.28684, lat: 30.57857, bearing: 90, label: 'Lake Timsah (E-W)' },
  {
    id: 'cand-crossing-gulf-of-suez',
    lon: 32.52627,
    lat: 29.875,
    bearing: 90,
    label: 'Northern Gulf of Suez (E-W at open water latitude through pin longitude)',
    pinLand: true,
  },
  { id: 'cand-crossing-nuweiba', lon: 34.6634, lat: 29.04681, bearing: 90, label: 'Nuweiba (E-W across Gulf of Aqaba)' },
  { id: 'cand-crossing-strait-of-tiran', lon: 34.47072, lat: 28.02358, bearing: 45, label: 'Strait of Tiran (NE-SW)' },
  { id: 'cand-crossing-head-of-aqaba', lon: 34.94821, lat: 29.55805, bearing: 0, label: 'Head of Gulf of Aqaba (N-S)' },
];

const walkableBand = (maxSustainedPct) => {
  if (maxSustainedPct <= 10) return 'people, flocks, and carts';
  if (maxSustainedPct <= 15) return 'people and flocks; carts struggle';
  if (maxSustainedPct <= 25) return 'people and goats; loaded carts no';
  return 'not a road for this company';
};

const maxSustainedGrade = (waterPts, windowKm) => {
  let worst = 0;
  for (let i = 0; i < waterPts.length; i++) {
    let dist = 0;
    let dz = 0;
    for (let j = i + 1; j < waterPts.length && dist < windowKm; j++) {
      dist += waterPts[j].segKm;
      dz = waterPts[j].z - waterPts[i].z;
      if (dist >= windowKm * 0.95) {
        const g = (Math.abs(dz) / (dist * 1000)) * 100;
        if (g > worst) worst = g;
      }
    }
  }
  // point-to-point steepest segment
  for (let i = 1; i < waterPts.length; i++) {
    const dist = waterPts[i].segKm;
    if (dist < 1e-6) continue;
    const g = (Math.abs(waterPts[i].z - waterPts[i - 1].z) / (dist * 1000)) * 100;
    if (g > worst) worst = g;
  }
  return worst;
};

const median = (arr) => {
  if (!arr.length) return 0;
  const s = [...arr].sort((a, b) => a - b);
  const m = Math.floor(s.length / 2);
  return s.length % 2 ? s[m] : (s[m - 1] + s[m]) / 2;
};

const results = [];
const transectLines = ['candidate_id,step_km,lon,lat,z_m'];

const trimToWaterCrossing = (path) => {
  const pinIdx = path.findIndex((p) => Math.abs(p.cum) < 1e-6);
  const runs = [];
  let start = -1;
  for (let i = 0; i < path.length; i++) {
    if (path[i].z < -0.5) {
      if (start < 0) start = i;
    } else if (start >= 0) {
      runs.push([start, i - 1]);
      start = -1;
    }
  }
  if (start >= 0) runs.push([start, path.length - 1]);
  if (!runs.length) return path;
  let best = runs[0];
  let bestD = Infinity;
  for (const [a, b] of runs) {
    const mid = (a + b) / 2;
    const d = Math.abs(mid - (pinIdx < 0 ? 0 : pinIdx));
    if (d < bestD) {
      bestD = d;
      best = [a, b];
    }
  }
  return path.slice(Math.max(0, best[0] - 1), Math.min(path.length, best[1] + 2));
};

const walkRay = (lon0, lat0, bearing, sign) => {
  const stepKm = GRID_DEG * 111 * Math.cos((lat0 * Math.PI) / 180);
  const pts = [];
  let lon = lon0;
  let lat = lat0;
  let cum = 0;
  let sawWater = false;
  let landAfterWater = 0;
  for (let i = 0; i < 250; i++) {
    const z = sample(lon, lat);
    if (z === undefined) break;
    pts.push({ cum: sign * cum, lon, lat, z });
    if (z < -0.5) sawWater = true;
    if (sawWater && z > 5) {
      landAfterWater += 1;
      if (landAfterWater >= 3) break;
    } else landAfterWater = 0;
    cum += stepKm;
    [lon, lat] = dest(lon, lat, bearing, stepKm);
  }
  return pts;
};

for (const c of candidates) {
  const back = walkRay(c.lon, c.lat, (c.bearing + 180) % 360, -1)
    .filter((p) => p.cum < 0)
    .reverse();
  const fwd = walkRay(c.lon, c.lat, c.bearing, 1).filter((p) => p.cum > 0);
  let path = trimToWaterCrossing([
    ...back,
    { cum: 0, lon: c.lon, lat: c.lat, z: sample(c.lon, c.lat) },
    ...fwd,
  ]);
  let base = 0;
  path = path.map((p, i) => {
    if (i === 0) return { ...p, cum: 0 };
    const prev = path[i - 1];
    base += haversine(prev.lon, prev.lat, p.lon, p.lat);
    return { ...p, cum: base };
  });
  const waterOnly = path.filter((p) => p.z < -0.5);
  const lengthKm =
    waterOnly.length > 1
      ? waterOnly[waterOnly.length - 1].cum - waterOnly[0].cum
      : path.length > 1
        ? path[path.length - 1].cum - path[0].cum
        : 0;
  const minZ = waterOnly.length ? Math.min(...waterOnly.map((p) => p.z)) : null;
  const grades = [];
  for (let i = 1; i < path.length; i++) {
    const onWater = path[i].z < -0.5 || path[i - 1].z < -0.5;
    if (!onWater) continue;
    const seg = haversine(path[i - 1].lon, path[i - 1].lat, path[i].lon, path[i].lat);
    if (seg < 1e-6) continue;
    grades.push((Math.abs(path[i].z - path[i - 1].z) / (seg * 1000)) * 100);
  }
  const steepest = grades.length ? Math.max(...grades) : 0;
  const med = median(grades);
  const band = walkableBand(steepest);
  const pinNote = c.pinLand
    ? ' Candidate region pin (lat 29.974) sits on ETOPO dry land at Suez town; transect uses open gulf at lat 29.875 through the pin longitude.'
    : sample(c.lon, c.lat) > -0.5
      ? ' Region pin sits on ETOPO dry land; transect runs through nearest open water along the same bearing.'
      : '';
  path.forEach((p) => transectLines.push(`${c.id},${p.cum.toFixed(3)},${p.lon},${p.lat},${p.z}`));
  results.push({
    id: c.id,
    label: c.label,
    lengthKm: Number(lengthKm.toFixed(1)),
    minDepthM: minZ === null ? null : Number((-minZ).toFixed(1)),
    minElevM: minZ === null ? null : Number(minZ.toFixed(1)),
    steepest1kmPct: Number(steepest.toFixed(2)),
    medianGradePct: Number(med.toFixed(2)),
    walkable: band,
    shoreMethod:
      'Shore-to-shore along bearing ' +
      c.bearing +
      ' deg from the candidate pin; endpoints where ETOPO z > 5 m for three consecutive steps.' +
      pinNote,
  });
}

const outJson = '/mnt/FastStorage/SynologyDrive/DesignWork/Portfolio/Github/Apps/Journeys/docs/research/2026-12-08-red-sea-transects.csv';
writeFileSync(outJson, transectLines.join('\n') + '\n');
console.log(JSON.stringify(results, null, 2));