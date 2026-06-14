USE sig_futsal_kendari;

CREATE TABLE IF NOT EXISTS lapangan_futsal (
  id INT AUTO_INCREMENT PRIMARY KEY,
  nama VARCHAR(150) NOT NULL,
  alamat TEXT NOT NULL,
  latitude DECIMAL(10, 8) NOT NULL,
  longitude DECIMAL(11, 8) NOT NULL,
  harga_sewa INT NOT NULL,
  fasilitas TEXT,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

INSERT INTO lapangan_futsal (nama, alamat, latitude, longitude, harga_sewa, fasilitas) VALUES
('Lapangan Futsal Kendari Sport Center', 'Jl. Ahmad Yani No. 45, Kendari', -3.97220000, 122.51490000, 150000, 'Parkir, Locker, Kantin'),
('Gor Futsal Anduonohu', 'Jl. Anduonohu, Kendari', -3.96540000, 122.52830000, 120000, 'Parkir, Ruang Ganti'),
('Lapangan Futsal BTN Kendari', 'Perumahan BTN, Kendari', -3.98150000, 122.50720000, 100000, 'Parkir, Pencahayaan Malam'),
('Futsal Arena Poasi', 'Jl. Poasi, Kendari', -3.95870000, 122.51980000, 130000, 'Parkir, Kantin, WiFi');
