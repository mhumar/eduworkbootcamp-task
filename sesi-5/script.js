// Data 30 Menu Warteg
const menuItems = [
  {
    name: "Ayam Goreng Lengkuas",
    description:
      "Ayam goreng gurih berbumbu rempah dengan taburan serundeng lengkuas renyah.",
    category: "Lauk Utama",
    image:
      "https://images.unsplash.com/photo-1626082927389-6cd097cdc6ec?auto=format&fit=crop&w=600&q=80",
    price: 12000,
    shelfLife: "Maks. 6 jam (suhu ruang)",
  },
  {
    name: "Telur Balado Pedas",
    description:
      "Telur ayam rebus yang digoreng lalu dibalut sambal balado merah manis pedas.",
    category: "Lauk Utama",
    image:
      "https://images.unsplash.com/photo-1582169296194-e4d644c48063?auto=format&fit=crop&w=600&q=80",
    price: 7000,
    shelfLife: "Maks. 5 jam (suhu ruang)",
  },
  {
    name: "Orek Tempe Kering",
    description:
      "Potongan tempe goreng garing dibumbui kecap manis, cabai iris, dan daun salam.",
    category: "Lauk Utama",
    image:
      "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&w=600&q=80",
    price: 5000,
    shelfLife: "Maks. 12 jam (suhu ruang)",
  },
  {
    name: "Rendang Daging Sapi",
    description:
      "Daging sapi empuk dimasak perlahan dengan santan dan rempah khas Minang.",
    category: "Lauk Utama",
    image:
      "https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=600&q=80",
    price: 18000,
    shelfLife: "Maks. 8 jam (suhu ruang)",
  },
  {
    name: "Ikan Tongkol Suwir Pedas",
    description:
      "Tongkol suwir gurih ditumis dengan cabai rawit merah, bawang, dan kemangi segar.",
    category: "Lauk Utama",
    image:
      "https://images.unsplash.com/photo-1519708227418-c8fd9a32b7a2?auto=format&fit=crop&w=600&q=80",
    price: 9000,
    shelfLife: "Maks. 4 jam (segera santap)",
  },
  {
    name: "Sayur Lodeh Labu",
    description:
      "Sayuran labu siam, kacang panjang, dan melinjo dalam kuah santan gurih.",
    category: "Sayur & Tumis",
    image:
      "https://images.unsplash.com/photo-1547592180-85f173990554?auto=format&fit=crop&w=600&q=80",
    price: 6000,
    shelfLife: "Maks. 3 jam (kuah santan)",
  },
  {
    name: "Tumis Kangkung Terasi",
    description:
      "Kangkung segar ditumis cepat dengan bawang putih, cabai, dan sedikit terasi.",
    category: "Sayur & Tumis",
    image:
      "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&w=600&q=80",
    price: 5000,
    shelfLife: "Maks. 3 jam (suhu ruang)",
  },
  {
    name: "Capcay Sayur Kuah",
    description:
      "Aneka sayuran wortel, sawi, brokoli, dan bakso dalam kuah kaldu kental gurih.",
    category: "Sayur & Tumis",
    image:
      "https://images.unsplash.com/photo-1540420773420-3366772f4999?auto=format&fit=crop&w=600&q=80",
    price: 7000,
    shelfLife: "Maks. 4 jam (suhu ruang)",
  },
  {
    name: "Sayur Sop Bakso",
    description:
      "Kuah kaldu bening hangat berisi wortel, kentang, buncis, dan potongan bakso sapi.",
    category: "Sayur & Tumis",
    image:
      "https://images.unsplash.com/photo-1547592166-23ac45744acd?auto=format&fit=crop&w=600&q=80",
    price: 6000,
    shelfLife: "Maks. 4 jam (suhu ruang)",
  },
  {
    name: "Tempe Mendoan Hangat",
    description:
      "Tempe tipis dibalut adonan tepung berbumbu daun bawang dan ketumbar.",
    category: "Gorengan",
    image:
      "https://images.unsplash.com/photo-1541592106381-b31e9677c0e5?auto=format&fit=crop&w=600&q=80",
    price: 2500,
    shelfLife: "Maks. 4 jam (lebih nikmat hangat)",
  },
  {
    name: "Bakwan Sayur Renyah",
    description:
      "Gorengan kol, wortel, dan tauge dengan tekstur pinggiran garing dan gurih.",
    category: "Gorengan",
    image:
      "https://images.unsplash.com/photo-1604908176997-125f25cc6f3d?auto=format&fit=crop&w=600&q=80",
    price: 2000,
    shelfLife: "Maks. 4 jam (suhu ruang)",
  },
  {
    name: "Tahu Isi Sayur",
    description:
      "Tahu goreng berisi tumisan wortel, kol, dan tauge pedas gurih.",
    category: "Gorengan",
    image:
      "https://images.unsplash.com/photo-1541592106381-b31e9677c0e5?auto=format&fit=crop&w=600&q=80",
    price: 2500,
    shelfLife: "Maks. 4 jam (suhu ruang)",
  },
  {
    name: "Perkedel Kentang",
    description:
      "Kentang tumbuk lembut dengan campuran seledri dan bawang goreng, dibalut telur.",
    category: "Gorengan",
    image:
      "https://images.unsplash.com/photo-1565299585323-38d6b0865b47?auto=format&fit=crop&w=600&q=80",
    price: 3500,
    shelfLife: "Maks. 5 jam (suhu ruang)",
  },
  {
    name: "Telur Dadar Tebal Padang",
    description:
      "Telur dadar tebal dengan irisan daun bawang, cabai merah, dan kelapa sangrai.",
    category: "Lauk Utama",
    image:
      "https://images.unsplash.com/photo-1510693206972-df098062cb71?auto=format&fit=crop&w=600&q=80",
    price: 8000,
    shelfLife: "Maks. 5 jam (suhu ruang)",
  },
  {
    name: "Usus Ayam Goreng Crispy",
    description:
      "Usus ayam bersih yang digoreng kering dengan bumbu kuning rempah.",
    category: "Lauk Utama",
    image:
      "https://images.unsplash.com/photo-1562967914-608f82629710?auto=format&fit=crop&w=600&q=80",
    price: 7000,
    shelfLife: "Maks. 8 jam (suhu ruang)",
  },
  {
    name: "Ati Ampela Kecap",
    description:
      "Ati dan ampela ayam dimasak empuk dalam bumbu kecap manis lada hitam.",
    category: "Lauk Utama",
    image:
      "https://images.unsplash.com/photo-1555939594-58d7cb561ad1?auto=format&fit=crop&w=600&q=80",
    price: 8000,
    shelfLife: "Maks. 4 jam (suhu ruang)",
  },
  {
    name: "Cumi Asin Cabai Hijau",
    description:
      "Cumi asin yang dicuci bersih lalu ditumis dengan irisan cabai hijau dan tomat.",
    category: "Lauk Utama",
    image:
      "https://images.unsplash.com/photo-1534422298391-e4f8c172dddb?auto=format&fit=crop&w=600&q=80",
    price: 13000,
    shelfLife: "Maks. 5 jam (suhu ruang)",
  },
  {
    name: "Kerang Dara Balado",
    description:
      "Daging kerang dara segar dimasak bumbu merah pedas wangi daun jeruk.",
    category: "Lauk Utama",
    image:
      "https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?auto=format&fit=crop&w=600&q=80",
    price: 10000,
    shelfLife: "Maks. 3 jam (segera santap)",
  },
  {
    name: "Sambal Goreng Kentang Ati",
    description:
      "Potongan kentang dadu dan ati ayam berbalut bumbu sambal goreng santan ringan.",
    category: "Sayur & Tumis",
    image:
      "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&w=600&q=80",
    price: 7000,
    shelfLife: "Maks. 4 jam (suhu ruang)",
  },
  {
    name: "Sayur Asem Jakarta",
    description:
      "Sayuran segar jagung, melinjo, labu siam, dan kacang panjang kuah asam segar.",
    category: "Sayur & Tumis",
    image:
      "https://images.unsplash.com/photo-1547592180-85f173990554?auto=format&fit=crop&w=600&q=80",
    price: 6000,
    shelfLife: "Maks. 4 jam (suhu ruang)",
  },
  {
    name: "Mie Goreng Warteg",
    description:
      "Mie kuning goreng kenyal dengan campuran sawi hijau, kol, dan suwiran ayam.",
    category: "Sayur & Tumis",
    image:
      "https://images.unsplash.com/photo-1585032226651-759b368d7246?auto=format&fit=crop&w=600&q=80",
    price: 6000,
    shelfLife: "Maks. 4 jam (suhu ruang)",
  },
  {
    name: "Bihun Goreng Kecap",
    description:
      "Bihun lembut dengan bumbu bawang putih, kecap manis, dan taburan bawang goreng.",
    category: "Sayur & Tumis",
    image:
      "https://images.unsplash.com/photo-1569718212165-3a8278d5f624?auto=format&fit=crop&w=600&q=80",
    price: 5000,
    shelfLife: "Maks. 4 jam (suhu ruang)",
  },
  {
    name: "Sambal Terasi Ulek",
    description:
      "Sambal dadakan ulek tangan dengan terasi bakar wangi dan perasan jeruk limau.",
    category: "Sambal & Pelengkap",
    image:
      "https://images.unsplash.com/photo-1582169296194-e4d644c48063?auto=format&fit=crop&w=600&q=80",
    price: 3000,
    shelfLife: "Maks. 6 jam (suhu ruang)",
  },
  {
    name: "Kerupuk Kaleng Putih",
    description: "Kerupuk aci renyah pelengkap wajib makan warteg.",
    category: "Sambal & Pelengkap",
    image:
      "https://images.unsplash.com/photo-1565299585323-38d6b0865b47?auto=format&fit=crop&w=600&q=80",
    price: 2000,
    shelfLife: "Maks. 24 jam (wadah tertutup)",
  },
  {
    name: "Nasi Putih Pulen",
    description: "Satu porsi nasi putih pulen hangat dari beras pilihan.",
    category: "Sambal & Pelengkap",
    image:
      "https://images.unsplash.com/photo-1536304993881-ff6e9eefa2a6?auto=format&fit=crop&w=600&q=80",
    price: 5000,
    shelfLife: "Maks. 6 jam (suhu ruang)",
  },
  {
    name: "Paket Hemat 1 (Nasi+Orek+Telur)",
    description:
      "Kombinasi nasi putih, orek tempe kering, dan telur balado pedas.",
    category: "Paket Hemat",
    image:
      "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&w=600&q=80",
    price: 14000,
    shelfLife: "Maks. 4 jam (suhu ruang)",
  },
  {
    name: "Paket Kenyang (Nasi+Ayam+Sayur)",
    description:
      "Nasi putih, ayam goreng lengkuas, dan pilihan tumis sayur harian.",
    category: "Paket Hemat",
    image:
      "https://images.unsplash.com/photo-1626082927389-6cd097cdc6ec?auto=format&fit=crop&w=600&q=80",
    price: 20000,
    shelfLife: "Maks. 4 jam (suhu ruang)",
  },
  {
    name: "Es Teh Manis Jumbo",
    description:
      "Teh melati wangi dingin dengan gula asli, ukuran gelas jumbo menyegarkan.",
    category: "Minuman",
    image:
      "https://images.unsplash.com/photo-1556679344-c7306c1976bc?auto=format&fit=crop&w=600&q=80",
    price: 4000,
    shelfLife: "Maks. 2 jam (sebelum es mencair)",
  },
  {
    name: "Es Jeruk Peras Murni",
    description:
      "Perasan jeruk pontianak asli dingin dengan rasa manis asam segar.",
    category: "Minuman",
    image:
      "https://images.unsplash.com/photo-1613478223719-2ab802602423?auto=format&fit=crop&w=600&q=80",
    price: 6000,
    shelfLife: "Maks. 2 jam (segera diminum)",
  },
  {
    name: "Es Kopi Susu Gula Aren",
    description: "Kopi hitam wangi dipadukan susu creamy dan gula aren cair.",
    category: "Minuman",
    image:
      "https://images.unsplash.com/photo-1461023058943-07fcbe16d735?auto=format&fit=crop&w=600&q=80",
    price: 10000,
    shelfLife: "Maks. 3 jam (suhu ruang)",
  },
];

