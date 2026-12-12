/* ===== DATA (Array of Object) ===== */
const MENU = [
  // makanan
 // ===== MAKANAN =====
 {id:1,nama:"Nasi Putih",kategori:"Makanan",harga:5000,ikon:"🍚",foto:"img/Nasi putih.jpg",desc:"Nasi putih pulen, porsi satuan"},
 {id:2,nama:"Nasi Goreng Spesial",kategori:"Makanan",harga:22000,ikon:"🍳",foto:"img/nasi goreng.jpg",desc:"Telur, ayam suwir, kerupuk, acar"},
 {id:4,nama:"Gudeg",kategori:"Makanan",harga:25000,ikon:"🍛",foto:"img/gudeg.jpg",desc:"Gudeg nangka, ayam, telur, krecek"},
 {id:5,nama:"Lontong Sayur",kategori:"Makanan",harga:15000,ikon:"🥘",foto:"img/kupat sayur.jpg",desc:"Lontong, sayur labu siam, kuah santan"},
 {id:6,nama:"Mie Goreng",kategori:"Makanan",harga:18000,ikon:"🍜",foto:"img/mie goreng.jpg",desc:"Mie goreng bumbu kecap, telur, sayur"},
 {id:7,nama:"Soto Ayam",kategori:"Makanan",harga:20000,ikon:"🍲",foto:"img/soto ayam.jpg",desc:"Kuah kuning, ayam suwir, telur, soun"},
 {id:20,nama:"Pecel",kategori:"Makanan",harga:18000,ikon:"🥗",foto:"img/pecel.jpg",desc:"Sayur segar, bumbu kacang pedas"},
 {id:21,nama:"Ketoprak",kategori:"Makanan",harga:15000,ikon:"🥗",foto:"img/ketoprak.jpg",desc:"Lontong, tahu, bihun, bumbu kacang"},
 {id:23,nama:"Tumis Kangkung",kategori:"Makanan",harga:12000,ikon:"🥬",foto:"img/tumis kangkung.jpg",desc:"Kangkung tumis bawang dan cabai"},

 // ===== LAUK =====
 {id:3,nama:"Sayur Sop",kategori:"Lauk",harga:20000,ikon:"🍲",foto:"img/sayur sop.jpg",desc:"Sayur sop isi ayam dan sayuran, gurih"},
 {id:8,nama:"Rawon",kategori:"Lauk",harga:28000,ikon:"🥣",foto:"img/rawon.jpg",desc:"Kuah kluwek hitam, daging empuk"},
 {id:9,nama:"Sop Buntut",kategori:"Lauk",harga:55000,ikon:"🍖",foto:"img/sop buntut.jpg",desc:"Buntut sapi empuk, kuah kaldu hangat"},
 {id:10,nama:"Iga Sapi Bakar",kategori:"Lauk",harga:65000,ikon:"🍖",foto:"img/iga bakar.jpg",desc:"Iga sapi bakar bumbu manis"},
 {id:11,nama:"Opor Ayam",kategori:"Lauk",harga:25000,ikon:"🍗",foto:"img/opor ayam.jpg",desc:"Ayam kuah santan kuning, lontong"},
 {id:12,nama:"Ayam Goreng",kategori:"Lauk",harga:20000,ikon:"🍗",foto:"img/ayam goreng.jpg",desc:"Ayam goreng bumbu kuning, lalapan, sambal"},
 {id:13,nama:"Ayam Bakar",kategori:"Lauk",harga:22000,ikon:"🍗",foto:"img/ayam bakar.jpg",desc:"Ayam bakar bumbu kecap, lalapan, sambal"},
 {id:14,nama:"Bebek Goreng",kategori:"Lauk",harga:35000,ikon:"🍗",foto:"img/bebek goreng.jpg",desc:"Bebek goreng empuk, sambal pedas"},
 {id:15,nama:"Sate Ayam/Sapi/Kambing",kategori:"Lauk",harga:20000,ikon:"🍢",foto:"img/sate ayam.jpg",desc:"10 tusuk, bumbu kacang, lontong"},
 {id:16,nama:"Tongseng",kategori:"Lauk",harga:32000,ikon:"🍲",foto:"img/tongseng.jpg",desc:"Daging kambing, kol, kuah kecap pedas"},
 {id:17,nama:"Ikan Goreng",kategori:"Lauk",harga:25000,ikon:"🐟",foto:"img/ikan goreng.jpg",desc:"Ikan goreng renyah, sambal, lalapan"},
 {id:18,nama:"Ikan Bakar",kategori:"Lauk",harga:28000,ikon:"🐟",foto:"img/ikan bakar.jpg",desc:"Ikan bakar bumbu kecap, sambal dabu"},
 {id:22,nama:"Rendang",kategori:"Lauk",harga:35000,ikon:"🍛",foto:"img/rendang.jpg",desc:"Daging sapi bumbu rempah, dimasak lama"},
 {id:24,nama:"Tempe Mendoan",kategori:"Lauk",harga:5000,ikon:"🟫",foto:"img/tempe mendoan.jpg",desc:"3 potong, digoreng garing"},
 {id:25,nama:"Tahu Goreng",kategori:"Lauk",harga:5000,ikon:"🟨",foto:"img/tahu goreng.jpg",desc:"3 potong, digoreng hangat"},

 // ===== CEMILAN =====
 {id:26,nama:"Batagor",kategori:"Cemilan",harga:15000,ikon:"🥟",foto:"img/batagor.jpg",desc:"Tahu dan ikan goreng, saus kacang"},
 {id:28,nama:"Pisang Goreng",kategori:"Cemilan",harga:10000,ikon:"🍌",foto:"img/pisang goreng.jpg",desc:"Pisang kepok, tepung renyah"},
 {id:29,nama:"Pisang Cokelat",kategori:"Cemilan",harga:12000,ikon:"🍫",foto:"img/pisang coklat.jpg",desc:"Pisang goreng, lelehan cokelat, keju"},
 {id:38,nama:"Klepon",kategori:"Cemilan",harga:10000,ikon:"🟢",foto:"img/klepon.jpg",desc:"Bola ketan pandan berisi gula merah cair yang lumer, dibalur kelapa parut. Isi 5 butir"},
 {id:39,nama:"Onde-Onde",kategori:"Cemilan",harga:10000,ikon:"🟡",foto:"img/onde2.jpg",desc:"Bola tepung ketan goreng bertabur wijen, renyah di luar dan kenyal di dalam, umumnya berisi kacang hijau. Isi 4 buah"},
 {id:40,nama:"Kue Putu",kategori:"Cemilan",harga:10000,ikon:"🎋",foto:"img/kue putu.jpg",desc:"Kue kukus tepung beras pandan berisi gula merah, dimasak dalam bambu dan disajikan dengan kelapa parut. Isi 5 buah"},
 {id:41,nama:"Pempek",kategori:"Cemilan",harga:20000,ikon:"🐟",foto:"img/pempek.jpg",desc:"Makanan khas Palembang dari ikan dan sagu, disiram kuah cuko asam manis pedas dengan irisan timun"},
 {id:42,nama:"Dadar Gulung",kategori:"Cemilan",harga:10000,ikon:"🌯",foto:"img/dadar gulung.jpg",desc:"Dadar pandan lembut berisi unti, yaitu kelapa parut yang dimasak dengan gula merah. Isi 3 buah"},

 // ===== MINUMAN =====
 {id:19,nama:"Nutrisari",kategori:"Minuman",harga:8000,ikon:"🍹",foto:"img/nutrisari.jpg",desc:"Minuman rasa buah yang segar"},
 {id:27,nama:"Teh Tarik",kategori:"Minuman",harga:8000,ikon:"🍵",foto:"img/Teh Tarik.jpg",desc:"Teh susu dengan busa lembut"},
 {id:30,nama:"Wedang Jahe",kategori:"Minuman",harga:8000,ikon:"🍵",foto:"img/wedang jahe.jpg",desc:"Jahe hangat dengan gula batu"},
 {id:31,nama:"Bajigur",kategori:"Minuman",harga:8000,ikon:"☕",foto:"img/bajigur.jpg",desc:"Minuman hangat gula aren, santan, jahe"},
 {id:32,nama:"Es Cincau",kategori:"Minuman",harga:8000,ikon:"🥤",foto:"img/es cincau.jpg",desc:"Cincau hijau, gula aren, es batu"},
 {id:33,nama:"Es Cendol",kategori:"Minuman",harga:10000,ikon:"🥤",foto:"img/Es Dawet.jpg",desc:"Santan, gula aren, cendol"},
 {id:34,nama:"Es Buah",kategori:"Minuman",harga:12000,ikon:"🍧",foto:"img/es buah.jpg",desc:"Aneka buah, sirup, susu"},
 {id:35,nama:"Es Teh",kategori:"Minuman",harga:5000,ikon:"🧋",foto:"img/es teh.jpg",desc:"Teh manis dingin"},
 {id:36,nama:"Es Jeruk",kategori:"Minuman",harga:7000,ikon:"🍊",foto:"img/es jeruk.jpg",desc:"Jeruk peras segar, es batu"},
 {id:37,nama:"Air Mineral",kategori:"Minuman",harga:4000,ikon:"💧",foto:"img/air mineral.jpg",desc:"Air mineral botol 600 ml"},
 {id:43,nama:"Es Pisang Ijo",kategori:"Minuman",harga:15000,ikon:"🍌",foto:"img/es pisang hijau.jpg",desc:"Khas Makassar, pisang berbalut adonan hijau dengan bubur sumsum, sirup merah, dan es serut"},
 {id:44,nama:"Es Teler",kategori:"Minuman",harga:18000,ikon:"🥑",foto:"img/es teler.jpg",desc:"Es campur segar berisi alpukat, kelapa muda, dan nangka dengan santan serta susu kental manis"},
 {id:45,nama:"Es Doger",kategori:"Minuman",harga:12000,ikon:"🍧",foto:"img/es doger.jpg",desc:"Es serut santan merah muda khas Jawa Barat dengan tape singkong, ketan hitam, dan susu kental manis"},
];
const rupiah = n => "Rp " + Math.round(n).toLocaleString("id-ID");
const load = (k, d) => { try { return JSON.parse(localStorage.getItem(k)) || d; } catch (e) { return d; } };
const save = (k, v) => localStorage.setItem(k, JSON.stringify(v));
/* Foto menu; jika file foto tidak ada, otomatis diganti emoji */
function gambar(m) {
  return `<img class="foto" src="${m.foto}" alt="${m.nama}" loading="lazy" onerror="this.outerHTML='<span class=ikon>${m.ikon}</span>'">`;
}
const cariMenu = id => MENU.find(m => m.id === id);

