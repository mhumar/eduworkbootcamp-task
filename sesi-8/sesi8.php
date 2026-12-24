<?php
// =====================================================================
// 1. KONEKSI PHP KE DATABASE MYSQL (db_ecommerce_sesi6)
// =====================================================================
$host     = "localhost";
$username = "root";
$password = "";
$database = "db_ecommerce_sesi6";

$conn = new mysqli($host, $username, $password, $database);

// Cek apakah koneksi berhasil
if ($conn->connect_error) {
    die("Koneksi ke database gagal: " . htmlspecialchars($conn->connect_error));
}

// Pastikan karakter set UTF-8
$conn->set_charset("utf8mb4");

// =====================================================================
// AMBIL DAFTAR KATEGORI UNTUK MENU FILTER
// =====================================================================
$categories = [];
$catResult  = $conn->query("SELECT id, name FROM category ORDER BY name ASC");
if ($catResult && $catResult->num_rows > 0) {
    while ($catRow = $catResult->fetch_assoc()) {
        $categories[] = $catRow;
    }
}

// =====================================================================
// 3. FILTER PRODUK BERDASARKAN KATEGORI (QUERY DINAMIS + PREPARED STMT)
// =====================================================================
$selectedCategoryId = isset($_GET['category']) ? (int)$_GET['category'] : 0;
$searchKeyword      = trim($_GET['q'] ?? '');

$sql = "
    SELECT
        p.id,
        p.name,
        p.description,
        p.image,
        p.price,
        p.quantity,
        p.category_id,
        c.name AS category_name
    FROM products p
    INNER JOIN category c ON p.category_id = c.id
    WHERE 1=1
";

$params = [];
$types  = "";

// Jika kategori dipilih (bukan "Semua")
if ($selectedCategoryId > 0) {
    $sql     .= " AND p.category_id = ?";
    $params[] = $selectedCategoryId;
    $types   .= "i";
}

// Tambahan opsional: filter pencarian kata kunci
if ($searchKeyword !== "") {
    $like     = "%" . $searchKeyword . "%";
    $sql     .= " AND (p.name LIKE ? OR p.description LIKE ?)";
    $params[] = $like;
    $params[] = $like;
    $types   .= "ss";
}

$sql .= " ORDER BY p.id ASC";

$stmt = $conn->prepare($sql);
if (!$stmt) {
    die("Gagal menyiapkan query: " . htmlspecialchars($conn->error));
}

if (!empty($params)) {
    $stmt->bind_param($types, ...$params);
}

$stmt->execute();
$result = $stmt->get_result();

$products = [];
while ($row = $result->fetch_assoc()) {
    $products[] = $row;
}

$stmt->close();

// Cari nama kategori aktif untuk ditampilkan di header hasil
$activeCategoryName = "Semua Kategori";
if ($selectedCategoryId > 0) {
    foreach ($categories as $cat) {
        if ((int)$cat['id'] === $selectedCategoryId) {
            $activeCategoryName = $cat['name'];
            break;
        }
    }
}