// State Aplikasi
const ITEMS_PER_PAGE = 6;
const DELIVERY_FEE = 8000;
let currentPage = 1;
let currentSort = "default";
let currentCategory = "all";
let currentSearch = "";
let currentTab = "makanan"; // "makanan" atau "minuman"
let orderMethod = "delivery";
let activeModalItem = null;
let cart = JSON.parse(localStorage.getItem("warteg_vanilla_cart")) || [];

// Referensi elemen DOM
const btnTabMakanan = document.getElementById("btnTabMakanan");
const btnTabMinuman = document.getElementById("btnTabMinuman");
const menuGrid = document.getElementById("menuGrid");
const paginationEl = document.getElementById("pagination");
const searchInput = document.getElementById("searchInput");
const categoryFilter = document.getElementById("categoryFilter");
const sortSelect = document.getElementById("sortSelect");
const resultInfo = document.getElementById("resultInfo");
const resetBtn = document.getElementById("resetBtn");
const emptyState = document.getElementById("emptyState");

const btnDelivery = document.getElementById("btnDelivery");
const btnPickup = document.getElementById("btnPickup");
const deliveryBox = document.getElementById("deliveryBox");
const pickupBox = document.getElementById("pickupBox");
const deliveryAddress = document.getElementById("deliveryAddress");
const activeMethodBadge = document.getElementById("activeMethodBadge");

