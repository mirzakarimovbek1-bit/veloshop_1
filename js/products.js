(function (root) {
  'use strict';
  const PHOTOS = {}; // ixtiyoriy: { 'mtb-1': 'assets/images/mtb-1.jpg' } — rasm yuklanmasa SVG ga qaytadi
  const D = {
    mtb: ['Trek Giant Scott Specialized Merida Cube Cannondale', 'Marlin Talon Aspect Rockhopper Reaction Chisel Stereo Fuel Spark Epic Fluid BigNine Scale Habit', 45e5, 45e6, [29, 27.5], [21, 24, 27, 30], ['Aluminum', 'Carbon']],
    road: ['Bianchi Pinarello Cervelo Canyon Colnago Ridley Factor', 'Domane Defy Tarmac Allez Roubaix Reacto Addict Synapse Supersix Emonda Contend Venge Aethos Propel', 7e6, 6e7, [28], [16, 18, 22, 24], ['Aluminum', 'Carbon']],
    bmx: ['Mongoose Haro Cult Sunday Kink Fit Subrosa', 'Duke Jumper Rogue Terrain Trick Wipe Quest Ranger Pivot Vortex Cobra Throttle Drift Phantom', 3e6, 12e6, [20], [1], ['Chromoly', 'Steel']],
    ebike: ['Haibike Riese Stromer Cube Giant Specialized Gazelle', 'PowerFly TurboVado Levo Kenevo Amp Bolt Rise Thrive Ignite Pulse Surge Volt Glide Horizon', 12e6, 7e7, [27.5, 28], [7, 9, 10, 11], ['Aluminum', 'Carbon']],
    city: ['Gazelle Batavus Electra Pashley Kalkhoff Cube Giant', 'Verve Soul Cityzen Metro Avenue Boulevard Urban Cruiser Classic Breeze Prime Elite Comfort Retro', 3e6, 15e6, [28], [1, 3, 7, 8], ['Aluminum', 'Steel']],
    kids: ['Woom Frog Puky Cube Trek Scott Merida', 'Precaliber Jett Roxter Scout Pixie Lily Mini Bambi Rocket Spark Buddy Cub Joy Dino', 12e5, 5e6, [12, 16, 20], [1, 6], ['Aluminum', 'Steel']],
    folding: ['Brompton Tern Dahon Montague Giant Bike_Friday Merida', 'Compact Pocket Swift Pico Dash Nano Flex Carry Zip Mini Hop Go Lite Fold', 4e6, 18e6, [20, 16], [1, 6, 8], ['Aluminum', 'Steel']],
    hybrid: ['Trek Giant Cube Specialized Scott Merida Cannondale', 'FX DualSport Crosstrail Escape Sirrus Roam Cross Trekker Fusion Rover Alpha Nova Link Tempo', 4e6, 16e6, [28], [21, 24, 27], ['Aluminum', 'Steel']],
    gravel: ['Canyon Salsa Open Ridley Cube Giant Specialized', 'Checkpoint Grizl Crux Diverge Revolt Grail Backroad Journey Stigmata Ridge Terra Cutthroat Rambler Wander', 8e6, 4e7, [28], [11, 22, 24], ['Aluminum', 'Carbon']],
    racing: ['Pinarello Cervelo Canyon Colnago Bianchi Specialized Trek', 'Madone SL7 Aeroad TimeMachine S5 Ultimate Dogma Rapide Speedmax Falcon Rocket Apex Phoenix Stealth', 25e6, 9e7, [28], [22, 24], ['Carbon']],
    fat: ['Surly Salsa Specialized Trek Cube Mongoose Giant', 'Beast Yeti Mammoth Bigfoot Husky Wolverine Grizzly Bison Moose Polar Glacier Blizzard Tundra Avalanche', 6e6, 22e6, [26], [7, 9, 10], ['Aluminum', 'Steel']],
    touring: ['Surly Kona Trek Giant Cube Thorn Fuji', 'Nomad Voyager Expedition Journey Odyssey Safari Horizon Traveller Atlas Pathfinder Compass Trek Drifter Explorer', 9e6, 35e6, [28], [18, 21, 27], ['Steel', 'Aluminum']]
  };
  const CATS = Object.keys(D);
  function rng(seed) { return function () { seed |= 0; seed = seed + 0x6D2B79F5 | 0; let t = Math.imul(seed ^ seed >>> 15, 1 | seed); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
  const products = [];
  CATS.forEach((cat, ci) => {
    const d = D[cat], br = d[0].split(' '), md = d[1].split(' ');
    md.forEach((m, i) => {
      const r = rng(ci * 100 + i + 7), brand = br[i % br.length].replace(/_/g, ' ');
      let price = Math.round((d[2] + (d[3] - d[2]) * Math.pow(r(), 1.4)) / 50000) * 50000, old = 0, disc = 0;
      if (r() < 0.35) { disc = [10, 15, 20, 25, 30][Math.floor(r() * 5)]; old = price; price = Math.round(old * (1 - disc / 100) / 10000) * 10000; }
      products.push({
        id: cat + '-' + (i + 1), cat, brand, model: m, name: brand + ' ' + m, price, old, disc,
        frame: d[6][Math.floor(r() * d[6].length)], wheel: d[4][Math.floor(r() * d[4].length)], speeds: d[5][Math.floor(r() * d[5].length)],
        stock: r() < 0.08 ? 0 : 3 + Math.floor(r() * 30), sold: Math.floor(r() * 500), isNew: r() < 0.2, hue: Math.floor(r() * 360), photo: PHOTOS[cat + '-' + (i + 1)] || null
      });
    });
  });
  function bikeImg(cat, hue) {
    const R = { mtb: 40, road: 42, bmx: 30, ebike: 40, city: 42, kids: 26, folding: 26, hybrid: 41, gravel: 42, racing: 42, fat: 42, touring: 42 }[cat] || 40;
    const tw = cat === 'fat' ? 10 : (cat === 'road' || cat === 'racing') ? 2.5 : 4.5, gy = 215, cy = gy - R, bx = 110, fx = 290;
    const c = 'hsl(' + hue + ',75%,48%)', k = '#222', drop = cat === 'road' || cat === 'racing';
    const bb = [(bx + fx) / 2 - 8, cy], st = [bx + (fx - bx) * 0.3, cy - R - (cat === 'folding' ? 40 : cat === 'kids' ? 20 : 24)];
    const hd = [fx - 18, cy - R - (cat === 'bmx' ? 30 : cat === 'folding' ? 44 : cat === 'kids' ? 22 : 26)], rh = [bx, cy], fh = [fx, cy];
    const ln = (a, b, w, col) => '<line x1="' + a[0] + '" y1="' + a[1] + '" x2="' + b[0] + '" y2="' + b[1] + '" stroke="' + (col || c) + '" stroke-width="' + (w || 5) + '" stroke-linecap="round"/>';
    let s = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 260"><defs><linearGradient id="g" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f3f4f6"/><stop offset="1" stop-color="#d1d5db"/></linearGradient></defs><rect width="400" height="260" fill="url(#g)"/><ellipse cx="200" cy="' + (gy + 4) + '" rx="150" ry="8" fill="#0002"/>';
    [rh, fh].forEach(h => { s += '<circle cx="' + h[0] + '" cy="' + h[1] + '" r="' + R + '" fill="none" stroke="' + k + '" stroke-width="' + tw + '"/><circle cx="' + h[0] + '" cy="' + h[1] + '" r="' + (R - tw - 3) + '" fill="none" stroke="#9ca3af" stroke-width="1"/><circle cx="' + h[0] + '" cy="' + h[1] + '" r="4" fill="' + k + '"/>'; });
    s += ln(rh, bb) + ln(rh, st) + ln(bb, st) + ln(st, hd) + ln(bb, hd, 6) + ln(hd, fh);
    s += ln([st[0] - 12, st[1] - 6], [st[0] + 8, st[1] - 6], 6, k) + ln(hd, [hd[0] - 4, hd[1] - 12], 4, k) + ln([hd[0] - 4, hd[1] - 12], [hd[0] + (drop ? 14 : 8), hd[1] - (drop ? 2 : 14)], 4, k);
    s += '<circle cx="' + bb[0] + '" cy="' + bb[1] + '" r="9" fill="none" stroke="' + k + '" stroke-width="3"/>';
    if (cat === 'ebike') s += '<rect x="' + (bb[0] - 4) + '" y="' + (bb[1] - 34) + '" width="30" height="11" rx="3" fill="#22c55e" transform="rotate(-38 ' + bb[0] + ' ' + bb[1] + ')"/>';
    if (cat === 'touring' || cat === 'city') s += ln([bx - 24, cy - R - 4], [bx + 12, cy - R - 4], 4, k);
    return 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(s + '</svg>');
  }
  const api = { products, cats: CATS, img: bikeImg };
  if (typeof module === 'object' && module.exports) module.exports = api; else root.VELO = api;
})(typeof window !== 'undefined' ? window : globalThis);
