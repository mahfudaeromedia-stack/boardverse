export type Deck='chance'|'fund';
export type Card={title:string;text:string;icon:string;effect:string;amount?:number};
const c=(title:string,text:string,icon:string,effect:string,amount?:number):Card=>({title,text,icon,effect,amount});
export const cards:Record<Deck,Card[]>={chance:[
c('Perjalanan bisnis','Undangan istimewa dari calon mitra tiba di meja Anda pagi ini. Mereka ingin membahas peluang kerja sama yang bisa membuka babak baru bagi kerajaan properti Anda. Berangkat menuju pusat bisnis yang ditentukan.','briefcase','city'),
c('Awal baru','Pagi yang cerah membawa semangat baru untuk memulai perjalanan. Saatnya meninjau kembali rencana usaha dan mengisi kas sebelum menjelajahi kota. Kembali ke petak MULAI.','flag','start'),
c('Perjalanan dinas','Tiba-tiba kantor pusat meminta Anda menghadiri pertemuan di luar kota. Koper sudah siap dan jadwal keberangkatan tidak bisa ditunda. Segera menuju fasilitas transportasi berikutnya.','train','transport'),
c('Kunjungan fasilitas','Pemerintah kota mengundang Anda meninjau jaringan pelayanan umum yang baru diperbarui. Ini kesempatan mengenal infrastruktur yang mendukung pertumbuhan kota. Kunjungi utilitas berikutnya.','bolt','utility'),
c('Salah arah','Anda terlalu asyik melihat deretan properti baru sampai melewatkan persimpangan. Peta menunjukkan Anda telah salah jalur! Putar arah dan mundur tiga petak.','arrow','back'),
c('Akses bebas','Sebuah izin perjalanan khusus memberi Anda akses ke seluruh kawasan tanpa terikat rute biasa. Pertimbangkan tujuan yang paling menguntungkan bagi portofolio Anda. Pilih petak tujuan.','compass','free'),
c('Keuntungan usaha','Kabar menggembirakan datang dari kantor: pelanggan terus berdatangan dan laporan penjualan melampaui target. Hasil kerja keras akhirnya membuahkan keuntungan yang masuk ke kas Anda.','briefcase','cash',150),
c('Hadiah investasi','Keputusan investasi yang dulu terasa penuh risiko akhirnya menunjukkan hasil. Para mitra mengumumkan pembagian imbal hasil dan bagian Anda siap dicairkan.','chart','cash',100),
c('Kontrak baru','Setelah beberapa kali perundingan, proposal Anda terpilih dalam tender bisnis. Tanda tangan kontrak hari ini menjadi awal proyek baru sekaligus membawa pemasukan kepada perusahaan.','contract','cash',200),
c('Pelanggaran lalu lintas','Terlambat menghadiri rapat, Anda melewati rambu lalu lintas yang seharusnya dipatuhi. Petugas menghentikan perjalanan dan menerbitkan surat tilang. Denda wajib dibayarkan.','car','cash',-50),
c('Biaya perjalanan','Perjalanan dinas berakhir lebih mahal dari perkiraan. Tiket dan biaya perjalanan tambahan harus ditanggung sendiri karena perubahan jadwal mendadak.','train','cash',-40),
c('Kerugian usaha','Persaingan usaha semakin ketat dan biaya operasional meningkat saat pendapatan belum sesuai target. Anda harus menutup sebagian kerugian agar kegiatan bisnis tetap berjalan.','chart','cash',-100),
c('Renovasi','Seorang kontraktor menawarkan potongan harga khusus karena Anda pelanggan yang berpotensi membawa proyek berikutnya. Manfaatkan penawaran ini untuk pembangunan selanjutnya.','house','discount'),
c('Pemeriksaan bangunan','Tim pemeriksa bangunan datang untuk memastikan aset Anda memenuhi persyaratan keselamatan dan kelayakan. Setiap rumah dan hotel yang Anda miliki dikenakan biaya pemeriksaan.','house','inspection'),
c('Pelanggaran hukum','Hasil pemeriksaan menemukan bahwa Anda telah melakukan pelanggaran hukum. Keputusan resmi mewajibkan Anda menjalani penahanan. Langsung menuju penjara tanpa menerima pendapatan MULAI.','jail','jail'),
c('Bebas penjara','Kabar baik! Anda menerima dokumen pembebasan yang sah. Simpan sebagai bekal jika Anda perlu keluar dari penjara, atau tukarkan sekarang untuk menambah kas.','key','release',50)
],fund:[
c('Bunga tabungan','Berkat tabungan yang Anda sisihkan selama ini, bank mengirimkan laporan rekening dengan kabar menyenangkan. Bunga tabungan telah dibukukan dan siap menambah kas Anda.','bank','cash',100),
c('Pengembalian pajak','Setelah penelaahan dokumen pajak, petugas menemukan pembayaran Anda melebihi kewajiban yang sebenarnya. Pengembalian kelebihan pembayaran tersebut disetujui.','receipt','cash',50),
c('Warisan','Keluarga mengundang Anda untuk membacakan surat warisan. Di tengah momen penuh kenangan itu, Anda menerima bagian harta warisan yang dapat mendukung perjalanan usaha Anda.','gift','cash',200),
c('Bonus tahunan','Laporan akhir tahun menunjukkan hasil kerja yang luar biasa. Perusahaan memberikan penghargaan berupa bonus atas kontribusi dan pencapaian Anda selama setahun terakhir.','gift','cash',150),
c('Hadiah perlombaan','Anda mengikuti perlombaan kota dan tanpa disangka berhasil menjadi pemenang. Sorak-sorai penonton mengiringi penyerahan hadiah yang kini menjadi milik Anda.','trophy','cash',75),
c('Pendapatan tambahan','Kegiatan sampingan yang Anda jalankan di sela kesibukan mulai menarik banyak pelanggan. Hari ini Anda menerima tambahan pendapatan dari usaha kecil tersebut.','wallet','cash',50),
c('Klaim asuransi','Setelah seluruh berkas diperiksa, perusahaan asuransi menyetujui klaim Anda. Dana penggantian akan membantu memulihkan kondisi keuangan setelah kejadian tak terduga.','shield','cash',100),
c('Ulang tahun','Selamat ulang tahun! Para sahabat di meja permainan ikut merayakan hari istimewa Anda. Setiap pemain aktif lainnya memberikan hadiah dari kas mereka.','gift','birthday',20),
c('Biaya pengobatan','Kesehatan memang tak bisa ditunda. Setelah menjalani pemeriksaan dan perawatan di rumah sakit, Anda menerima tagihan medis yang perlu segera diselesaikan.','hospital','cash',-50),
c('Biaya pendidikan','Tahun ajaran baru sudah tiba. Keluarga Anda membutuhkan biaya pendaftaran dan perlengkapan belajar agar dapat memulai kegiatan pendidikan dengan baik.','book','cash',-75),
c('Kewajiban pajak','Surat dari kantor pajak tiba bersamaan dengan batas waktu pembayaran. Sebagai pemilik aset yang bertanggung jawab, Anda wajib melunasi tagihan tersebut.','receipt','cash',-80),
c('Perbaikan kendaraan','Kendaraan Anda mogok dalam perjalanan menuju kantor. Bengkel menemukan komponen yang harus segera diganti agar kendaraan kembali aman digunakan.','car','cash',-40),
c('Biaya administrasi','Sejumlah dokumen usaha harus diperbarui agar izin dan administrasi tetap berjalan lancar. Petugas telah menyiapkan berkas, tetapi biaya pengurusannya harus Anda lunasi.','contract','cash',-30),
c('Sumbangan','Panitia kegiatan sosial menghubungi Anda untuk membantu masyarakat yang sedang membutuhkan. Anda memutuskan berkontribusi melalui sumbangan dari kas pribadi.','heart','cash',-25),
c('Pemeliharaan properti','Musim perawatan tiba: atap, saluran air, dan fasilitas bangunan harus diperiksa agar tetap nyaman bagi penyewa. Seluruh rumah dan hotel milik Anda dikenakan biaya pemeliharaan.','house','maintenance'),
c('Bebas penjara','Anda memperoleh surat pembebasan yang dapat menjadi penyelamat saat menghadapi masalah hukum dalam perjalanan berikutnya. Simpan dokumen ini atau tukarkan dengan dana tunai sekarang.','key','release',50)
]};