const modalOverlay = document.getElementById("modalOverlay");
const drawerOverlay = document.getElementById("drawerOverlay");
const cartBadge = document.getElementById("cartBadge");
const cartItems = document.getElementById("cartItems");
const cartEmpty = document.getElementById("cartEmpty");
const cartFooter = document.getElementById("cartFooter");
const cartSubtotal = document.getElementById("cartSubtotal");
const cartShipping = document.getElementById("cartShipping");
const cartTotal = document.getElementById("cartTotal");
const cartMethodTitle = document.getElementById("cartMethodTitle");
const cartMethodDetail = document.getElementById("cartMethodDetail");
const checkoutFeedback = document.getElementById("checkoutFeedback");
const customerName = document.getElementById("customerName");
const customerPhone = document.getElementById("customerPhone");
const cartAddressGroup = document.getElementById("cartAddressGroup");
const cartDeliveryAddress = document.getElementById("cartDeliveryAddress");
const orderNotes = document.getElementById("orderNotes");
const paymentMethod = document.getElementById("paymentMethod");
const paymentInfoBox = document.getElementById("paymentInfoBox");
const deliveryNote = document.getElementById("deliveryNote");
const storeStatusBadge = document.getElementById("storeStatusBadge");
const mobileCartBar = document.getElementById("mobileCartBar");
const mobileCartCount = document.getElementById("mobileCartCount");
const mobileCartTotal = document.getElementById("mobileCartTotal");