/* ===== LOGIKA KERANJANG ===== */
function tambah(id, d = 1) {
  const cart = load("cart", []);
  const it = cart.find(c => c.id === id);
  if (it) { it.qty += d; } else if (d > 0) { cart.push({id, qty: d}); }
  save("cart", cart.filter(c => c.qty > 0)); // buang item qty 0
}
function hitung(cart) { // selection (if/else) + looping (for...of)
  let sub = 0;
  for (const c of cart) sub += cariMenu(c.id).harga * c.qty;
  let diskon = 0;
  if (sub >= 100000) diskon = sub * 0.10;
  else if (sub >= 50000) diskon = sub * 0.05;
  const pajak = (sub - diskon) * 0.10;
  return {sub, diskon, pajak, total: sub - diskon + pajak};
}
function updateBadge() {
  const n = load("cart", []).reduce((a, c) => a + c.qty, 0);
  const b = document.getElementById("badge"); if (b) b.textContent = n;
}
function ringkasanHTML(cart, editable) {
  if (!cart.length) return '<p class="kosong">Keranjang masih kosong. Pilih menu dulu.</p>';
  let h = "";
  cart.forEach(c => {
    const m = cariMenu(c.id);
    h += `<div class="baris"><span>${m.ikon} ${m.nama}<br><small>${rupiah(m.harga)}</small></span>` +
      (editable ? `<span class="qty"><button class="alt" data-aksi="kurang" data-id="${m.id}" aria-label="Kurangi">−</button><b>${c.qty}</b><button class="alt" data-aksi="tambah" data-id="${m.id}" aria-label="Tambah">+</button></span>` : `<b>x${c.qty}</b>`) +
      `<span>${rupiah(m.harga * c.qty)}</span></div>`;
  });
  const t = hitung(cart);
  return h + `<div class="baris"><span>Subtotal</span><span>${rupiah(t.sub)}</span></div>
    <div class="baris"><span>Diskon (≥50rb 5%, ≥100rb 10%)</span><span>-${rupiah(t.diskon)}</span></div>
    <div class="baris"><span>Pajak 10%</span><span>${rupiah(t.pajak)}</span></div>
    <div class="baris total"><span>Total</span><span>${rupiah(t.total)}</span></div>`;
}

