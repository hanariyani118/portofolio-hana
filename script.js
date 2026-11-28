/* ========== DATA (ganti dengan datamu) ========== */
const films = [
  { judul: "Alchemy of Souls", tahun: 2022, rating: 5, gambar: "images/film1.jpg", review: "Komedi dapet, ost cakep, visual mantep, alur sedep. sekian" },
  { judul: "Reply 1988", tahun: 2015, rating: 4, gambar: "images/film2.jpg", review: "there is nothing more pathetic than my old belongings, but another word for dull and pathetic can be familiar and comfortable" },
  { judul: "Sunshine Through The Rain", tahun: 2026, rating: 5, gambar: "images/film3.jpg", review: "i never tell myseft i want to win, i only think about how i cannot afford to lose. Wanting to win comes from having expectations." },
  { judul: "Agent Kim Reactivated", tahun: 2026, rating: 5, gambar: "images/film4.jpg", review: "singkat, padat, seru parah." }
];

const artikel = [
  {
    id: 1, emoji: "🍁", kategori: "PARTISI 1", judul: "Tentang HMSI", tanggal: "Nabil Nur fauzan & Syukri Mar'Am",
    isi: ["Himpunan Mahasiswa Sistem Informasi.", "HMSI atau Himpunan Mahasiswa Sistem Informasi dibentuk pada 23 Juli 2016. Menjadi sarana komunikatif, akomodatif, dan penyambungan akademik dan non-akademik. Menyalurkan informasi tentang lomba-lomba. Visi dan Misi Mewujudkan mahasiswa Sistem Informasi MIPA yang inovatif, dan adaptif"],
    gambar: "images/hmsi.png"
  },
  {
    id: 2, emoji: "🍂", kategori: "PARTISI 1", judul: "Sistem Informasi dan Etika Mahasiswa Baru", tanggal: "Ibu Devi Gusmita",
    isi: [
      "Pentingnya menyelaraskan jalan akademik dengan etika seorang mahasiswa di lingkupan akademisi (kampus)",
      "Sistem Informasi merupakan hubungan antara teknologi, bisnis, dan manajemen. ",
      "Etika dalam berkomunikasi, dilingkungan perkuliahan. Pertama dan utama adalah etika kepada dosen. Dengan memperhatikan sopan santun dalam menyampaikan suatu gagasan, berkomunikasi hanya pada saat jam kerja, dan gunakan bahasa yang sopan.",
      "Etika kepada kaka tingkat juga perlu diperhatikan, terapkan 7s 1d nya! senyum, salam, sopan, santun, solid, semangat, dan disiplin. Etika kepada sesama teman juga yaa."
    ]
  },
  {
    id: 3, emoji: "🎬", kategori: "PARTISI 2", judul: "Public Speaking", tanggal: "Bang Irwansyah",
    isi: [
      "Softskill Public Speaking seorang Mahasiswa",
      "Public speaking adalah suatu teknik untuk memengaruhi pendengar didepan khalayak ramai atau didepan umum. Dengan menjaga penampilan yang rapih, tata bahasa yang terstruktur, kontak mata yang dijaga kepada pendengar.",
      "Gesture saat berbicara juga sangat penting agar pendengar menjadi nyaman menerima dan percaya atas yang disampaikan oleh pembicara."
    ]
  },
  {
    id: 4, emoji: "🍃", kategori: "PARTISI 2", judul: "Psikologi: Kompas Diri", tanggal: "Ibu Fitri",
    isi: [
      "Ilmu psikologi membantu kita untuk memahami diri sendiri.",
      "Pentingnya menjaga kesehatan psikologi terutama pada mahasiswa saat masa transisi dari bangku pendidikan tingkat SMA ke Perkuliahan. Karena budaya pembelajarannya sangat berbeda. Seorang mahasiswa sangat mugnkin mengalami stress karena tekanan besar yang didapat ketika perkuliahan.",
      "Mengenal diri lebih dalam dengan cara menulis hal-hal yang dialami melalui Kompas Jiwa dengan poin-poin.",
      "1. Titik Balik.",
      "2. Modal Awal.",
      "3. Celah Pertumbuhan.",
      "4. Potensi Diri.",
      "5. Arah Hidup"
    ]
  }
];

/* ========== DAUN JATUH (beranda) ========== */
const leavesBox = document.getElementById("leaves");
if (leavesBox) {
  const daun = ["🍁", "🍂", "🍁", "🍂", "🍃"];
  for (let i = 0; i < 35; i++) {
    const d = document.createElement("div");
    d.className = "leaf";
    d.textContent = daun[Math.floor(Math.random() * daun.length)];
    d.style.left = Math.random() * 100 + "%";
    d.style.fontSize = 18 + Math.random() * 22 + "px";
    d.style.animationDuration = 8 + Math.random() * 10 + "s, " + (2 + Math.random() * 3) + "s";
    d.style.animationDelay = -Math.random() * 15 + "s, " + -Math.random() * 3 + "s";
    leavesBox.appendChild(d);
  }
}

/* ========== FILM & DRAMA ========== */
const filmGrid = document.getElementById("film-grid");
if (filmGrid) {
  filmGrid.innerHTML = films.map(f => {
    const bintang = "★".repeat(f.rating) + `<span class="off">${"★".repeat(5 - f.rating)}</span>`;
    return `
      <div class="card film">
        <img class="poster" src="${f.gambar}" alt="Poster ${f.judul}"
             onerror="this.outerHTML='<div class=&quot;poster-fallback&quot;>${f.judul}</div>'">
        <div class="film-body">
          <h3>${f.judul}</h3>
          <small>${f.tahun}</small>
          <div class="stars">${bintang}</div>
          <p>${f.review}</p>
        </div>
      </div>`;
  }).join("");
}

/* ========== DAFTAR ARTIKEL ========== */
const artikelGrid = document.getElementById("artikel-grid");
if (artikelGrid) {
  artikelGrid.innerHTML = artikel.map(a => `
    <div class="card artikel">
      <a href="baca.html?id=${a.id}">
        <div class="thumb">${a.gambar
          ? `<img src="${a.gambar}" alt="${a.judul}" onerror="this.parentElement.textContent='${a.emoji}'">`
          : a.emoji}</div>
        <div class="body">
          <span class="tag">${a.kategori}</span>
          <h3>${a.judul}</h3>
          <small>${a.tanggal}</small>
        </div>
      </a>
    </div>`).join("");
}

/* ========== HALAMAN BACA ARTIKEL ========== */
const isi = document.getElementById("isi-artikel");
if (isi) {
  const id = Number(new URLSearchParams(location.search).get("id"));
  const a = artikel.find(x => x.id === id);
  if (a) {
    document.title = a.judul + " | Portofolio";
    isi.innerHTML = `
      <span class="meta">${a.kategori} · ${a.tanggal}</span>
      <h1>${a.emoji} ${a.judul}</h1>
      ${a.gambar ? `<img class="artikel-img" src="${a.gambar}" alt="${a.judul}" onerror="this.remove()">` : ""}
      ${a.isi.map(p => `<p>${p}</p>`).join("")}`;
  } else {
    isi.innerHTML = "<h1>Artikel tidak ditemukan</h1>";
  }
}
