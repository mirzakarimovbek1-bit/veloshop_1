(function () {
  'use strict';
  // DEMO autentifikatsiya: ma'lumotlar faqat shu brauzerning localStorage'ida. Haqiqiy akkauntlar uchun README'dagi backend yechimini ishlating.
  const KU = 'vs_users', KS = 'vs_user';
  const rd = (k, d) => { try { return JSON.parse(localStorage.getItem(k)) || d; } catch (e) { return d; } };
  const wr = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) { } };
  async function hash(s) {
    try { const b = await crypto.subtle.digest('SHA-256', new TextEncoder().encode('veloshop:' + s)); return Array.from(new Uint8Array(b)).map(x => x.toString(16).padStart(2, '0')).join(''); }
    catch (e) { return btoa(unescape(encodeURIComponent('veloshop:' + s))); }
  }
  function phone(s) { let d = String(s || '').replace(/\D/g, ''); if (d.length === 9) d = '998' + d; return /^998\d{9}$/.test(d) ? '+' + d : null; }
  window.Auth = {
    phone, user: () => rd(KS, null),
    logout() { try { localStorage.removeItem(KS); } catch (e) { } },
    async register(d) {
      if (d.first.trim().length < 2 || d.last.trim().length < 2) return 'err_fill';
      if (!phone(d.phone)) return 'err_phone';
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(d.email)) return 'err_email';
      if (d.pass.length < 6) return 'err_pass';
      if (d.pass !== d.pass2) return 'err_match';
      const u = rd(KU, {}), key = d.email.trim().toLowerCase();
      if (u[key]) return 'err_exists';
      u[key] = { first: d.first.trim(), last: d.last.trim(), phone: phone(d.phone), email: key, h: await hash(d.pass) };
      wr(KU, u); wr(KS, { first: u[key].first, last: u[key].last, phone: u[key].phone, email: key }); return null;
    },
    async login(email, pass) {
      const u = rd(KU, {})[String(email).trim().toLowerCase()];
      if (!u || u.h !== await hash(pass)) return 'err_cred';
      wr(KS, { first: u.first, last: u.last, phone: u.phone, email: u.email }); return null;
    }
  };
})();