/* ===== FITUR jQuery: toast & panel keranjang ===== */
function toast(pesan) { $("#toast").text(pesan).stop(true, true).fadeIn(200).delay(1500).fadeOut(300); }

/* ===== HALAMAN MENU (index.html) ===== */
function initMenu() {
  let kategori = "Semua", kata = "";
  const grid = document.getElementById("grid");
  function render() {
    const hasil = MENU.filter(m => (kategori === "Semua" || m.kategori === kategori) && m.nama.toLowerCase().includes(kata));
    grid.innerHTML = hasil.length ? "" : '<p class="kosong">Menu tidak ditemukan.</p>';
    hasil.forEach(m => {
      const el = document.createElement("article"); el.className = "kartu";
      el.innerHTML = `${gambar(m)}<h3>${m.nama}</h3><small>${m.desc}</small><span class="harga">${rupiah(m.harga)}</span><button data-id="${m.id}">Tambah pesanan</button>`;
      grid.appendChild(el);
    });
  }
  function renderPanel() { document.getElementById("isiPanel").innerHTML = ringkasanHTML(load("cart", []), true); updateBadge(); }
  document.getElementById("cari").addEventListener("input", e => { kata = e.target.value.toLowerCase(); render(); });
  document.getElementById("filter").addEventListener("click", e => {
    if (e.target.tagName !== "BUTTON") return;
    kategori = e.target.dataset.k;
    document.querySelectorAll("#filter button").forEach(b => b.classList.toggle("aktif", b === e.target));
    render();
  });
  grid.addEventListener("click", e => {
    if (e.target.tagName !== "BUTTON") return;
    const m = cariMenu(+e.target.dataset.id); tambah(m.id); renderPanel(); toast(m.nama + " ditambahkan");
  });
  document.getElementById("isiPanel").addEventListener("click", e => {
    const b = e.target.closest("button"); if (!b) return;
    tambah(+b.dataset.id, b.dataset.aksi === "tambah" ? 1 : -1); renderPanel();
  });
  $("#btnKeranjang").on("click", () => $("#panel").slideToggle(250)); // jQuery
  $("#kosongkan").on("click", () => { save("cart", []); renderPanel(); toast("Keranjang dikosongkan"); });
  render(); renderPanel();
}