const WHATSAPP_NUMBER = "6281234567890"; // Ganti dengan nomor WA asli Anda

// Menampilkan informasi sesuai metode pembayaran yang dipilih
function updatePaymentInfo() {
  const method = paymentMethod.value;
  if (method === "Transfer Bank") {
    paymentInfoBox.innerHTML =
      "<strong>🏦 Transfer Bank:</strong><br>BCA: 1234567890 (a.n. Warteg Bahari)<br>Mandiri: 9876543210 (a.n. Warteg Bahari)<br>Kirim bukti transfer di WhatsApp.";
  } else if (method === "QRIS") {
    paymentInfoBox.innerHTML =
      "<strong>📱 QRIS:</strong><br>Kode QR akan dikirimkan melalui WhatsApp setelah Anda menekan tombol kirim pesanan.";
  } else {
    paymentInfoBox.innerHTML =
      "<strong>💵 COD / Tunai:</strong><br>Siapkan uang tunai pas saat makanan tiba atau saat diambil di toko.";
  }
}

paymentMethod.addEventListener("change", updatePaymentInfo);

// Fungsi Utilitas
function updateStoreStatus() {
  const hour = new Date().getHours();
  const isOpen = hour >= 7 && hour < 21;
  storeStatusBadge.textContent = isOpen
    ? "🟢 Sedang Buka"
    : "🔴 Sedang Tutup (Buka 07.00 WIB)";
  storeStatusBadge.className = `store-status ${isOpen ? "open" : "closed"}`;
}

