/* LEY DAY'S 1.3: nhập file lịch .ics (Google Calendar, lịch iPhone, Outlook...) */
(function () {
  'use strict';
  const B = window.Bino = window.Bino || {};
  const $ = id => document.getElementById(id);
  const DAYS = { SU: 0, MO: 1, TU: 2, WE: 3, TH: 4, FR: 5, SA: 6 };
  const MAX_OCC = 500;          // trần số buổi khi phải bung lịch lặp phức tạp thành danh sách ngày
  const HORIZON_DAYS = 400;     // lịch lặp mãi kiểu tháng/năm: bung tối đa khoảng 13 tháng tới
  const WIN_TZ = {
    'SE Asia Standard Time': 'Asia/Bangkok', 'China Standard Time': 'Asia/Shanghai', 'Singapore Standard Time': 'Asia/Singapore',
    'Tokyo Standard Time': 'Asia/Tokyo', 'Korea Standard Time': 'Asia/Seoul', 'Taipei Standard Time': 'Asia/Taipei',
    'India Standard Time': 'Asia/Kolkata', 'AUS Eastern Standard Time': 'Australia/Sydney', 'GMT Standard Time': 'Europe/London',
    'W. Europe Standard Time': 'Europe/Berlin', 'Romance Standard Time': 'Europe/Paris', 'Central Europe Standard Time': 'Europe/Budapest',
    'Eastern Standard Time': 'America/New_York', 'Central Standard Time': 'America/Chicago', 'Mountain Standard Time': 'America/Denver',
    'Pacific Standard Time': 'America/Los_Angeles', 'UTC': 'UTC', 'Coordinated Universal Time': 'UTC'
  };

  const pad = n => String(n).padStart(2, '0');
  const ymdOf = d => d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate());
  const dateOf = s => { const [y, m, d] = s.split('-').map(Number); return new Date(y, m - 1, d); };
  const addD = (d, n) => new Date(d.getFullYear(), d.getMonth(), d.getDate() + n);
  const dayDiff = (a, b) => Math.round((dateOf(b) - dateOf(a)) / 864e5);
  const hmOf = d => pad(d.getHours()) + ':' + pad(d.getMinutes());
  const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  function hash(s) { let h = 5381; for (let i = 0; i < s.length; i++) h = ((h << 5) + h + s.charCodeAt(i)) >>> 0; return h.toString(36); }

  /* ---------- Đọc file ---------- */
  function unfold(text) { return String(text).replace(/^﻿/, '').replace(/\r\n?/g, '\n').replace(/\n[ \t]/g, ''); }
  function parseLine(line) {
    let q = false, i = 0;
    for (; i < line.length; i++) { const c = line[i]; if (c === '"') q = !q; else if (c === ':' && !q) break; }
    const parts = line.slice(0, i).split(';');
    const name = parts.shift().toUpperCase();
    const params = {};
    parts.forEach(p => { const k = p.indexOf('='); if (k > 0) params[p.slice(0, k).toUpperCase()] = p.slice(k + 1).replace(/^"|"$/g, ''); });
    return { name, params, value: line.slice(i + 1) };
  }
  const unescText = s => String(s || '').replace(/\\n/gi, '\n').replace(/\\([,;\\])/g, '$1').trim();

  function parse(text) {
    const out = { name: '', events: [] };
    const stack = [];
    let ev = null;
    unfold(text).split('\n').forEach(raw => {
      if (!raw.trim()) return;
      const p = parseLine(raw);
      if (p.name === 'BEGIN') { stack.push(p.value.toUpperCase()); if (p.value.toUpperCase() === 'VEVENT' && stack.length === 2) ev = { props: {} }; return; }
      if (p.name === 'END') { const t = stack.pop(); if (t === 'VEVENT' && ev) { out.events.push(ev); ev = null; } return; }
      if (stack.length === 1 && p.name === 'X-WR-CALNAME') out.name = unescText(p.value);
      if (ev && stack[stack.length - 1] === 'VEVENT') (ev.props[p.name] = ev.props[p.name] || []).push(p);
    });
    return out;
  }

  /* ---------- Múi giờ ---------- */
  const tzOk = {};
  function validTz(tz) {
    if (tz in tzOk) return tzOk[tz];
    try { new Intl.DateTimeFormat('en-US', { timeZone: tz }); tzOk[tz] = true; } catch (e) { tzOk[tz] = false; }
    return tzOk[tz];
  }
  function normTz(tz) {
    if (!tz) return null;
    tz = tz.trim();
    if (WIN_TZ[tz]) return WIN_TZ[tz];
    if (validTz(tz)) return tz;
    const seg = tz.split('/');   // kiểu /mozilla.org/20050126_1/Europe/Berlin
    for (let i = 1; i < seg.length; i++) { const c = seg.slice(i).join('/'); if (c && validTz(c)) return c; }
    return null;
  }
  function tzOffset(t, tz) {
    const f = new Intl.DateTimeFormat('en-US', { timeZone: tz, hourCycle: 'h23', year: 'numeric', month: '2-digit', day: '2-digit', hour: '2-digit', minute: '2-digit', second: '2-digit' });
    const p = {};
    f.formatToParts(new Date(t)).forEach(x => { p[x.type] = x.value; });
    return Date.UTC(+p.year, p.month - 1, +p.day, +p.hour % 24, +p.minute, +p.second) - Math.floor(t / 1000) * 1000;
  }
  function fromZone(Y, M, D, h, mi, tz) {
    const guess = Date.UTC(Y, M - 1, D, h, mi);
    const o1 = tzOffset(guess, tz);
    let t = guess - o1;
    const o2 = tzOffset(t, tz);
    if (o2 !== o1) t = guess - o2;
    return new Date(t);
  }

  // Trả về { allDay, ds (ngày theo file), wall (ngày giờ ghi trong file), at (Date giờ máy) }
  function parseDT(p) {
    if (!p) return null;
    const v = String(p.value).trim();
    if ((p.params.VALUE || '').toUpperCase() === 'DATE' || /^\d{8}$/.test(v)) {
      if (!/^\d{8}/.test(v)) return null;
      const ds = v.slice(0, 4) + '-' + v.slice(4, 6) + '-' + v.slice(6, 8);
      return { allDay: true, ds, wall: ds, at: dateOf(ds) };
    }
    const m = v.match(/^(\d{4})(\d{2})(\d{2})T(\d{2})(\d{2})(\d{2})?(Z)?$/i);
    if (!m) return null;
    const Y = +m[1], M = +m[2], D = +m[3], h = +m[4], mi = +m[5];
    let at;
    if (m[7]) at = new Date(Date.UTC(Y, M - 1, D, h, mi));
    else { const tz = normTz(p.params.TZID); at = tz ? fromZone(Y, M, D, h, mi, tz) : new Date(Y, M - 1, D, h, mi); }
    return { allDay: false, ds: ymdOf(at), wall: m[1] + '-' + m[2] + '-' + m[3], at };
  }
  function parseDur(v) {
    const m = String(v || '').match(/^([+-])?P(?:(\d+)W)?(?:(\d+)D)?(?:T(?:(\d+)H)?(?:(\d+)M)?(?:(\d+)S)?)?$/i);
    if (!m) return null;
    const ms = (((+m[2] || 0) * 7 + (+m[3] || 0)) * 24 * 60 + (+m[4] || 0) * 60 + (+m[5] || 0)) * 6e4 + (+m[6] || 0) * 1e3;
    return m[1] === '-' ? -ms : ms;
  }
  // Mọi giá trị EXDATE / RDATE (có thể nhiều dòng, mỗi dòng nhiều ngày cách dấu phẩy) → danh sách ngày giờ máy
  function multiDates(list) {
    const out = [];
    (list || []).forEach(p => p.value.split(',').forEach(v => { const d = parseDT({ params: p.params, value: v }); if (d) out.push(d.ds); }));
    return out;
  }

  /* ---------- Luật lặp ---------- */
  function parseRule(v) {
    const r = {};
    String(v || '').split(';').forEach(kv => { const [k, x] = kv.split('='); if (k && x != null) r[k.toUpperCase()] = x; });
    return {
      freq: (r.FREQ || '').toUpperCase(), interval: Math.max(1, +r.INTERVAL || 1), count: r.COUNT ? +r.COUNT : null,
      until: r.UNTIL || null,
      byday: r.BYDAY ? r.BYDAY.split(',').map(s => { const m = s.trim().toUpperCase().match(/^([+-]?\d+)?(SU|MO|TU|WE|TH|FR|SA)$/); return m ? { n: m[1] ? +m[1] : 0, d: DAYS[m[2]] } : null; }).filter(Boolean) : [],
      bymonthday: r.BYMONTHDAY ? r.BYMONTHDAY.split(',').map(Number).filter(n => n) : [],
      bymonth: r.BYMONTH ? r.BYMONTH.split(',').map(Number).filter(n => n >= 1 && n <= 12) : [],
      other: !!(r.BYSETPOS || r.BYYEARDAY || r.BYWEEKNO || r.BYHOUR)
    };
  }
  function nthWeekday(y, m, wd, n) {   // n > 0: thứ n trong tháng, n < 0: tính từ cuối tháng
    if (n > 0) { const first = new Date(y, m, 1); const d = 1 + ((wd - first.getDay() + 7) % 7) + (n - 1) * 7; return d <= new Date(y, m + 1, 0).getDate() ? new Date(y, m, d) : null; }
    const last = new Date(y, m + 1, 0); const d = last.getDate() - ((last.getDay() - wd + 7) % 7) + (n + 1) * 7; return d >= 1 ? new Date(y, m, d) : null;
  }
  function monthDays(y, m, rule, start) {
    const len = new Date(y, m + 1, 0).getDate();
    let out = [];
    if (rule.byday.length) {
      rule.byday.forEach(b => {
        if (b.n) { const d = nthWeekday(y, m, b.d, b.n); if (d) out.push(d); }
        else for (let i = 1; i <= len; i++) { const d = new Date(y, m, i); if (d.getDay() === b.d) out.push(d); }
      });
      if (rule.bymonthday.length) out = out.filter(d => rule.bymonthday.some(n => (n > 0 ? n : len + n + 1) === d.getDate()));
    } else if (rule.bymonthday.length) {
      rule.bymonthday.forEach(n => { const k = n > 0 ? n : len + n + 1; if (k >= 1 && k <= len) out.push(new Date(y, m, k)); });
    } else if (start.getDate() <= len) out.push(new Date(y, m, start.getDate()));
    return out;
  }
  // Bung luật lặp thành danh sách ngày (theo ngày máy). dayShift: lệch ngày giữa giờ trong file và giờ máy.
  function expandRule(rule, startDs, untilDs, dayShift) {
    const start = dateOf(startDs);
    const horizon = ymdOf(addD(new Date(), HORIZON_DAYS));
    const stop = untilDs && untilDs < horizon ? untilDs : (rule.count ? '9999-12-31' : horizon);
    const res = [];
    const push = d => {
      const ds = ymdOf(addD(d, 0));
      if (ds < startDs || ds > stop) return;
      res.push(ds);
    };
    const shiftDays = rule.byday.map(b => ({ n: b.n, d: (b.d + dayShift + 7) % 7 }));
    const r2 = Object.assign({}, rule, { byday: shiftDays });
    let guard = 0;
    if (rule.freq === 'DAILY') {
      for (let d = start; ymdOf(d) <= stop && res.length < MAX_OCC && guard++ < 5000; d = addD(d, rule.interval)) {
        if (r2.bymonth.length && !r2.bymonth.includes(d.getMonth() + 1)) continue;
        if (r2.byday.length && !r2.byday.some(b => b.d === d.getDay())) continue;
        push(d);
      }
    } else if (rule.freq === 'WEEKLY') {
      const days = r2.byday.length ? r2.byday.map(b => b.d) : [start.getDay()];
      const mon0 = addD(start, -((start.getDay() + 6) % 7));
      for (let w = 0; res.length < MAX_OCC && guard++ < 3000; w += rule.interval) {
        const mon = addD(mon0, w * 7);
        if (ymdOf(mon) > stop) break;
        [1, 2, 3, 4, 5, 6, 0].filter(d => days.includes(d)).forEach(d => push(addD(mon, (d + 6) % 7)));
      }
    } else if (rule.freq === 'MONTHLY') {
      for (let k = 0; res.length < MAX_OCC && guard++ < 1200; k += rule.interval) {
        const first = new Date(start.getFullYear(), start.getMonth() + k, 1);
        if (ymdOf(first) > stop) break;
        if (r2.bymonth.length && !r2.bymonth.includes(first.getMonth() + 1)) continue;
        monthDays(first.getFullYear(), first.getMonth(), r2, start).sort((a, b) => a - b).forEach(push);
      }
    } else if (rule.freq === 'YEARLY') {
      for (let k = 0; res.length < MAX_OCC && guard++ < 200; k += rule.interval) {
        const y = start.getFullYear() + k;
        if (y + '-01-01' > stop) break;
        const months = r2.bymonth.length ? r2.bymonth : [start.getMonth() + 1];
        months.forEach(mo => {
          if (!r2.byday.length && !r2.bymonthday.length) { const d = new Date(y, mo - 1, start.getDate()); if (d.getMonth() === mo - 1) push(d); }
          else monthDays(y, mo - 1, r2, start).forEach(push);
        });
      }
    }
    let list = [...new Set(res)].sort();
    if (rule.count) list = list.slice(0, rule.count);
    return list;
  }

  /* ---------- Chuyển sự kiện trong file thành mục trong app ---------- */
  function convert(cal) {
    const masters = [], overrides = [];
    let skipped = 0;
    cal.events.forEach(ev => {
      const P = k => (ev.props[k] || [])[0];
      const st = parseDT(P('DTSTART'));
      if (!st) { skipped++; return; }
      const e = {
        uid: unescText(P('UID') && P('UID').value) || ('noid-' + hash(JSON.stringify(Object.keys(ev.props)) + (P('SUMMARY') || {}).value + st.ds)),
        ten: unescText(P('SUMMARY') && P('SUMMARY').value).replace(/\s+/g, ' ').slice(0, 80) || 'Sự kiện không tên',
        moTa: unescText(P('DESCRIPTION') && P('DESCRIPTION').value),
        diaDiem: unescText(P('LOCATION') && P('LOCATION').value),
        huy: /CANCELLED/i.test((P('STATUS') || {}).value || ''),
        transp: /TRANSPARENT/i.test((P('TRANSP') || {}).value || ''),
        st,
        rule: P('RRULE') ? parseRule(P('RRULE').value) : null,
        rdates: multiDates(ev.props.RDATE),
        exdates: multiDates(ev.props.EXDATE),
        recId: P('RECURRENCE-ID') ? parseDT(P('RECURRENCE-ID')) : null
      };
      const en = parseDT(P('DTEND'));
      const du = P('DURATION') ? parseDur(P('DURATION').value) : null;
      if (st.allDay) {
        const endDs = en && en.allDay ? en.ds : (du ? ymdOf(new Date(st.at.getTime() + du)) : null);
        e.span = Math.max(1, endDs ? dayDiff(st.ds, endDs) : 1);
      } else {
        const end = en && !en.allDay ? en.at : new Date(st.at.getTime() + (du != null ? du : 36e5));
        e.end = end;
      }
      (e.recId ? overrides : masters).push(e);
    });
    return { masters, overrides, skipped };
  }

  function timesOf(e) {
    const tu = hmOf(e.st.at);
    let den;
    const mins = (e.end - e.st.at) / 6e4;
    if (mins <= 0) den = null;
    else if (ymdOf(e.end) !== e.st.ds) den = '24:00';
    else den = hmOf(e.end);
    if (!den || den <= tu) { const t = e.st.at.getHours() * 60 + e.st.at.getMinutes() + 30; den = t >= 1440 ? '24:00' : pad(Math.floor(t / 60)) + ':' + pad(t % 60); }
    return { tu, den };
  }

  // Deadline: mốc hạn chót ngắn (thường 23:55) chứ không phải khung giờ bận.
  // Nhận ra khi sự kiện ngắn và đánh dấu "không chiếm thời gian" (TRANSP) hoặc tên có [DL] / deadline / hạn nộp.
  const DL_NAME = /^\s*\[(DL|deadline)\]|\bdeadline\b|hạn nộp|due\b/i;
  function isDeadline(e) {
    if (e.st.allDay || e.rule) return false;
    const mins = (e.end - e.st.at) / 6e4;
    return (e.transp && mins <= 60) || (DL_NAME.test(e.ten) && mins <= 120);
  }
  function cleanDeadlineName(t) {
    const c = t.replace(/^\s*\[(DL|deadline)\]\s*/i, '').replace(/\s*[:\-–]\s*(deadline|hạn nộp|hạn)\b.*$/i, '').trim();
    return c || t;
  }

  // Dựng danh sách mục sẽ thêm: { key, base (dữ liệu series), exdates, note }
  function build(conv, opt) {
    const today = ymdOf(new Date());
    const items = [];
    const stats = { lap: 0, motLan: 0, caNgay: 0, deadline: 0, cu: 0, huy: 0, boQua: conv.skipped };
    const byUid = {};
    conv.masters.forEach(e => { byUid[e.uid] = e; });

    function add(e, key) {
      if (e.huy) { stats.huy++; return; }
      if (e.st.allDay && !opt.allDay) { stats.boQua++; return; }
      if (opt.deadline && isDeadline(e)) {   // deadline → việc cần làm có hạn chót, không chiếm khung giờ
        const at = e.end.getHours() === 0 && e.end.getMinutes() === 0 ? new Date(e.end.getTime() - 6e4) : e.end;
        const ds = ymdOf(at);
        if (e.exdates.includes(ds)) { stats.boQua++; return; }
        if (opt.future && ds < ymdOf(new Date())) { stats.cu++; return; }
        const note = [e.diaDiem ? '📍 ' + e.diaDiem : '', e.moTa].filter(Boolean).join('\n').slice(0, 2000);
        items.push({ key, base: { kind: 'task', ten: cleanDeadlineName(e.ten), tu: null, den: null, tuyChon: false, quanTrong: false, mau: null,
          date: ds, repeat: { type: 'none' }, until: null }, exdates: [], note, han: ds, hanGio: hmOf(at), kindLabel: 'deadline' });
        stats.deadline++;
        return;
      }
      const kind = e.st.allDay ? 'task' : 'event';
      const t = kind === 'event' ? timesOf(e) : { tu: null, den: null };
      const ex = new Set(e.exdates);
      const base = { kind, ten: e.ten, tu: t.tu, den: t.den, tuyChon: false, quanTrong: false, mau: null };
      const note = [e.diaDiem ? '📍 ' + e.diaDiem : '', e.moTa].filter(Boolean).join('\n').slice(0, 2000);
      let rep = null, dates = null;
      const r = e.rule;
      const shift = e.st.allDay ? 0 : dayDiff(e.st.wall, e.st.ds);
      if (r && ['DAILY', 'WEEKLY', 'MONTHLY', 'YEARLY'].includes(r.freq)) {
        let untilDs = null;
        if (r.until) { const u = parseDT({ params: {}, value: r.until }); untilDs = u ? u.ds : null; }
        const simpleDays = r.byday.every(b => !b.n) && !r.bymonthday.length && !r.bymonth.length && !r.other;
        if (r.freq === 'DAILY' && r.interval === 1 && simpleDays && !r.byday.length && !e.rdates.length) rep = { type: 'daily' };
        else if (r.freq === 'WEEKLY' && r.interval <= 2 && simpleDays && !e.rdates.length) {
          const days = (r.byday.length ? r.byday.map(b => (b.d + shift + 7) % 7) : [dateOf(e.st.ds).getDay()]);
          rep = { type: r.interval === 2 ? 'biweekly' : 'weekly', days: [...new Set(days)].sort() };
        }
        if (rep && r.count) {   // COUNT: tính ra ngày kết thúc
          const all = expandRule(r, e.st.ds, untilDs, shift);
          untilDs = all.length ? all[all.length - 1] : e.st.ds;
        }
        if (rep) {
          if (untilDs && untilDs < e.st.ds) { stats.boQua++; return; }
          if (opt.future && untilDs && untilDs < today) { stats.cu++; return; }
          items.push({ key, base: Object.assign(base, { date: e.st.ds, repeat: rep, until: untilDs }), exdates: [...ex], note, kindLabel: 'lap' });
          stats.lap++;
          return;
        }
        dates = expandRule(r, e.st.ds, untilDs, shift);
      } else {
        dates = [e.st.ds];
      }
      dates = dates.concat(e.rdates);
      if (e.st.allDay && e.span > 1) {   // sự kiện cả ngày kéo dài nhiều ngày: mỗi ngày một mục
        const more = [];
        dates.forEach(ds => { for (let i = 0; i < Math.min(e.span, 62); i++) more.push(ymdOf(addD(dateOf(ds), i))); });
        dates = more;
      }
      dates = [...new Set(dates)].filter(ds => !ex.has(ds)).sort();
      if (opt.future) { const n = dates.length; dates = dates.filter(ds => ds >= today); if (!dates.length && n) { stats.cu++; return; } }
      if (!dates.length) { stats.boQua++; return; }
      const one = dates.length === 1;
      items.push({ key, base: Object.assign(base, { date: dates[0], repeat: one ? { type: 'none' } : { type: 'dates', dates }, until: null }), exdates: [], note,
        kindLabel: e.st.allDay ? 'caNgay' : (one ? 'motLan' : 'lap') });
      if (e.st.allDay) stats.caNgay++; else if (one) stats.motLan++; else stats.lap++;
    }

    conv.masters.forEach(e => add(e, e.uid));
    conv.overrides.forEach(o => {
      const m = byUid[o.uid];
      if (m) {   // buổi bị sửa riêng: bỏ buổi gốc, thêm buổi mới
        m.exdates.push(o.recId.ds);
        const it = items.find(x => x.key === o.uid);
        if (it) {
          if (it.base.repeat.type === 'dates') { it.base.repeat.dates = it.base.repeat.dates.filter(d => d !== o.recId.ds); if (!it.base.repeat.dates.length) items.splice(items.indexOf(it), 1); else it.base.date = it.base.repeat.dates[0]; }
          else if (it.base.repeat.type !== 'none') it.exdates.push(o.recId.ds);
        }
      }
      add(o, o.uid + '#' + o.recId.ds);
    });
    return { items, stats };
  }

  /* ---------- Ghi vào app ---------- */
  function commit(items, lichId) {
    const S = B.state;
    let them = 0, capNhat = 0;
    items.forEach(it => {
      const id = 'ics-' + hash(it.key);
      let sr = S.data.series.find(s => s.id === id || s.icsUid === it.key);
      if (sr) capNhat++; else { sr = { id }; S.data.series.push(sr); them++; }
      Object.assign(sr, it.base, { lich: lichId, icsUid: it.key });
      it.exdates.forEach(ds => { const k = sr.id + '@' + ds; S.log[k] = Object.assign({}, S.log[k], { xoa: true }); });
      if (it.han) {   // hạn chót gắn vào buổi đó; bỏ các lần dời giờ cũ nếu trước đây đã nhập thành khung giờ
        const k = sr.id + '@' + it.base.date;
        const L = Object.assign({}, S.log[k], { han: it.han, hanGio: it.hanGio });
        delete L.doiGio; delete L.dai;
        S.log[k] = L;
      }
      if (it.note) {
        const first = it.base.repeat.type === 'dates' ? it.base.repeat.dates[0] : it.base.date;
        const k = sr.id + '@' + first;
        if (!(S.log[k] && S.log[k].ghiChu)) S.log[k] = Object.assign({}, S.log[k], { ghiChu: it.note });
      }
    });
    B.saveData(); B.saveLog(); B.refreshCal();
    return { them, capNhat };
  }

  /* ---------- Giao diện ---------- */
  let ctx = null;
  function pick() {
    const inp = $('icsFile');
    if (!inp) return;
    inp.value = '';
    inp.click();
  }
  function onFile(file) {
    if (!file) return;
    if (file.size > 8 * 1024 * 1024) { B.ui.toast('File lớn quá (trên 8MB). Thử xuất từng lịch riêng nha.'); return; }
    const r = new FileReader();
    r.onload = () => preview(String(r.result || ''), file.name);
    r.onerror = () => B.ui.toast('Không đọc được file này.');
    r.readAsText(file);
  }
  function preview(text, fileName) {
    if (!/BEGIN:VCALENDAR/i.test(text)) { B.ui.toast('File này không phải file lịch .ics.'); return; }
    let cal;
    try { cal = parse(text); } catch (e) { B.ui.toast('File lịch bị lỗi, Friday không đọc được.'); return; }
    if (!cal.events.length) { B.ui.toast('File lịch này không có sự kiện nào.'); return; }
    const guess = (cal.name || String(fileName || '').replace(/\.ics$/i, '').replace(/[_-]+/g, ' ')).trim().slice(0, 40) || 'Lịch nhập';
    ctx = { cal, conv: convert(cal), opt: { future: true, allDay: true, deadline: true }, lich: 'new', ten: guess };
    draw();
  }
  function readUi() {
    if (!ctx) return;
    if ($('impFuture')) ctx.opt.future = $('impFuture').checked;
    if ($('impAllDay')) ctx.opt.allDay = $('impAllDay').checked;
    if ($('impDl')) ctx.opt.deadline = $('impDl').checked;
    if ($('impTen')) ctx.ten = $('impTen').value;
    const p = document.querySelector('input[name="impLich"]:checked');
    if (p) ctx.lich = p.value;
  }
  function draw() {
    const S = B.state;
    const res = build(ctx.conv, ctx.opt);
    ctx.res = res;
    const st = res.stats;
    const n = res.items.length;
    const exist = res.items.filter(it => S.data.series.some(s => s.id === 'ics-' + hash(it.key) || s.icsUid === it.key)).length;
    const line = (v, t) => v ? '<li><b>' + v + '</b> ' + t + '</li>' : '';
    const newCol = B.theme.PALETTE[S.data.calendars.length % B.theme.PALETTE.length];
    let h = B.ui.head('Nhập file lịch') +
      '<p class="fine">File có ' + ctx.cal.events.length + ' sự kiện' + (ctx.cal.name ? ', lịch "' + esc(ctx.cal.name) + '"' : '') + '.</p>' +
      '<ul class="implist">' + line(st.lap, 'lịch lặp lại') + line(st.motLan, 'sự kiện một lần') + line(st.caNgay, 'sự kiện cả ngày (thành việc cần làm)') + line(st.deadline, 'deadline (thành việc cần làm có hạn chót)') + '</ul>' +
      ((st.cu || st.huy || st.boQua) ? '<p class="fine">Bỏ qua: ' + [st.cu ? st.cu + ' đã qua' : '', st.huy ? st.huy + ' đã hủy' : '', st.boQua ? st.boQua + ' không đọc được hoặc đã tắt' : ''].filter(Boolean).join(', ') + '.</p>' : '') +
      (exist ? '<p class="fine">' + exist + ' mục đã nhập từ trước, sẽ được cập nhật chứ không bị trùng. Tick và ghi chú cũ vẫn giữ.</p>' : '') +
      '<div><span class="lab" id="impLab">Đưa vào lịch</span><div class="picks" role="radiogroup" aria-labelledby="impLab">' +
      '<label class="pick" style="--c:' + newCol + '"><input type="radio" name="impLich" value="new"' + (ctx.lich === 'new' ? ' checked' : '') + '><span>+ Lịch mới</span></label>' +
      S.data.calendars.map(c => '<label class="pick" style="--c:' + c.mau + '"><input type="radio" name="impLich" value="' + esc(c.id) + '"' + (ctx.lich === c.id ? ' checked' : '') + '><span>' + esc(c.ten) + '</span></label>').join('') +
      '</div></div>' +
      (ctx.lich === 'new' ? '<label>Tên lịch mới<input type="text" id="impTen" maxlength="40" value="' + esc(ctx.ten) + '"></label>' : '') +
      '<label class="bigtoggle"><input type="checkbox" id="impFuture"' + (ctx.opt.future ? ' checked' : '') + '> Chỉ nhập từ hôm nay trở đi</label>' +
      '<label class="bigtoggle"><input type="checkbox" id="impAllDay"' + (ctx.opt.allDay ? ' checked' : '') + '> Nhập cả sự kiện cả ngày</label>' +
      (ctx.conv.masters.concat(ctx.conv.overrides).some(isDeadline) ? '<label class="bigtoggle"><input type="checkbox" id="impDl"' + (ctx.opt.deadline ? ' checked' : '') + '> Deadline thành việc cần làm có hạn chót, không chiếm khung giờ</label>' : '') +
      '<p class="fine">Nên để vào lịch mới: muốn gỡ cả đợt nhập thì vào ⋯ → Các lịch, xóa lịch đó là xong.</p>' +
      '<p class="err" id="fErr" role="alert"></p><div class="actions"><button class="primary" data-act="imp-save"' + (n ? '' : ' disabled') + '>' + (n ? 'Nhập ' + n + ' mục' : 'Không có gì để nhập') + '</button></div>';
    B.ui.openSheet(h);
  }
  function save() {
    readUi();
    const S = B.state;
    const items = ctx.res.items;
    if (!items.length) return;
    let lichId = ctx.lich;
    const snap = JSON.stringify({ data: S.data, log: S.log });
    if (lichId === 'new') {
      const ten = (ctx.ten || '').trim();
      if (!ten) { if ($('impTen')) $('impTen').focus(); return B.ui.err('Đặt tên cho lịch mới.'); }
      const same = S.data.calendars.find(c => c.ten.toLowerCase() === ten.toLowerCase());
      if (same) lichId = same.id;
      else {
        lichId = 'l-' + B.u.uid();
        S.data.calendars.push({ id: lichId, ten, mau: B.theme.PALETTE[S.data.calendars.length % B.theme.PALETTE.length], fill: 'color', mau2: null, imageId: null });
      }
    } else if (!B.CAL[lichId]) return B.ui.err('Chọn lịch để đưa vào.');
    B.refreshCal();
    const r = commit(items, lichId);
    const firstDate = items.map(it => it.base.repeat.type === 'dates' ? it.base.repeat.dates.find(d => d >= ymdOf(new Date())) || it.base.date : it.base.date).sort()[0];
    ctx = null;
    B.ui.closeSheet();
    B.ui.render();
    if (firstDate && B.app && B.app.goTo) B.app.goTo(firstDate);
    const msg = r.them ? 'Đã nhập ' + r.them + ' mục' + (r.capNhat ? ', cập nhật ' + r.capNhat : '') + ' vào ' + B.CAL[lichId].ten
      : 'Đã cập nhật ' + r.capNhat + ' mục trong ' + B.CAL[lichId].ten;
    B.ui.toast(msg, {
      label: 'Hoàn tác', fn: () => { const o = JSON.parse(snap); S.data = o.data; S.log = o.log; B.saveData(); B.saveLog(); B.refreshCal(); B.ui.render(); }
    });
    return firstDate;
  }
  function act(a) {
    if (!ctx) return;
    if (a === 'imp-save') return save();
    if (a === 'imp-redraw') { readUi(); draw(); }
  }
  function bind() {
    const inp = $('icsFile');
    if (inp) inp.addEventListener('change', e => onFile(e.target.files[0]));
    const body = $('dlgBody');
    if (body) body.addEventListener('change', e => {
      if (!ctx) return;
      if (e.target.name === 'impLich' || e.target.id === 'impFuture' || e.target.id === 'impAllDay' || e.target.id === 'impDl') { readUi(); draw(); }
    });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', bind); else bind();

  B.imp = { pick, act, preview, parse, convert, build, expandRule, parseDT };
})();