/* ===== HALAMAN PESANAN (pesanan.html) ===== */
function initPesanan() {
  const form = document.getElementById("form"), box = document.getElementById("ringkasan");
  const rules = { // object berisi aturan validasi
    nama: v => v.trim().length >= 3 ? "" : "Nama minimal 3 karakter.",
    telp: v => /^08\d{8,11}$/.test(v) ? "" : "Nomor HP harus diawali 08 (10-13 digit).",
    alamat: v => v.trim().length >= 10 ? "" : "Alamat minimal 10 karakter.",
    metode: v => v ? "" : "Pilih metode pembayaran."
  };
  function cek(f) {
    const el = form.elements[f], msg = rules[f](el.value);
    document.getElementById("e-" + f).textContent = msg; el.classList.toggle("invalid", !!msg); return !msg;
  }
  Object.keys(rules).forEach(f => form.elements[f].addEventListener("blur", () => cek(f)));
  box.addEventListener("click", e => {
    const b = e.target.closest("button"); if (!b) return;
    tambah(+b.dataset.id, b.dataset.aksi === "tambah" ? 1 : -1); box.innerHTML = ringkasanHTML(load("cart", []), true);
  });
  box.innerHTML = ringkasanHTML(load("cart", []), true);
  form.addEventListener("submit", e => {
    e.preventDefault();
    let ok = true; for (const f in rules) if (!cek(f)) ok = false;
    const cart = load("cart", []);
    if (!cart.length) { alert("Keranjang kosong. Pilih menu dulu."); return; }
    if (!ok) return;
    const orders = load("orders", []);
    orders.unshift({
      kode: "WN-" + String(Date.now()).slice(-6), waktu: new Date().toLocaleString("id-ID"),
      nama: form.nama.value.trim(), telp: form.telp.value, alamat: form.alamat.value.trim(),
      metode: form.metode.value, catatan: form.catatan.value.trim(),
      item: cart.map(c => ({nama: cariMenu(c.id).nama, qty: c.qty})), total: hitung(cart).total, status: "Diproses"
    });
    save("orders", orders); save("cart", []);
    window.location.href = "riwayat.html";
  });
}