function formatRupiah(num) {
  return new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    minimumFractionDigits: 0,
  }).format(num);
}

function populateCategories() {
  categoryFilter.innerHTML = `<option value="all">Semua Kategori</option>`;
  const source =
    currentTab === "minuman"
      ? menuItems.filter((item) => item.category === "Minuman")
      : menuItems.filter((item) => item.category !== "Minuman");
  const categories = [...new Set(source.map((item) => item.category))].sort();
  categories.forEach((cat) => {
    const opt = document.createElement("option");
    opt.value = cat;
    opt.textContent = cat;
    categoryFilter.appendChild(opt);
  });
}

function switchTab(tab) {
  currentTab = tab;
  currentPage = 1;
  currentCategory = "all";
  currentSearch = "";
  searchInput.value = "";
  btnTabMakanan.classList.toggle("active", tab === "makanan");
  btnTabMinuman.classList.toggle("active", tab === "minuman");
  populateCategories();
  categoryFilter.value = "all";
  renderMenu();
}

btnTabMakanan.addEventListener("click", () => switchTab("makanan"));
btnTabMinuman.addEventListener("click", () => switchTab("minuman"));

function getFilteredMenu() {
  let list = menuItems.filter((item) => {
    const matchTab =
      currentTab === "minuman"
        ? item.category === "Minuman"
        : item.category !== "Minuman";
    const matchCat =
      currentCategory === "all" || item.category === currentCategory;
    const q = currentSearch.toLowerCase();
    const matchSearch =
      item.name.toLowerCase().includes(q) ||
      item.description.toLowerCase().includes(q) ||
      item.category.toLowerCase().includes(q);
    return matchTab && matchCat && matchSearch;
  });

  if (currentSort === "asc") list.sort((a, b) => a.price - b.price);
  if (currentSort === "desc") list.sort((a, b) => b.price - a.price);
  return list;
}

