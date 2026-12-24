<?php
// =====================================================================
// 1. TUGAS DASAR PHP: DEKLARASI VARIABEL, OPERATOR, DAN IF-ELSE
// =====================================================================

// Deklarasi variabel untuk menampung nilai form & pesan status
$nama      = "";
$harga     = "";
$deskripsi = "";
$errors    = [];
$success   = "";
$kategori_harga = "";

// Cek apakah form sudah dikirim dengan metode POST
if ($_SERVER["REQUEST_METHOD"] === "POST") {
    // Ambil data dari form & bersihkan spasi berlebih
    $nama      = trim($_POST["nama"] ?? "");
    $harga     = trim($_POST["harga"] ?? "");
    $deskripsi = trim($_POST["deskripsi"] ?? "");

    // =================================================================
    // 3. TUGAS VALIDASI: PASTIKAN DATA TIDAK KOSONG SEBELUM DISIMPAN
    // =================================================================
    if ($nama === "") {
        $errors[] = "Nama produk wajib diisi.";
    }

    if ($harga === "") {
        $errors[] = "Harga produk wajib diisi.";
    } elseif (!is_numeric($harga) || (float)$harga <= 0) {
        // Penggunaan operator perbandingan (<=) dan logika (||)
        $errors[] = "Harga produk harus berupa angka lebih dari 0.";
    }

    if ($deskripsi === "") {
        $errors[] = "Deskripsi produk wajib diisi.";
    }

    // Jika tidak ada error validasi, proses data
    if (empty($errors)) {
        // Contoh penggunaan operator aritmatika (konversi ke angka)
        $harga_angka = (float)$harga;
        $pajak       = $harga_angka * 0.11;          // PPN 11%
        $harga_total = $harga_angka + $pajak;        // Operator penjumlahan

        // Contoh penggunaan if-else berdasarkan nominal harga
        if ($harga_angka >= 500000) {
            $kategori_harga = "Premium";
        } elseif ($harga_angka >= 100000) {
            $kategori_harga = "Menengah";
        } else {
            $kategori_harga = "Terjangkau";
        }

        // Pesan sukses (siap dilanjutkan ke query INSERT MySQL)
        $success = "Validasi berhasil! Data produk siap disimpan ke database.";

        /*
        // Contoh kode jika dihubungkan ke database MySQL (db_ecommerce_sesi6):
        $conn = new mysqli("localhost", "root", "", "db_ecommerce_sesi6");
        if ($conn->connect_error) {
            $errors[] = "Koneksi database gagal: " . $conn->connect_error;
        } else {
            $stmt = $conn->prepare(
                "INSERT INTO products (name, description, image, price, quantity, category_id)
                 VALUES (?, ?, 'img/default.jpg', ?, 10, 1)"
            );
            $stmt->bind_param("ssd", $nama, $deskripsi, $harga_angka);
            if ($stmt->execute()) {
                $success = "Produk berhasil disimpan ke database!";
                $nama = $harga = $deskripsi = ""; // Reset form
            } else {
                $errors[] = "Gagal menyimpan ke database: " . $stmt->error;
            }
            $stmt->close();
            $conn->close();
        }
        */
    }
}
?>
<!DOCTYPE html>
<html lang="id">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Tambah Produk - Tugas Dasar PHP</title>
    <style>
        * { box-sizing: border-box; margin: 0; padding: 0; }
        body {
            font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
            background: #f3f4f6;
            color: #1f2937;
            padding: 32px 16px;
        }
        .container {
            max-width: 560px;
            margin: 0 auto;
            background: #ffffff;
            padding: 28px;
            border-radius: 12px;
            box-shadow: 0 8px 24px rgba(0, 0, 0, 0.08);
        }
        h1 { font-size: 1.5rem; margin-bottom: 6px; color: #111827; }
        .subtitle { font-size: 0.9rem; color: #6b7280; margin-bottom: 20px; }
        .form-group { margin-bottom: 16px; }
        label { display: block; font-size: 0.88rem; font-weight: 600; margin-bottom: 6px; }
        input, textarea {
            width: 100%;
            padding: 10px 12px;
            border: 1px solid #d1d5db;
            border-radius: 8px;
            font-size: 0.92rem;
            font-family: inherit;
        }
        input:focus, textarea:focus {
            outline: none;
            border-color: #2563eb;
            box-shadow: 0 0 0 3px rgba(37, 99, 235, 0.15);
        }
        button {
            width: 100%;
            padding: 12px;
            background: #2563eb;
            color: #ffffff;
            border: none;
            border-radius: 8px;
            font-size: 0.95rem;
            font-weight: 600;
            cursor: pointer;
        }
        button:hover { background: #1d4ed8; }
        .alert {
            padding: 12px 16px;
            border-radius: 8px;
            margin-bottom: 18px;
            font-size: 0.88rem;
        }
        .alert-error { background: #fee2e2; color: #991b1b; border: 1px solid #fca5a5; }
        .alert-error ul { margin-left: 18px; margin-top: 4px; }
        .alert-success { background: #dcfce7; color: #166534; border: 1px solid #86efac; }
        .result-box {
            margin-top: 20px;
            padding: 16px;
            background: #f9fafb;
            border: 1px solid #e5e7eb;
            border-radius: 8px;
            font-size: 0.9rem;
        }
        .result-box h3 { font-size: 1rem; margin-bottom: 8px; }
        .result-box p { margin-bottom: 4px; }
    </style>
</head>
<body>
    <div class="container">
        <h1>Tambah Produk Baru</h1>
        <p class="subtitle">Form input produk dengan validasi sederhana menggunakan PHP.</p>

        <!-- Tampilkan pesan error jika validasi gagal -->
        <?php if (!empty($errors)): ?>
            <div class="alert alert-error">
                <strong>Periksa kembali input Anda:</strong>
                <ul>
                    <?php foreach ($errors as $err): ?>
                        <li><?= htmlspecialchars($err) ?></li>
                    <?php endforeach; ?>
                </ul>
            </div>
        <?php endif; ?>

        <!-- Tampilkan pesan sukses jika validasi lolos -->
        <?php if ($success !== ""): ?>
            <div class="alert alert-success">
                <?= htmlspecialchars($success) ?>
            </div>
        <?php endif; ?>

        <!-- 2. TUGAS FORM INPUT: NAMA, HARGA, DAN DESKRIPSI -->
        <form method="POST" action="">
            <div class="form-group">
                <label for="nama">Nama Produk</label>
                <input
                    type="text"
                    id="nama"
                    name="nama"
                    placeholder="Contoh: Mechanical Keyboard 75%"
                    value="<?= htmlspecialchars($nama) ?>"
                >
            </div>

            <div class="form-group">
                <label for="harga">Harga Produk (Rp)</label>
                <input
                    type="number"
                    id="harga"
                    name="harga"
                    placeholder="Contoh: 525000"
                    value="<?= htmlspecialchars($harga) ?>"
                >
            </div>

            <div class="form-group">
                <label for="deskripsi">Deskripsi Produk</label>
                <textarea
                    id="deskripsi"
                    name="deskripsi"
                    rows="4"
                    placeholder="Tuliskan spesifikasi atau deskripsi singkat produk..."
                ><?= htmlspecialchars($deskripsi) ?></textarea>
            </div>

            <button type="submit">Simpan Produk</button>
        </form>

        <!-- Ringkasan hasil pemrosesan PHP -->
        <?php if ($success !== ""): ?>
            <div class="result-box">
                <h3>Ringkasan Data yang Diproses</h3>
                <p><strong>Nama:</strong> <?= htmlspecialchars($nama) ?></p>
                <p><strong>Harga:</strong> Rp <?= number_format($harga_angka, 0, ',', '.') ?></p>
                <p><strong>PPN (11%):</strong> Rp <?= number_format($pajak, 0, ',', '.') ?></p>
                <p><strong>Total + PPN:</strong> Rp <?= number_format($harga_total, 0, ',', '.') ?></p>
                <p><strong>Kategori Harga:</strong> <?= htmlspecialchars($kategori_harga) ?></p>
                <p><strong>Deskripsi:</strong> <?= htmlspecialchars($deskripsi) ?></p>
            </div>
        <?php endif; ?>
    </div>
</body>
</html>