// Separate narrative from precise action; currency follows the active theme.
export function cardDirective(card:Card,fmt:(amount:number)=>string):string{
 switch(card.effect){
  case 'cash':return (card.amount!<0?'Bayar ':'Terima ')+fmt(Math.abs(card.amount!))+'.';
  case 'release':return 'Simpan kartu untuk membebaskan diri dari penjara, atau tukar dengan '+fmt(card.amount??50)+'.';
  case 'city':return 'Maju ke pusat bisnis yang ditentukan oleh papan.';
  case 'start':return 'Maju ke MULAI dan terima pendapatan putaran.';
  case 'transport':return 'Maju ke fasilitas transportasi berikutnya.';
  case 'utility':return 'Maju ke utilitas berikutnya.';
  case 'back':return 'Mundur 3 petak.';
  case 'free':return 'Pilih sendiri petak tujuan.';
  case 'discount':return 'Diskon 50% untuk pembangunan berikutnya.';
  case 'inspection':return 'Bayar '+fmt(25)+' per rumah dan '+fmt(100)+' per hotel.';
  case 'maintenance':return 'Bayar '+fmt(20)+' per rumah dan '+fmt(80)+' per hotel.';
  case 'birthday':return 'Terima hingga '+fmt(20)+' dari setiap pemain aktif lainnya.';
  case 'jail':return 'Masuk penjara; tidak menerima pendapatan MULAI.';
  default:return '';
 }
}