// Render Menu & Pagination
function renderMenu() {
  const data = getFilteredMenu();
  const totalItems = data.length;
  const totalPages = Math.ceil(totalItems / ITEMS_PER_PAGE) || 1;
  if (currentPage > totalPages) currentPage = totalPages;

  const start = (currentPage - 1) * ITEMS_PER_PAGE;
  const end = start + ITEMS_PER_PAGE;
  const pageItems = data.slice(start, end);

  const isFiltered =
    currentCategory !== "all" ||
    currentSearch !== "" ||
    currentSort !== "default";
  resetBtn.style.display = isFiltered ? "inline-block" : "none";

  menuGrid.innerHTML = "";
  if (totalItems === 0) {
    emptyState.style.display = "block";
    resultInfo.textContent = "Menampilkan 0 menu";
    paginationEl.innerHTML = "";
    return;
  }

  emptyState.style.display = "none";
  resultInfo.textContent = `Menampilkan ${start + 1}–${Math.min(end, totalItems)} dari ${totalItems} menu (Halaman ${currentPage} dari ${totalPages})`;

  pageItems.forEach((item) => {
    const fallback = `https://placehold.co/600x400/15803d/ffffff?text=${encodeURIComponent(item.name)}`;
    const card = document.createElement("article");
    card.className = "card";
    card.innerHTML = `
                    <div class="card-img-wrap">
                        <img src="${item.image}" alt="${item.name}" loading="lazy" onerror="this.onerror=null;this.src='${fallback}';">
                    </div>
                    <div class="card-body">
                        <div class="badges">
                            <span class="badge-cat">${item.category}</span>
                            <span class="badge-shelf">⏱ ${item.shelfLife}</span>
                        </div>
                        <h3 class="card-title">${item.name}</h3>
                        <p class="card-desc">${item.description}</p>
                        <div class="card-footer">
                            <div>
                                <span class="price-label">Harga</span>
                                <span class="price-value">${formatRupiah(item.price)}</span>
                            </div>
                            <div class="card-actions">
                                <button type="button" class="btn-outline btn-detail">Detail</button>
                                <button type="button" class="btn-primary btn-add">+ Pesan</button>
                            </div>
                        </div>
                    </div>
                `;
    card
      .querySelector(".btn-detail")
      .addEventListener("click", () => openModal(item, fallback));
    card.querySelector(".btn-add").addEventListener("click", (e) => {
      addToCart(item);
      const btn = e.currentTarget;
      btn.textContent = "✓";
      setTimeout(() => {
        btn.textContent = "+ Pesan";
      }, 700);
    });
    menuGrid.appendChild(card);
  });

  renderPagination(totalPages);
}

function renderPagination(totalPages) {
  paginationEl.innerHTML = "";
  if (totalPages <= 1) return;

  const createBtn = (label, page, disabled, active) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = `page-btn ${active ? "active" : ""}`;
    btn.textContent = label;
    btn.disabled = disabled;
    btn.addEventListener("click", () => {
      currentPage = page;
      renderMenu();
      document.getElementById("katalog").scrollIntoView({ behavior: "smooth" });
    });
    return btn;
  };

  paginationEl.appendChild(
    createBtn("« Prev", currentPage - 1, currentPage === 1, false),
  );
  for (let i = 1; i <= totalPages; i++) {
    paginationEl.appendChild(createBtn(i, i, false, i === currentPage));
  }
  paginationEl.appendChild(
    createBtn("Next »", currentPage + 1, currentPage === totalPages, false),
  );
}

// Metode Pengiriman
function updateMethodUI() {
  const isDelivery = orderMethod === "delivery";
  btnDelivery.classList.toggle("active", isDelivery);
  btnPickup.classList.toggle("active", !isDelivery);
  deliveryBox.style.display = isDelivery ? "block" : "none";
  pickupBox.style.display = isDelivery ? "none" : "block";
  cartAddressGroup.style.display = isDelivery ? "block" : "none";
  activeMethodBadge.textContent = isDelivery ? "Pengiriman" : "Ambil di Toko";
  cartMethodTitle.textContent = isDelivery
    ? "🛵 Pengiriman ke Lokasi"
    : "🏪 Ambil di Toko (Gratis Ongkir)";
  const currentAddr = deliveryAddress.value.trim();
  cartDeliveryAddress.value = currentAddr;
  cartMethodDetail.textContent = isDelivery
    ? currentAddr || "Alamat belum diisi"
    : "Warteg Bahari Express - Jl. Raya Kalimalang No. 88, Bekasi Barat";
  renderCart();
}

btnDelivery.addEventListener("click", () => {
  orderMethod = "delivery";
  updateMethodUI();
});
btnPickup.addEventListener("click", () => {
  orderMethod = "pickup";
  updateMethodUI();
});
deliveryAddress.addEventListener("input", () => {
  const val = deliveryAddress.value.trim();
  cartDeliveryAddress.value = val;
  if (orderMethod === "delivery") {
    cartMethodDetail.textContent = val || "Alamat belum diisi";
  }
});
cartDeliveryAddress.addEventListener("input", () => {
  const val = cartDeliveryAddress.value.trim();
  deliveryAddress.value = val;
  if (orderMethod === "delivery") {
    cartMethodDetail.textContent = val || "Alamat belum diisi";
  }
});

