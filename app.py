<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Flow Cash ID</title>
  <link rel="stylesheet" href="style.css">
</head>
<body>

  <div class="container">
    <h2>Flow Cash ID</h2>
    <form id="form">
      <input type="text" name="desc" placeholder="Deskripsi Transaksi" required>
      <input type="number" name="amount" placeholder="Jumlah (Rp)" required>
      <button type="submit">Tambah Transaksi</button>
    </form>

    <h3>Daftar Transaksi</h3>
    <ul id="transactions"></ul>

    <button class="reset-btn" onclick="resetData()">Reset Semua</button>
  </div>

  <script src="main.js"></script>
</body>
</html>
