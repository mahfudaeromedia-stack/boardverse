export type Deck='chance'|'fund';
export type Card={title:string;text:string;icon:string;effect:string;amount?:number};
const c=(title:string,text:string,icon:string,effect:string,amount?:number):Card=>({title,text,icon,effect,amount});
export const cards:Record<Deck,Card[]>={chance:[
c('Perjalanan bisnis','Anda diundang menghadiri pertemuan bisnis. Berangkat menuju pusat kota.','briefcase','city'),
c('Awal baru','Kesempatan baru menanti. Kembali ke MULAI dan terima pendapatan satu putaran.','flag','start'),
c('Perjalanan dinas','Anda mendapat tugas ke luar kota. Menuju fasilitas transportasi terdekat.','train','transport'),
c('Kunjungan fasilitas','Anda diminta meninjau layanan publik. Menuju utilitas terdekat.','bolt','utility'),
c('Salah arah','Anda salah mengambil jalan. Mundur tiga petak.','arrow','back'),
c('Akses bebas','Anda mendapat izin perjalanan khusus. Pilih petak tujuan.','compass','free'),
c('Keuntungan usaha','Usaha Anda berkembang dan menghasilkan keuntungan tambahan.','briefcase','cash',150),
c('Hadiah investasi','Investasi Anda membuahkan hasil.','chart','cash',100),
c('Kontrak baru','Anda memenangkan kontrak bisnis baru.','contract','cash',200),
c('Pelanggaran lalu lintas','Anda telah melanggar peraturan lalu lintas. Bayar denda.','car','cash',-50),
c('Biaya perjalanan','Perjalanan dinas memerlukan biaya tambahan.','train','cash',-40),
c('Kerugian usaha','Usaha Anda mengalami kerugian. Bayar biaya operasional.','chart','cash',-100),
c('Renovasi','Anda memperoleh diskon 50% untuk pembangunan berikutnya.','house','discount'),
c('Pemeriksaan bangunan','Bayar biaya pemeriksaan 25 per rumah dan 100 per hotel.','house','inspection'),
c('Pelanggaran hukum','Anda dinyatakan melakukan pelanggaran hukum. Masuk penjara tanpa menerima pendapatan MULAI.','jail','jail'),
c('Bebas penjara','Simpan kartu ini untuk keluar dari penjara atau tukarkan dengan uang.','key','release',50)
],fund:[
c('Bunga tabungan','Bank memberikan bunga atas tabungan Anda.','bank','cash',100),
c('Pengembalian pajak','Anda menerima pengembalian kelebihan pembayaran pajak.','receipt','cash',50),
c('Warisan','Anda menerima warisan dari keluarga.','gift','cash',200),
c('Bonus tahunan','Anda menerima bonus atas hasil kerja yang baik.','gift','cash',150),
c('Hadiah perlombaan','Anda memenangkan sebuah perlombaan.','trophy','cash',75),
c('Pendapatan tambahan','Kegiatan sampingan memberikan pendapatan tambahan.','wallet','cash',50),
c('Klaim asuransi','Klaim asuransi Anda telah disetujui.','shield','cash',100),
c('Ulang tahun','Hari ini ulang tahun Anda. Setiap pemain lain memberi 20.','gift','birthday',20),
c('Biaya pengobatan','Anda menjalani perawatan di rumah sakit. Bayar biaya pengobatan.','hospital','cash',-50),
c('Biaya pendidikan','Bayar biaya pendidikan keluarga.','book','cash',-75),
c('Kewajiban pajak','Anda harus melunasi kewajiban pajak.','receipt','cash',-80),
c('Perbaikan kendaraan','Kendaraan Anda memerlukan perbaikan.','car','cash',-40),
c('Biaya administrasi','Bayar biaya pengurusan dokumen.','contract','cash',-30),
c('Sumbangan','Anda memberikan sumbangan untuk kegiatan sosial.','heart','cash',-25),
c('Pemeliharaan properti','Bayar biaya pemeliharaan 20 per rumah dan 80 per hotel.','house','maintenance'),
c('Bebas penjara','Simpan kartu ini untuk keluar dari penjara atau tukarkan dengan uang.','key','release',50)
]};