// Modal Detail
function openModal(item, fallback) {
  activeModalItem = item;
  const img = document.getElementById("modalImg");
  img.src = item.image;
  img.alt = item.name;
  img.onerror = () => {
    img.src = fallback;
  };
  document.getElementById("modalCategory").textContent = item.category;
  document.getElementById("modalName").textContent = item.name;
  document.getElementById("modalPrice").textContent = formatRupiah(item.price);
  document.getElementById("modalDesc").textContent = item.description;
  document.getElementById("modalShelfLife").textContent = item.shelfLife;
  document.getElementById("modalToast").style.display = "none";
  modalOverlay.classList.add("open");
}

document
  .getElementById("closeModalBtn")
  .addEventListener("click", () => modalOverlay.classList.remove("open"));
modalOverlay.addEventListener("click", (e) => {
  if (e.target === modalOverlay) modalOverlay.classList.remove("open");
});
document.getElementById("modalAddBtn").addEventListener("click", () => {
  if (activeModalItem) addToCart(activeModalItem);
  document.getElementById("modalToast").style.display = "block";
});

// Keranjang Belanja
function saveCart() {
  localStorage.setItem("warteg_vanilla_cart", JSON.stringify(cart));
}

function addToCart(item) {
  const found = cart.find((c) => c.name === item.name);
  if (found) found.qty += 1;
  else cart.push({ ...item, qty: 1 });
  saveCart();
  renderCart();
}

function updateQty(name, delta) {
  const idx = cart.findIndex((c) => c.name === name);
  if (idx === -1) return;
  cart[idx].qty += delta;
  if (cart[idx].qty <= 0) cart.splice(idx, 1);
  saveCart();
  renderCart();
}

function removeItem(name) {
  cart = cart.filter((c) => c.name !== name);
  saveCart();
  renderCart();
}

function renderCart() {
  const totalQty = cart.reduce((sum, item) => sum + item.qty, 0);
  const subtotal = cart.reduce((sum, item) => sum + item.price * item.qty, 0);
  const shipping =
    orderMethod === "delivery" && cart.length > 0 ? DELIVERY_FEE : 0;

  cartBadge.textContent = totalQty;
  cartSubtotal.textContent = formatRupiah(subtotal);
  cartShipping.textContent =
    shipping === 0 ? "Gratis (Rp 0)" : formatRupiah(shipping);
  cartTotal.textContent = formatRupiah(subtotal + shipping);
  mobileCartCount.textContent = `${totalQty} item di pesanan`;
  mobileCartTotal.textContent = `${formatRupiah(subtotal + shipping)} →`;
  mobileCartBar.style.display = totalQty > 0 ? "flex" : "none";
  checkoutFeedback.style.display = "none";

  if (cart.length === 0) {
    cartItems.innerHTML = "";
    cartItems.style.display = "none";
    cartEmpty.style.display = "block";
    cartFooter.style.display = "none";
    return;
  }

  cartItems.style.display = "block";
  cartEmpty.style.display = "none";
  cartFooter.style.display = "block";
  cartItems.innerHTML = "";

  cart.forEach((item) => {
    const fallback = `https://placehold.co/150x150/15803d/ffffff?text=${encodeURIComponent(item.name)}`;
    const el = document.createElement("div");
    el.className = "cart-item";
    el.innerHTML = `
                    <img src="${item.image}" alt="${item.name}" onerror="this.onerror=null;this.src='${fallback}';">
                    <div class="cart-item-info">
                        <div class="cart-item-name">${item.name}</div>
                        <div class="cart-item-shelf">⏱ ${item.shelfLife}</div>
                        <div class="cart-item-price">${formatRupiah(item.price)}</div>
                        <div class="qty-controls">
                            <div class="qty-group">
                                <button type="button" class="qty-btn btn-minus">-</button>
                                <span class="qty-num">${item.qty}</span>
                                <button type="button" class="qty-btn btn-plus">+</button>
                            </div>
                            <button type="button" class="remove-btn">Hapus</button>
                        </div>
                    </div>
                `;
    el.querySelector(".btn-minus").addEventListener("click", () =>
      updateQty(item.name, -1),
    );
    el.querySelector(".btn-plus").addEventListener("click", () =>
      updateQty(item.name, 1),
    );
    el.querySelector(".remove-btn").addEventListener("click", () =>
      removeItem(item.name),
    );
    cartItems.appendChild(el);
  });
}