/* ===== HALAMAN RIWAYAT (riwayat.html) ===== */
function initRiwayat() {
  const body = document.getElementById("isi"), pilih = document.getElementById("fstatus");
  function render() {
    const all = load("orders", []), list = all.filter(o => pilih.value === "Semua" || o.status === pilih.value);
    document.getElementById("sTotal").textContent = all.length;
    document.getElementById("sProses").textContent = all.filter(o => o.status !== "Selesai").length;
    document.getElementById("sUang").textContent = rupiah(all.filter(o => o.status === "Selesai").reduce((a, o) => a + o.total, 0));
    body.innerHTML = list.length ? "" : '<tr><td colspan="6" class="kosong">Belum ada transaksi.</td></tr>';
    list.forEach(o => {
      const tr = document.createElement("tr");
      tr.innerHTML = `<td><b>${o.kode}</b><br><small>${o.waktu}</small></td><td>${o.nama}<br><small>${o.telp}</small></td>
        <td>${o.item.map(i => i.nama + " x" + i.qty).join("<br>")}</td><td>${rupiah(o.total)}<br><small>${o.metode}</small></td>
        <td><select data-kode="${o.kode}" aria-label="Status">${["Diproses", "Siap", "Selesai"].map(s => `<option${s === o.status ? " selected" : ""}>${s}</option>`).join("")}</select></td>
        <td><button class="alt" data-hapus="${o.kode}">Hapus</button></td>`;
      body.appendChild(tr);
    });
  }
  body.addEventListener("change", e => {
    const orders = load("orders", []), o = orders.find(x => x.kode === e.target.dataset.kode);
    if (o) { o.status = e.target.value; save("orders", orders); render(); }
  });
  body.addEventListener("click", e => {
    const k = e.target.dataset.hapus; if (!k || !confirm("Hapus transaksi " + k + "?")) return;
    save("orders", load("orders", []).filter(o => o.kode !== k)); render();
  });
  pilih.addEventListener("change", render);
  render();
}

/* ===== HALAMAN WELCOME (login.html) ===== */
function initWelcome() {
  const slides = [ // array of object: isi tiap slide
    {foto: "img/nasi tumpeng.jpeg", judul: "Warung Makan Tradisional Syahda", teks: "Masakan tradisional terbaik."},
    {foto: "img/rendang.jpg", judul: "Rasa Masakan Rumah", teks: "Gudeg, soto, rendang, semua ada."},
    {foto: "img/es teler.jpg", judul: "Cemilan & Es Segar", teks: "Klepon, pempek, es teler, dan lainnya."},
    {foto: "img/antar.jpg", judul: "Diantar ke Rumah", teks: "Pilih menu, isi data, pesananmu kami siapkan."}
  ];
  const dots = document.getElementById("dots");
  dots.innerHTML = ""; // cegah titik dobel

  function isi(n) {
    const s = slides[n];
    document.getElementById("wIkon").innerHTML =
      `<img class="foto-slide" src="${s.foto}" alt="${s.judul}">`;
    document.getElementById("wJudul").textContent = s.judul;
    document.getElementById("wTeks").textContent = s.teks;
  }

  function tampil(n) {
    $("#wIkon, #wJudul, #wTeks").stop(true, true).fadeOut(120, function () { // jQuery fade
      isi(n);
      $(this).fadeIn(160);
    });
    document.querySelectorAll(".dot").forEach((d, i) => d.classList.toggle("aktif", i === n));
  }

  slides.forEach((_, n) => { // looping membuat dot
    const b = document.createElement("button");
    b.type = "button";
    b.className = "dot" + (n === 0 ? " aktif" : "");
    b.setAttribute("aria-label", "Slide " + (n + 1));
    b.addEventListener("click", () => tampil(n));
    dots.appendChild(b);
  });

  isi(0); // foto slide pertama langsung muncul
}

/* ===== INISIALISASI ===== */
document.addEventListener("DOMContentLoaded", () => {
  updateBadge();
  const p = document.body.dataset.page;
  if (p === "menu") initMenu(); else if (p === "pesanan") initPesanan(); else if (p === "riwayat") initRiwayat(); else if (p === "welcome") initWelcome();
});