$conn->close();
?>
<!DOCTYPE html>
<html lang="id">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Katalog Produk - E-Commerce PHP & MySQL</title>
    <style>
        :root {
            --primary: #2563eb;
            --primary-hover: #1d4ed8;
            --bg: #f3f4f6;
            --surface: #ffffff;
            --text: #111827;
            --muted: #6b7280;
            --border: #e5e7eb;
            --radius: 12px;
        }

        * {
            box-sizing: border-box;
            margin: 0;
            padding: 0;
        }

        body {
            font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
            background-color: var(--bg);
            color: var(--text);
            line-height: 1.5;
        }

        /* Navbar */
        .navbar {
            background-color: #111827;
            color: #ffffff;
            padding: 16px 24px;
            box-shadow: 0 2px 10px rgba(0, 0, 0, 0.12);
        }

        .navbar-inner {
            max-width: 1140px;
            margin: 0 auto;
            display: flex;
            align-items: center;
            justify-content: space-between;
            gap: 16px;
            flex-wrap: wrap;
        }

        .brand {
            font-size: 1.2rem;
            font-weight: 700;
            color: #ffffff;
            text-decoration: none;
        }

        .nav-link {
            color: #e5e7eb;
            text-decoration: none;
            font-size: 0.9rem;
            background: rgba(255, 255, 255, 0.1);
            padding: 8px 14px;
            border-radius: 8px;
        }

        .nav-link:hover {
            background: rgba(255, 255, 255, 0.2);
        }

        /* Container */
        .container {
            max-width: 1140px;
            margin: 28px auto;
            padding: 0 16px 40px;
        }

        .page-header {
            margin-bottom: 20px;
        }

        .page-header h1 {
            font-size: 1.65rem;
            margin-bottom: 4px;
        }

        .page-header p {
            color: var(--muted);
            font-size: 0.92rem;
        }

        /* Toolbar Filter */
        .filter-card {
            background: var(--surface);
            border: 1px solid var(--border);
            border-radius: var(--radius);
            padding: 18px;
            margin-bottom: 24px;
            box-shadow: 0 4px 12px rgba(0, 0, 0, 0.04);
        }

        .filter-form {
            display: flex;
            flex-wrap: wrap;
            gap: 12px;
            align-items: center;
            margin-bottom: 14px;
        }

        .filter-form input,
        .filter-form select {
            padding: 10px 12px;
            border: 1px solid #d1d5db;
            border-radius: 8px;
            font-size: 0.9rem;
            font-family: inherit;
            background: #ffffff;
        }

        .filter-form input {
            flex: 1;
            min-width: 220px;
        }

        .filter-form select {
            min-width: 200px;
        }

        .btn {
            padding: 10px 18px;
            border: none;
            border-radius: 8px;
            font-size: 0.9rem;
            font-weight: 600;
            cursor: pointer;
            text-decoration: none;
            display: inline-block;
        }

        .btn-primary {
            background: var(--primary);
            color: #ffffff;
        }

        .btn-primary:hover {
            background: var(--primary-hover);
        }

        .btn-reset {
            background: #e5e7eb;
            color: #374151;
        }

        .category-pills {
            display: flex;
            flex-wrap: wrap;
            gap: 8px;
        }

        .pill {
            text-decoration: none;
            font-size: 0.82rem;
            font-weight: 600;
            padding: 6px 14px;
            border-radius: 999px;
            background: #f3f4f6;
            color: #374151;
            border: 1px solid var(--border);
            transition: all 0.2s;
        }

        .pill:hover {
            border-color: var(--primary);
            color: var(--primary);
        }

        .pill.active {
            background: var(--primary);
            color: #ffffff;
            border-color: var(--primary);
        }

        .result-info {
            font-size: 0.88rem;
            color: var(--muted);
            margin-bottom: 16px;
        }

        /* Grid Produk */
        .product-grid {
            display: grid;
            grid-template-columns: repeat(auto-fill, minmax(260px, 1fr));
            gap: 20px;
        }

        .card {
            background: var(--surface);
            border: 1px solid var(--border);
            border-radius: var(--radius);
            overflow: hidden;
            display: flex;
            flex-direction: column;
            box-shadow: 0 4px 12px rgba(0, 0, 0, 0.04);
            transition: transform 0.2s ease, box-shadow 0.2s ease;
        }

        .card:hover {
            transform: translateY(-4px);
            box-shadow: 0 10px 22px rgba(0, 0, 0, 0.08);
        }

        .card-img {
            width: 100%;
            height: 185px;
            object-fit: cover;
            background: #e5e7eb;
        }

        .card-body {
            padding: 16px;
            display: flex;
            flex-direction: column;
            flex: 1;
        }

        .badge {
            align-self: flex-start;
            font-size: 0.72rem;
            font-weight: 700;
            text-transform: uppercase;
            letter-spacing: 0.04em;
            background: #dbeafe;
            color: #1e40af;
            padding: 4px 10px;
            border-radius: 999px;
            margin-bottom: 8px;
        }

        .card-title {
            font-size: 1.05rem;
            font-weight: 700;
            margin-bottom: 6px;
            color: var(--text);
        }

        .card-desc {
            font-size: 0.85rem;
            color: var(--muted);
            margin-bottom: 14px;
            flex: 1;
        }

        .card-footer {
            display: flex;
            justify-content: space-between;
            align-items: center;
            padding-top: 12px;
            border-top: 1px solid var(--border);
        }

        .price {
            font-size: 1.02rem;
            font-weight: 700;
            color: var(--primary);
        }

        .stock {
            font-size: 0.78rem;
            color: var(--muted);
        }

        .empty-state {
            background: var(--surface);
            border: 1px dashed #cbd5e1;
            border-radius: var(--radius);
            padding: 48px 20px;
            text-align: center;
            color: var(--muted);
        }
    </style>