document
  .getElementById("openCartBtn")
  .addEventListener("click", () => drawerOverlay.classList.add("open"));
mobileCartBar.addEventListener("click", () =>
  drawerOverlay.classList.add("open"),
);
document
  .getElementById("closeCartBtn")
  .addEventListener("click", () => drawerOverlay.classList.remove("open"));
drawerOverlay.addEventListener("click", (e) => {
  if (e.target === drawerOverlay) drawerOverlay.classList.remove("open");
});
document.getElementById("clearCartBtn").addEventListener("click", () => {
  cart = [];
  saveCart();
  renderCart();
});
document.getElementById("checkoutBtn").addEventListener("click", () => {
  if (cart.length === 0) return;

  const subtotal = cart.reduce((sum, item) => sum + item.price * item.qty, 0);
  const shipping = orderMethod === "delivery" ? DELIVERY_FEE : 0;
  const total = subtotal + shipping;
  const isDelivery = orderMethod === "delivery";

  let msg = `Halo *Warteg Bahari Express*, saya ingin memesan:\n\n`;
  const namaPemesan = customerName.value.trim();
  const hpPemesan = customerPhone.value.trim();
  if (namaPemesan) msg += `*Nama Pemesan:* ${namaPemesan}\n`;
  if (hpPemesan) msg += `*No. HP/WA:* ${hpPemesan}\n`;
  cart.forEach((item, idx) => {
    msg += `${idx + 1}. ${item.name} (${item.qty}x) - ${formatRupiah(item.price * item.qty)}\n`;
  });
  msg += `\n*Metode:* ${isDelivery ? "Kirim ke Lokasi" : "Ambil di Toko (Gratis Ongkir)"}`;
  if (isDelivery) {
    const alamatFinal = (
      cartDeliveryAddress.value || deliveryAddress.value
    ).trim();
    msg += `\n*Alamat:* ${alamatFinal || "Belum diisi"}`;
    if (deliveryNote.value.trim())
      msg += `\n*Patokan:* ${deliveryNote.value.trim()}`;
  }
  if (orderNotes.value.trim()) msg += `\n*Catatan:* ${orderNotes.value.trim()}`;
  msg += `\n*Pembayaran:* ${paymentMethod.value}`;
  msg += `\n*Subtotal:* ${formatRupiah(subtotal)}`;
  msg += `\n*Ongkir:* ${shipping === 0 ? "Gratis" : formatRupiah(shipping)}`;
  msg += `\n*Total Pembayaran:* ${formatRupiah(total)}`;

  const waUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(msg)}`;
  window.open(waUrl, "_blank", "noopener,noreferrer");

  checkoutFeedback.textContent =
    "Rincian pesanan siap dikirim melalui WhatsApp!";
  checkoutFeedback.style.display = "block";
});

// Event Filter & Pencarian
searchInput.addEventListener("input", (e) => {
  currentSearch = e.target.value.trim();
  currentPage = 1;
  renderMenu();
});
categoryFilter.addEventListener("change", (e) => {
  currentCategory = e.target.value;
  currentPage = 1;
  renderMenu();
});
sortSelect.addEventListener("change", (e) => {
  currentSort = e.target.value;
  currentPage = 1;
  renderMenu();
});
resetBtn.addEventListener("click", () => {
  currentSearch = "";
  currentCategory = "all";
  currentSort = "default";
  currentPage = 1;
  searchInput.value = "";
  categoryFilter.value = "all";
  sortSelect.value = "default";
  renderMenu();
});

// Inisialisasi
updateStoreStatus();
updatePaymentInfo();
populateCategories();
updateMethodUI();
renderMenu();
