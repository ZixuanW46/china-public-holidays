#!/usr/bin/env node
// Standalone zero-dependency generator for China public holidays & make-up workdays (.ics).
// Usage:
//   node generate.mjs                                # refreshes both .ics files in this folder
//   node generate.mjs --year 2027                    # prints 2027 .ics to stdout
//   node generate.mjs --from 2027-02-04 --to 2027-02-15
import {readFile, writeFile} from 'node:fs/promises';
import path from 'node:path';
import {fileURLToPath} from 'node:url';

const ISO = /^\d{4}-\d{2}-\d{2}$/;
const DAYS_NAME = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
const TEXT_ENC = new TextEncoder();

const isIsoDate = s =>
  typeof s === 'string' &&
  ISO.test(s) &&
  !Number.isNaN(Date.parse(`${s}T00:00:00Z`)) &&
  new Date(`${s}T00:00:00Z`).toISOString().slice(0, 10) === s;

function addDays(iso, delta) {
  if (!isIsoDate(iso) || !Number.isInteger(delta)) return null;
  const dt = new Date(`${iso}T00:00:00Z`);
  dt.setUTCDate(dt.getUTCDate() + delta);
  const y = dt.getUTCFullYear();
  if (!Number.isFinite(y) || y < 0 || y > 9999) return null;
  return `${String(y).padStart(4, '0')}-${String(dt.getUTCMonth() + 1).padStart(2, '0')}-${String(dt.getUTCDate()).padStart(2, '0')}`;
}

const weekdayName = iso => DAYS_NAME[new Date(`${iso}T00:00:00Z`).getUTCDay()];

// 12306 sells tickets 15 days ahead counting the travel day -> subtract 14 calendar days.
const railSaleOpenDate = travelDate => (isIsoDate(travelDate) ? addDays(travelDate, -14) : null);

function icsEscape(s) {
  return String(s ?? '').replace(/\\/g, '\\\\').replace(/;/g, '\\;').replace(/,/g, '\\,').replace(/\r?\n/g, '\\n');
}

function icsFold(line) {
  const bytes = [];
  let cur = '';
  for (const ch of line) {
    if (TEXT_ENC.encode(`${cur}${ch}`).length > 74) {
      bytes.push(cur);
      cur = ` ${ch}`;
    } else {
      cur += ch;
    }
  }
  if (cur) bytes.push(cur);
  return bytes.join('\r\n');
}

export function holidayCalendarIcs(data, {year = null, from = null, to = null, origin = 'https://chinafootnotes.com'} = {}) {
  const stamp = `${(data.checkedAt || '2026-12-07').replace(/-/g, '')}T000000Z`;
  let periods = data.periods ?? [];
  let makeups = data.makeupWorkdays ?? [];
  if (year) {
    const y = Number(year);
    periods = periods.filter(p => p.year === y);
    makeups = makeups.filter(m => m.year === y);
  }
  if (from || to) {
    const start = from || to;
    const end = to || from;
    periods = periods.filter(p => !(p.end < start || p.start > end));
    makeups = makeups.filter(m => m.date >= start && m.date <= end);
  }
  const calTitle = year
    ? `China Public Holidays ${year} (China Footnotes)`
    : from || to
      ? `China Holidays Check ${from || to}..${to || from}`
      : 'China Public Holidays 2026–2027 (China Footnotes)';
  const lines = [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//China Footnotes//China Public Holidays Tool//EN',
    'CALSCALE:GREGORIAN',
    'METHOD:PUBLISH',
    icsFold(`X-WR-CALNAME:${calTitle}`),
    'X-WR-TIMEZONE:Asia/Shanghai'
  ];
  for (const p of periods) {
    const dtEnd = addDays(p.end, 1).replace(/-/g, '');
    const saleOpen = railSaleOpenDate(p.start);
    const desc = [
      `${p.name} (${p.nameZh}) — ${p.days}-day official State Council holiday period (${p.start} to ${p.end}).`,
      p.noticeSummary,
      `12306 rail sale estimate for ${p.start}: ${saleOpen} (calculated as travel day minus 14 days from 12306's general 15-day rule).`,
      p.travellerNote,
      `Full details & sight rules: ${origin}/tools/holiday-calendar`
    ].filter(Boolean).join('\n\n');
    lines.push(
      'BEGIN:VEVENT',
      `UID:${p.id}@chinafootnotes.com`,
      `DTSTAMP:${stamp}`,
      `DTSTART;VALUE=DATE:${p.start.replace(/-/g, '')}`,
      `DTEND;VALUE=DATE:${dtEnd}`,
      icsFold(`SUMMARY:${icsEscape(`${p.name} (${p.nameZh}) — China Public Holiday`)}`),
      icsFold(`DESCRIPTION:${icsEscape(desc)}`),
      icsFold(`URL:${origin}/tools/holiday-calendar?from=${p.start}&to=${p.end}`),
      'TRANSP:TRANSPARENT',
      'END:VEVENT'
    );
  }
  for (const m of makeups) {
    const dtEnd = addDays(m.date, 1).replace(/-/g, '');
    const desc = [
      `Official State Council make-up workday (调休上班) — offices, schools and commuter services run a weekday schedule.`,
      m.summary,
      `Source & trip checker: ${origin}/tools/holiday-calendar`
    ].filter(Boolean).join('\n\n');
    lines.push(
      'BEGIN:VEVENT',
      `UID:makeup-${m.date}@chinafootnotes.com`,
      `DTSTAMP:${stamp}`,
      `DTSTART;VALUE=DATE:${m.date.replace(/-/g, '')}`,
      `DTEND;VALUE=DATE:${dtEnd}`,
      icsFold(`SUMMARY:${icsEscape(`China Make-up Workday (调休上班) — ${weekdayName(m.date)}`)}`),
      icsFold(`DESCRIPTION:${icsEscape(desc)}`),
      icsFold(`URL:${origin}/tools/holiday-calendar?from=${m.date}&to=${m.date}`),
      'TRANSP:TRANSPARENT',
      'END:VEVENT'
    );
  }
  lines.push('END:VCALENDAR', '');
  return lines.join('\r\n');
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const dir = path.dirname(fileURLToPath(import.meta.url));
  const args = process.argv.slice(2);
  const arg = k => {
    const i = args.indexOf(k);
    return i >= 0 ? args[i + 1] : null;
  };
  const year = arg('--year');
  const from = arg('--from');
  const to = arg('--to');
  const dataset = JSON.parse(await readFile(path.join(dir, 'china-holidays-2026-2027.json'), 'utf8'));

  if (year || from || to) {
    process.stdout.write(holidayCalendarIcs(dataset, {year: year ? Number(year) : null, from, to}));
  } else {
    await Promise.all([
      writeFile(path.join(dir, 'china-holidays-2026-2027.ics'), holidayCalendarIcs(dataset)),
      writeFile(path.join(dir, 'china-holidays-2027.ics'), holidayCalendarIcs(dataset, {year: 2027}))
    ]);
    console.log('Refreshed china-holidays-2026-2027.ics and china-holidays-2027.ics');
  }
}
