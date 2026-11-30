// SANCO: data menu, ilustrasi cadangan, tab, dan form (dipakai semua halaman)
(function () {
  const SPRITE = `<svg width="0" height="0" style="position:absolute" aria-hidden="true"><defs>
  <symbol id="cup" viewBox="0 0 120 120"><ellipse cx="58" cy="108" rx="36" ry="5" fill="rgba(0,0,0,.25)"/><path d="M86 62h6a10 10 0 0 1 0 22h-9" fill="none" stroke="#fff" stroke-width="6"/><path d="M28 52h60v26a24 24 0 0 1-24 24h-12a24 24 0 0 1-24-24z" fill="#fff"/><path d="M28 52h60v12H28z" fill="var(--c,#6b3e26)"/><path d="M46 18c-7 8 7 12 0 22M64 14c-7 8 7 12 0 22" fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round" opacity=".85"/></symbol>
  <symbol id="mug" viewBox="0 0 120 120"><ellipse cx="56" cy="108" rx="36" ry="5" fill="rgba(0,0,0,.25)"/><path d="M84 52h8a12 12 0 0 1 0 26h-8" fill="none" stroke="#ffc233" stroke-width="7"/><path d="M24 40h62v46a16 16 0 0 1-16 16H40a16 16 0 0 1-16-16z" fill="#ffc233"/><path d="M24 40h62v12H24z" fill="var(--c,#4a2a17)"/><path d="M46 14c-7 8 7 12 0 22M64 10c-7 8 7 12 0 22" fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round" opacity=".85"/></symbol>
  <symbol id="glass" viewBox="0 0 120 120"><ellipse cx="60" cy="110" rx="30" ry="4" fill="rgba(0,0,0,.25)"/><path d="M68 40l14-30" stroke="#e63946" stroke-width="6" stroke-linecap="round"/><path d="M40 54h40l-3 46a5 5 0 0 1-5 4H48a5 5 0 0 1-5-4z" fill="var(--c,#6b3e26)"/><rect x="46" y="48" width="15" height="15" rx="3" fill="#fff" opacity=".85" transform="rotate(-12 53 55)"/><rect x="62" y="56" width="14" height="14" rx="3" fill="#fff" opacity=".7" transform="rotate(10 69 63)"/><path d="M36 34h48l-5 66a7 7 0 0 1-7 6H48a7 7 0 0 1-7-6z" fill="rgba(255,255,255,.18)" stroke="#fff" stroke-width="4" stroke-linejoin="round"/></symbol>
  <symbol id="float" viewBox="0 0 120 120"><ellipse cx="60" cy="110" rx="30" ry="4" fill="rgba(0,0,0,.25)"/><path d="M40 56h40l-3 44a5 5 0 0 1-5 4H48a5 5 0 0 1-5-4z" fill="var(--c,#4a2a17)"/><circle cx="60" cy="42" r="20" fill="#fff6e0"/><path d="M36 34h48l-5 66a7 7 0 0 1-7 6H48a7 7 0 0 1-7-6z" fill="rgba(255,255,255,.15)" stroke="#fff" stroke-width="4" stroke-linejoin="round"/></symbol>
  <symbol id="donut" viewBox="0 0 120 120"><ellipse cx="60" cy="104" rx="38" ry="5" fill="rgba(0,0,0,.25)"/><circle cx="60" cy="62" r="40" fill="#e8a65d"/><path fill-rule="evenodd" d="M60 26a36 36 0 1 0 .1 0zM60 51a11 11 0 1 1-.1 0z" fill="var(--c,#ff7aa8)"/><g stroke-width="4" stroke-linecap="round"><path d="M38 44l5-3" stroke="#fff"/><path d="M80 40l5 3" stroke="#ffc233"/><path d="M90 66l-2 5" stroke="#fff"/><path d="M34 70l5 2" stroke="#ffc233"/><path d="M70 90l-4-4" stroke="#fff"/><path d="M50 88l3-4" stroke="#ffc233"/></g></symbol>
  <symbol id="sandwich" viewBox="0 0 120 120"><ellipse cx="60" cy="106" rx="42" ry="5" fill="rgba(0,0,0,.25)"/><path d="M20 80h80v8a10 10 0 0 1-10 10H30a10 10 0 0 1-10-10z" fill="#e0a85a"/><path d="M18 66h84l-8 14H26z" fill="#ffc233"/><path d="M20 62q10 8 20 0t20 0t20 0t20 0" fill="none" stroke="#3aa655" stroke-width="7" stroke-linecap="round"/><path d="M20 56a40 30 0 0 1 80 0z" fill="#f0c27b"/></symbol>
  <symbol id="cookie" viewBox="0 0 120 120"><ellipse cx="60" cy="106" rx="38" ry="5" fill="rgba(0,0,0,.25)"/><circle cx="60" cy="60" r="42" fill="#d49a5a"/><g fill="#4a2a17"><ellipse cx="44" cy="44" rx="7" ry="5"/><ellipse cx="74" cy="40" rx="6" ry="5"/><ellipse cx="80" cy="66" rx="7" ry="5"/><ellipse cx="52" cy="70" rx="6" ry="5"/><ellipse cx="62" cy="88" rx="6" ry="4"/><ellipse cx="36" cy="72" rx="5" ry="4"/></g></symbol>
  </defs></svg>`;
  document.body.insertAdjacentHTML('afterbegin', SPRITE);

  const $ = s => document.querySelector(s);
  const esc = t => String(t).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const slug = n => n.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
  const rupiah = n => 'Rp ' + n.toLocaleString('id-ID');

  // DATA MENU — ubah nama, deskripsi, dan harga di sini. k = kategori, f = tampil di halaman utama.
  // Foto asli: simpan di folder images/ dengan nama sesuai nama menu, contoh images/classic-americano.jpg
  const MENU = [
    {k:'kopi',n:'Classic Americano',d:'Double shot espresso dengan air panas. Hitam, jujur, bangunin banget.',p:22000,i:'cup',c:'#3b2314',f:1},
    {k:'kopi',n:'Big Joe Drip',d:'Kopi saring ukuran besar, refill kedua setengah harga.',p:20000,i:'mug',c:'#4a2a17'},
    {k:'kopi',n:'Vanilla Latte',d:'Espresso, susu steam, dan sirup vanila yang nggak terlalu manis.',p:28000,i:'cup',c:'#c8a27a'},
    {k:'kopi',n:'Mocha Route 66',d:'Espresso, cokelat dark, susu, dan krim tipis di atasnya.',p:30000,i:'cup',c:'#6b3a22'},
    {k:'dingin',n:'Cold Brew 16 Jam',d:'Diseduh dingin semalaman. Halus, tanpa pahit yang nyangkut.',p:28000,i:'glass',c:'#3b2314',f:1},
    {k:'dingin',n:'Iced Caramel Macchiato',d:'Susu dingin, espresso, dan saus karamel asin.',p:32000,i:'glass',c:'#c8893f'},
    {k:'dingin',n:'Sanco Float',d:'Cold brew dengan satu scoop es krim vanila.',p:34000,i:'float',c:'#5a3420'},
    {k:'dingin',n:'Iced Americano',d:'Espresso dan es batu. Segar, cocok buat siang panas.',p:24000,i:'glass',c:'#2a1a10'},
    {k:'snack',n:'Strawberry Donut',d:'Dibuat pagi hari, lembut, dengan glaze stroberi dan sprinkles.',p:15000,i:'donut',c:'#ff7aa8',f:1},
    {k:'snack',n:'Chicken Melt Sandwich',d:'Ayam panggang, keju leleh, roti panggang butter.',p:35000,i:'sandwich'},
    {k:'snack',n:'Choco Chip Cookie',d:'Besar, tebal, dan masih hangat saat disajikan.',p:18000,i:'cookie'},
    {k:'snack',n:'Choco Glazed Donut',d:'Donut klasik dengan lapisan cokelat tebal.',p:15000,i:'donut',c:'#7a4a2b'}
  ];
  const itemHTML = m => `<article class="item"><div class="pic"><svg viewBox="0 0 120 120" aria-hidden="true" style="--c:${m.c||'#fff'}"><use href="#${m.i}"/></svg><img src="images/${slug(m.n)}.jpg" alt="${esc(m.n)}" loading="lazy" onerror="this.remove()"></div><div class="info"><h3>${esc(m.n)}</h3><p>${esc(m.d)}</p><span class="price">${rupiah(m.p)}</span></div></article>`;

  // Halaman utama: menu andalan
  const featured = $('#featured');
  if (featured) featured.innerHTML = MENU.filter(m => m.f).map(itemHTML).join('');

  // Halaman menu: tab kategori
  const grid = $('#menu-grid');
  if (grid) {
    const tabs = document.querySelectorAll('.tab');
    const show = k => {
      grid.innerHTML = MENU.filter(m => m.k === k).map(itemHTML).join('');
      grid.setAttribute('aria-labelledby', 't-' + k);
      tabs.forEach(t => t.setAttribute('aria-selected', t.dataset.k === k));
    };
    tabs.forEach(t => t.addEventListener('click', () => show(t.dataset.k)));
    show('kopi');
  }

  // Halaman contact: form (contoh, belum terhubung ke server)
  const cf = $('#contact-form');
  if (cf) cf.addEventListener('submit', e => {
    e.preventDefault();
    $('#cf-status').textContent = 'Terima kasih, ' + cf.elements.nama.value + '! Pesanmu sudah kami terima.';
    cf.reset();
  });

  // Halaman review
  const rv = $('#reviews');
  if (rv) {
    const R = [
      {n:'Dita A.',s:5,m:'Classic Americano',t:'Americano-nya mantap, tempatnya enak buat nugas sampai malam.'},
      {n:'Bayu R.',s:5,m:'Cold Brew 16 Jam',t:'Cold brew-nya halus banget, nggak pahit. Wi-Fi juga kencang.'},
      {n:'Salsa M.',s:4,m:'Vanilla Latte',t:'Latte-nya creamy dan manisnya pas. Kadang antre di akhir pekan.'},
      {n:'Kevin T.',s:5,m:'Chicken Melt Sandwich',t:'Sandwich-nya bikin kenyang, kejunya lumer.'},
      {n:'Nisa P.',s:5,m:'Strawberry Donut',t:'Donat-nya masih hangat. Harganya masuk akal buat pelajar.'},
      {n:'Arga W.',s:4,m:'Mocha Route 66',t:'Mocha-nya enak, musiknya asyik. Colokan di tiap meja itu penyelamat.'}
    ];
    const stars = n => '★'.repeat(n) + '☆'.repeat(5 - n);
    const draw = () => {
      rv.innerHTML = R.map(r => `<article class="review"><div class="stars" aria-label="Rating ${r.s} dari 5">${stars(r.s)}</div><p>${esc(r.t)}</p><b>${esc(r.n)}</b><span>Memesan ${esc(r.m)}</span></article>`).join('');
      $('#avg').textContent = (R.reduce((a, r) => a + r.s, 0) / R.length).toFixed(1).replace('.', ',');
      $('#cnt').textContent = R.length + ' review';
    };
    $('#rv-menu').innerHTML = MENU.map(m => `<option>${esc(m.n)}</option>`).join('');
    draw();
    $('#review-form').addEventListener('submit', e => {
      e.preventDefault();
      const f = e.target.elements;
      R.unshift({n:f.nama.value, s:+f.rating.value, m:f.menu.value, t:f.teks.value});
      draw();
      e.target.reset();
    });
  }
})();