</head>
<body>

    <nav class="navbar">
        <div class="navbar-inner">
            <a href="katalog_produk.php" class="brand">Toko Online — db_ecommerce_sesi6</a>
            <a href="tambah_produk.php" class="nav-link">+ Tambah Produk</a>
        </div>
    </nav>

    <main class="container">
        <div class="page-header">
            <h1>Katalog Produk</h1>
            <p>Menampilkan data langsung dari database MySQL menggunakan PHP dan filter kategori.</p>
        </div>

        <!-- PANEL FILTER KATEGORI & PENCARIAN -->
        <section class="filter-card">
            <form method="GET" action="" class="filter-form">
                <input
                    type="text"
                    name="q"
                    placeholder="Cari nama atau deskripsi produk..."
                    value="<?= htmlspecialchars($searchKeyword) ?>"
                >

                <select name="category" onchange="this.form.submit()">
                    <option value="0">Semua Kategori</option>
                    <?php foreach ($categories as $cat): ?>
                        <option
                            value="<?= (int)$cat['id'] ?>"
                            <?= $selectedCategoryId === (int)$cat['id'] ? 'selected' : '' ?>
                        >
                            <?= htmlspecialchars($cat['name']) ?>
                        </option>
                    <?php endforeach; ?>
                </select>

                <button type="submit" class="btn btn-primary">Terapkan Filter</button>

                <?php if ($selectedCategoryId > 0 || $searchKeyword !== ""): ?>
                    <a href="katalog_produk.php" class="btn btn-reset">Reset</a>
                <?php endif; ?>
            </form>

            <!-- Tombol Pill Kategori (Alternatif Klik Cepat) -->
            <div class="category-pills">
                <a
                    href="katalog_produk.php<?= $searchKeyword !== '' ? '?q=' . urlencode($searchKeyword) : '' ?>"
                    class="pill <?= $selectedCategoryId === 0 ? 'active' : '' ?>"
                >
                    Semua
                </a>
                <?php foreach ($categories as $cat): ?>
                    <?php
                        $queryArr = ['category' => (int)$cat['id']];
                        if ($searchKeyword !== '') {
                            $queryArr['q'] = $searchKeyword;
                        }
                        $pillUrl = 'katalog_produk.php?' . http_build_query($queryArr);
                    ?>
                    <a
                        href="<?= htmlspecialchars($pillUrl) ?>"
                        class="pill <?= $selectedCategoryId === (int)$cat['id'] ? 'active' : '' ?>"
                    >
                        <?= htmlspecialchars($cat['name']) ?>
                    </a>
                <?php endforeach; ?>
            </div>
        </section>

        <div class="result-info">
            Menampilkan <strong><?= count($products) ?></strong> produk pada kategori
            <strong><?= htmlspecialchars($activeCategoryName) ?></strong>
            <?php if ($searchKeyword !== ""): ?>
                dengan kata kunci "<strong><?= htmlspecialchars($searchKeyword) ?></strong>"
            <?php endif; ?>.
        </div>

        <!-- ===============================================================
2. TAMPILKAN DATA PRODUK MENGGUNAKAN LOOPING PHP (foreach)
=============================================================== -->
        <?php if (!empty($products)): ?>
            <section class="product-grid">
                <?php foreach ($products as $product): ?>
                    <?php
                        $fallbackImg = 'https://placehold.co/400x260/e5e7eb/374151?text=' . urlencode($product['name']);
                    ?>
                    <article class="card">
                        <img
                            src="<?= htmlspecialchars($product['image']) ?>"
                            alt="<?= htmlspecialchars($product['name']) ?>"
                            class="card-img"
                            onerror="this.onerror=null;this.src='<?= htmlspecialchars($fallbackImg) ?>';"
                        >
                        <div class="card-body">
                            <span class="badge"><?= htmlspecialchars($product['category_name']) ?></span>
                            <h2 class="card-title"><?= htmlspecialchars($product['name']) ?></h2>
                            <p class="card-desc"><?= htmlspecialchars($product['description']) ?></p>
                            <div class="card-footer">
                                <span class="price">Rp <?= number_format((float)$product['price'], 0, ',', '.') ?></span>
                                <span class="stock">Stok: <?= (int)$product['quantity'] ?></span>
                            </div>
                        </div>
                    </article>
                <?php endforeach; ?>
            </section>
        <?php else: ?>
            <div class="empty-state">
                <h3>Produk tidak ditemukan</h3>
                <p>Belum ada produk untuk kategori atau kata kunci yang dipilih.</p>
            </div>
        <?php endif; ?>
    </main>

</body>
</html>