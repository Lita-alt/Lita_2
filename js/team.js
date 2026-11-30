/* =====================================================
   SANCO — Data tim (edit bagian ini saja)
   ===================================================== */

/* 1) JENIS PERAN — tambah/ubah sesuka kamu.
      label : tulisan di badge
      color : warna badge (hex)
      darkText : true kalau warna badge terang (kuning) supaya tulisan tetap terbaca */
const ROLE_TYPES = {
  owner:   { label: "Owner",   color: "#e41d1d" },
  manager: { label: "Manager", color: "#1f4e9c" },
  barista: { label: "Barista", color: "#4a2a17" },
  chef:    { label: "Chef",    color: "#f2b632", darkText: true },
  kasir:   { label: "Kasir",   color: "#2f7d4f" },
  // contoh tambahan:
  // pastry: { label: "Pastry", color: "#8e44ad" },
};

/* 2) ANGGOTA TIM — 5 orang.
      type     : kunci dari ROLE_TYPES di atas (owner, barista, chef, dst.)
      title    : jabatan lengkap (bebas)
      bio      : cerita singkat
      fav      : menu/hal favorit (kosongkan "" kalau tidak mau ditampilkan)
      photo    : alamat foto. Taruh file di folder images/team/ dengan nama sesuai di bawah
               (kalau file belum ada, otomatis tampil inisial)
      featured : true = kartu dibuat lebih lebar (cocok untuk owner)
      wa / ig  : opsional, kosongkan "" kalau tidak ada */
const TEAM = [
  {
    name: "Maria Rosarie Dinara Vianetta",
    type: "owner",
    title: "Founder & Owner",
    bio: "Mulai SANCO dari hobi ngopi bareng teman kuliah. Percaya kopi enak itu tidak harus mahal dan tidak harus ribet.",
    fav: "Americano tanpa gula",
    photo: "images/Dinara.jpeg",
    featured: true,
  },
  {
    name: "Putri Neara Luki",
    type: "barista",
    title: "Head Barista",
    bio: "Yang bikin takaran espresso kita konsisten dari pagi sampai tengah malam.",
    fav: "Iced Latte",
    photo: "images/Nea.jpeg",
    ig: "",
  },
  {
    name: "Maria Galuh Lalita Wibawa",
    type: "chef",
    title: "Head Chef",
    bio: "Pegang dapur dan donut yang selalu habis sebelum jam makan siang.",
    fav: "Fresh Donut",
    photo: "images/Lita.jpeg",
    wa: "",
    ig: "",
  },
  {
    name: "Ruth Gledy Sitorus",
    type: "manager",
    title: "Event & Kolaborasi",
    bio: "Atur acara, live music, dan kolaborasi dengan komunitas sekitar.",
    fav: "Cold Brew",
    photo: "images/Ruth.jpeg",
    ig: "",
  },
  {
    name: "Shainlotta Valencia Cheda",
    type: "kasir",
    title: "Kasir & Customer Service",
    bio: "Orang pertama yang menyapa kamu dan hafal pesanan langganan.",
    fav: "Caramel Macchiato",
    photo: "images/Valen.jpeg",
    wa: "",
    ig: "",
  },
];

/* =====================================================
   Di bawah ini kode penampil — tidak perlu diubah
   ===================================================== */
(function () {
  const box = document.getElementById("team-grid");
  if (!box) return;

  const initials = (n) =>
    n.trim().split(/\s+/).slice(0, 2).map((w) => w[0].toUpperCase()).join("");

  const el = (tag, cls, text) => {
    const e = document.createElement(tag);
    if (cls) e.className = cls;
    if (text) e.textContent = text;
    return e;
  };

  TEAM.forEach((p) => {
    const role = ROLE_TYPES[p.type] || { label: p.type, color: "#c8372d" };
    const card = el("article", "member" + (p.featured ? " featured" : ""));

    const photo = el("div", "m-photo", initials(p.name));
    photo.setAttribute("aria-hidden", p.photo ? "false" : "true");
    if (p.photo) {
      const img = document.createElement("img");
      img.src = p.photo;
      img.alt = "Foto " + p.name;
      img.loading = "lazy";
      img.onerror = () => img.remove(); // kalau foto tidak ketemu, inisial yang tampil
      photo.appendChild(img);
    }

    const body = el("div", "m-body");
    const badge = el("span", "m-badge" + (role.darkText ? " dark-text" : ""), role.label);
    badge.style.setProperty("--b", role.color);
    body.append(badge, el("h3", "", p.name), el("p", "m-title", p.title), el("p", "m-bio", p.bio));

    if (p.fav) {
      const fav = el("p", "m-fav");
      fav.append(el("b", "", "Favorit: "), document.createTextNode(p.fav));
      body.appendChild(fav);
    }

    if (p.wa || p.ig) {
      const links = el("div", "m-links");
      [["WhatsApp", p.wa], ["Instagram", p.ig]].forEach(([t, u]) => {
        if (!u) return;
        const a = el("a", "", t);
        a.href = u;
        a.target = "_blank";
        a.rel = "noopener";
        a.setAttribute("aria-label", t + " " + p.name);
        links.appendChild(a);
      });
      body.appendChild(links);
    }

    card.append(photo, body);
    box.appendChild(card);
  });
})();